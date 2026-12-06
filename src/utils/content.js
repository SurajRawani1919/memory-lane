import { siteConfig } from '../data/siteConfig';

/** Replaces {recipient} and {sender} in any text from the data files. */
export function personalize(text = '') {
  return String(text)
    .replaceAll('{recipient}', siteConfig.recipientName)
    .replaceAll('{sender}', siteConfig.senderName);
}

/**
 * Resolves a path inside /public (e.g. 'images/memories/photo.jpg') so it
 * works both in development and when the site is deployed in a sub-folder.
 * Full URLs (https://…) and data URIs are returned unchanged.
 */
export function asset(path = '') {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
