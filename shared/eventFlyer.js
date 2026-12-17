export const EVENTS_PAGE_HASH = '#events'

export const currentEventFlyer = {
  imagePath: '/Images/BAC JAN 2027.png',
  imageAlt: 'Boise Analog Club Club Night flyer, January 22, 2027 at 9PM, Space Banana',
  eventTitle: 'Club Night',
  eventDate: 'Fri 01.22.27 / 9PM',
  eventLocation: 'Space Banana',
  emailSubject: 'Boise Analog Club / Club Night, Jan 22 at Space Banana',
  emailHeadline: 'Club Night is back: Friday, January 22 at Space Banana.',
  emailBody:
    "Join us for Analog Club Night on Friday, January 22, 2027 at 9PM at Space Banana. Check out the flyer below and head to the Events page for details. See you there!",
}

export function toAbsoluteUrl(siteUrl, path) {
  const normalizedBase = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`
  return new URL(path.startsWith('/') ? path.slice(1) : path, normalizedBase).toString()
}
