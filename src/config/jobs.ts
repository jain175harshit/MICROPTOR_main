/* Carried across from assets/careers.js. The old site also emitted a JobPosting
   schema for a "Defense Technology Engineer" that matched none of these roles;
   it has been removed.

   TODO: CONFIRM a datePosted for each role, then JobPosting structured data can
   be added. Google requires datePosted and will reject the markup without it -
   and inventing one would be exactly the problem we just removed. */

export interface Job {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string[];
  blurb: string;
  reqs: string[];
}

export const jobs: Job[] = [
  {
    id: 'emb-1',
    title: 'Embedded Systems Engineer',
    team: 'Embedded',
    location: 'Surat',
    type: ['Full-time', 'Part-time'],
    blurb: 'Flight controllers, firmware and real-time systems for UAV platforms.',
    reqs: ['C/C++ on microcontrollers', 'RTOS and peripherals', 'IMU and GNSS sensor integration'],
  },
  {
    id: 'cv-1',
    title: 'Computer Vision Engineer',
    team: 'Computer Vision',
    location: 'Surat',
    type: ['Full-time', 'Part-time'],
    blurb: 'Perception for detection, tracking and onboard inference.',
    reqs: ['PyTorch or TensorFlow', 'SLAM and sensor fusion', 'Embedded deployment is a plus'],
  },
  {
    id: 'ops-1',
    title: 'Field Operations Specialist',
    team: 'Field Ops',
    location: 'Surat',
    type: ['Full-time', 'Part-time'],
    blurb: 'Deployments, maintenance and field-trial coordination.',
    reqs: ['UAV operation', 'Mechanical troubleshooting', 'Strong communication'],
  },
];
