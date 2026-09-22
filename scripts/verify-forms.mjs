/**
 * Build guardrail.
 *
 * The forms POST with mode:'no-cors', so a broken form produces NO runtime
 * error - the user still sees the success page and the response silently never
 * reaches the sheet. Google Forms also discards unknown entry.* IDs without
 * complaining. That combination means a regression here is invisible until
 * someone notices an empty spreadsheet weeks later.
 *
 * This asserts every endpoint and entry ID is present in the built HTML, and
 * fails the build if any is missing.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';

const EXPECT = [
  {
    page: 'contact/index.html',
    label: 'Contact form',
    needles: [
      'https://docs.google.com/forms/d/e/1FAIpQLScxR07QNm12hnof8laN2dYSTZzNgOW85sAJhBGMrDOg1TUKoA/formResponse',
      'name="entry.1127963845"',
      'name="entry.290567318"',
      'name="entry.1554033577"',
      'name="entry.141994632"',
      'name="submit"',
    ],
  },
  {
    page: 'apply/index.html',
    label: 'Application form',
    needles: [
      'https://docs.google.com/forms/d/e/1FAIpQLSfl-yPD7dk1PoEbdZgGaktmjxdq-rCr5wNIo9qpK-dsdwYT-g/formResponse',
      'name="entry.689553058"',
      'name="entry.1662442470"',
      'name="entry.1845139704"',
      'name="entry.2091667"',
      'name="entry.157937799"',
      'name="entry.598374086"',
      'name="submit"',
    ],
  },
  {
    page: 'capability-brief/index.html',
    label: 'Capability brief form',
    needles: [
      'https://docs.google.com/forms/d/e/1FAIpQLScxR07QNm12hnof8laN2dYSTZzNgOW85sAJhBGMrDOg1TUKoA/formResponse',
      'name="entry.1127963845"',
      'name="entry.290567318"',
    ],
  },
];

// Contact details that must survive the rebuild (brief rule 1).
const CONTACT = [
  'info@microptor.com',
  'tel:+919374722634',
  'tel:+919824945485',
  'G-WH9HXEDHS2',
];

let failures = 0;

for (const { page, label, needles } of EXPECT) {
  const path = join(DIST, page);
  if (!existsSync(path)) {
    console.error(`FAIL  ${label}: ${path} was not built`);
    failures++;
    continue;
  }
  const html = readFileSync(path, 'utf8');
  for (const n of needles) {
    if (!html.includes(n)) {
      console.error(`FAIL  ${label}: missing ${n}`);
      failures++;
    }
  }
  if (!failures) console.log(`ok    ${label} (${needles.length} checks)`);
}

const home = join(DIST, 'index.html');
if (existsSync(home)) {
  const html = readFileSync(home, 'utf8');
  for (const c of CONTACT) {
    if (!html.includes(c)) {
      console.error(`FAIL  contact data: "${c}" absent from home page`);
      failures++;
    }
  }
  if (!failures) console.log(`ok    contact data (${CONTACT.length} checks)`);
}

if (failures) {
  console.error(`\n${failures} check(s) failed - refusing to ship a build with broken lead capture.`);
  process.exit(1);
}
console.log('\nAll form and contact-data checks passed.');
