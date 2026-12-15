export const EVENTS_PAGE_HASH = '#events'

export const currentEventFlyer = {
  imagePath: '/Images/BAC JAN 2027.png',
  imageAlt: 'Boise Analog Club Club Night flyer, January 22, 2027 at 9PM, Space Banana',
  emailSubject: 'Boise Analog Club / Latest update',
  emailHeadline: 'The newest Boise Analog Club flyer is live.',
  emailBody:
    'We just updated the current event flyer. You can view it below and head to the Events page for the latest club update.',
}

export function toAbsoluteUrl(siteUrl, path) {
  const normalizedBase = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`
  return new URL(path.startsWith('/') ? path.slice(1) : path, normalizedBase).toString()
}
