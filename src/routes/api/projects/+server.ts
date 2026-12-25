import { withHandler, withAdmin } from '$lib/server';
import { invalidateProjectsCache } from '$lib/server/projects-cache.server';
import type { Project } from '$lib/types';
import type { RequestHandler } from './$types';

async function fetchProjects(pb: any) {
	const items = await pb.collection('projects').getFullList({ 
		sort: '+order,-id',
		expand: 'studies',
		skipTotal: true
	});
	// Flatten the expanded study relation into a `study` string for the editor.
	return items.map((it: any) => {
		const study = Array.isArray(it.expand?.studies) ? it.expand.studies[0] : it.expand?.studies;
		return { ...it, study: study?.content || '' };
	});
}

export const GET: RequestHandler = withHandler(async ({ locals, setHeaders }) => {
	setHeaders({ 'cache-control': 'public, max-age=60' });
	return await fetchProjects(locals.pb);
});

export const POST: RequestHandler = withAdmin(async ({ request, locals }) => {
	const project: Project = await request.json();
	if (!project.title) {
		return { error: 'Invalid project data' } as any;
	}
	await locals.pb.collection('projects').create(project);
	invalidateProjectsCache();
	return await fetchProjects(locals.pb);
});
