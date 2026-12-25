import { withAdmin } from '$lib/server';
import { invalidateProjectsCache } from '$lib/server/projects-cache.server';
import type { Project } from '$lib/types';
import type { RequestHandler } from './$types';

async function findByTitle(pb: any, title: string) {
	try {
		// Escape quotes in title for filter string
		const safeTitle = title.replace(/"/g, '\\"');
		return await pb.collection('projects').getFirstListItem(`title="${safeTitle}"`);
	} catch {
		return null;
	}
}

export const PUT: RequestHandler = withAdmin(async ({ params, request, locals }) => {
	const title = decodeURIComponent(params.title ?? '');
	const record = await findByTitle(locals.pb, title);
	
	if (!record) {
		return { error: 'Project not found', status: 404 } as any;
	}

	const updatedProject: any = await request.json();
	// `study` is a separate collection — upsert it and link via the projects.studies relation.
	const { study, ...rest } = updatedProject;
	const payload: any = { ...rest };
	if (typeof study === 'string') {
		const slug = updatedProject.slug || record.slug || record.title;
		const existing = await locals.pb.collection('studies').getFullList({ filter: `slug="${slug}"` });
		let studyId: string;
		if (existing.length) {
			await locals.pb.collection('studies').update(existing[0].id, { content: study });
			studyId = existing[0].id;
		} else {
			const created = await locals.pb.collection('studies').create({ slug, title: updatedProject.title || record.title, content: study });
			studyId = created.id;
		}
		payload.studies = [studyId];
	}
	await locals.pb.collection('projects').update(record.id, payload);
	invalidateProjectsCache();
	return await locals.pb.collection('projects').getFullList({ sort: '+order,-id', expand: 'studies', skipTotal: true });
});

export const DELETE: RequestHandler = withAdmin(async ({ params, locals }) => {
	const title = decodeURIComponent(params.title ?? '');
	const record = await findByTitle(locals.pb, title);
	
	if (record) {
		await locals.pb.collection('projects').delete(record.id);
	}
	invalidateProjectsCache();
	return await locals.pb.collection('projects').getFullList({ sort: '+order,-id', expand: 'studies', skipTotal: true });
});
