import { form, query } from '$app/server';
import { redirect } from '@sveltejs/kit';

// Stands in for a query whose response takes a moment, as on a deployed site.
export const getTime = query(async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return new Date().toISOString();
});

// Stands in for starting an OAuth round trip: the provider lives on another origin.
export const leave = form(async () => {
  redirect(303, process.env.EXTERNAL_URL ?? 'http://127.0.0.1:4174/', { external: true });
});
