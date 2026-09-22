/**
 * FROZEN. These endpoints and entry IDs are the live Google Forms behind the
 * site's lead capture. They were carried across from the pre-rebuild HTML
 * byte-for-byte and must not be edited, reformatted or "tidied".
 *
 * Google Forms silently discards any entry.* ID that is not a real question on
 * the form - a wrong ID produces NO error, the response simply vanishes. The
 * submit path also uses mode:'no-cors', so a broken form is invisible at
 * runtime too. scripts/verify-forms.mjs asserts every string below appears in
 * the built HTML and fails the build if one goes missing.
 *
 * Source of truth before the rebuild:
 *   contact -> contactus.html:119-202
 *   apply   -> apply.html:129-252
 */

export const CONTACT_FORM = {
  action:
    'https://docs.google.com/forms/d/e/1FAIpQLScxR07QNm12hnof8laN2dYSTZzNgOW85sAJhBGMrDOg1TUKoA/formResponse',
  fields: {
    name: 'entry.1127963845',
    email: 'entry.290567318',
    subject: 'entry.1554033577',
    message: 'entry.141994632',
  },
} as const;

export const APPLY_FORM = {
  action:
    'https://docs.google.com/forms/d/e/1FAIpQLSfl-yPD7dk1PoEbdZgGaktmjxdq-rCr5wNIo9qpK-dsdwYT-g/formResponse',
  fields: {
    name: 'entry.689553058',
    email: 'entry.1662442470',
    phone: 'entry.1845139704',
    position: 'entry.2091667',
    resume: 'entry.157937799',
    message: 'entry.598374086',
  },
} as const;

/**
 * There is no third Google Form for the capability brief. Until one exists,
 * that page reuses CONTACT_FORM and writes the enquiry type into the subject
 * field. TODO: replace with a dedicated form if richer fields are wanted.
 */
export const BRIEF_FORM = CONTACT_FORM;

/**
 * Enquiry types. The contact Google Form has exactly four questions, so there
 * is no entry ID for this - the value is prepended to the subject field.
 * TODO: if a real question is added to the form, put its entry ID here and
 * render a separate input instead.
 */
export const ENQUIRY_TYPES = [
  'Industrial inspection',
  'Perimeter security',
  'Emergency response',
  'Defence',
  'Careers',
  'Other',
] as const;

/**
 * The capability-brief PDF does not exist yet.
 *
 * While this is false, the download page tells the requester the brief will be
 * emailed instead of linking to a file that is not there. Flip to true and drop
 * the PDF at public/downloads/microptor-capability-brief.pdf once it is written.
 *
 * TODO: CONFIRM - write the brief, add the file, set this to true.
 */
export const BRIEF_AVAILABLE = false;
export const BRIEF_PATH = '/downloads/microptor-capability-brief.pdf';
