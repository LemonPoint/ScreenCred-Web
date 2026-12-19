import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// Cards are served as .jpg now; keep old .png links from cached previews working.
export const GET: RequestHandler = ({ params }) => {
	throw redirect(308, `/search/${params.id}.jpg`);
};
