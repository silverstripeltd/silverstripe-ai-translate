/* global window */

/**
 * Reloads the CMS window so it shows content changed outside the current form.
 * Kept in its own module because jsdom exposes window.location as read-only,
 * so tests replace this module instead.
 */
export const reloadCmsWindow = () => window.location.reload();
