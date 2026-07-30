// Copy this file to config.js and fill in your own site's real values.
// config.js is gitignored - it never gets committed, so your real JSM
// project id, request type ids, and site url stay out of source control.
// See README "Setup for your own site" for how to look each of these up.

// The JSM project this app targets, as a numeric project ID (not its key) -
// the Forms API 404s with PROJECT_NOT_FOUND if given the key instead. Look it
// up via GET /rest/api/3/project/search against your site's cloudId.
export const PROJECT_KEY = 'YOUR_JSM_PROJECT_ID';

// A small pool of pre-existing request types, manually created in JSM and
// attached to a portal group ahead of time (see README "Request type
// provisioning" for why this can't be done by the app itself). Look up ids
// via GET /rest/servicedeskapi/servicedesk/{id}/requesttype.
export const REQUEST_TYPES = [
  { id: 'YOUR_REQUEST_TYPE_ID_1', name: 'AAR #1' },
  { id: 'YOUR_REQUEST_TYPE_ID_2', name: 'AAR #2' },
  { id: 'YOUR_REQUEST_TYPE_ID_3', name: 'AAR #3' }
];

// Used only to build direct customer-portal links back to a created form
// (https://{site}/servicedesk/customer/portal/{portalId}/group/{groupId}/create/{requestTypeId}).
// All pooled request types share the same portal/group id.
export const SITE_BASE_URL = 'https://your-site.atlassian.net';
export const PORTAL_ID = 'YOUR_PORTAL_ID';
export const GROUP_ID = 'YOUR_GROUP_ID';
