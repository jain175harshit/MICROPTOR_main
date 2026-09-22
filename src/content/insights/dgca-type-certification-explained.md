---
title: What DGCA type certification actually requires from a drone manufacturer
description: Type certification is the gate between building a drone and selling one in India. What the process involves, who it covers, and why it takes so long.
publishDate: 2026-09-22
tags: ['regulation', 'DGCA', 'Drone Rules 2021']
---

If you are buying a drone for commercial use in India, the first question worth asking a manufacturer is whether the model holds a DGCA type certificate. It is a more revealing question than any specification, because it separates companies that have been through a formal assessment from companies that have assembled something and printed a datasheet.

## What a type certificate is

A type certificate applies to a **model**, not to an individual aircraft. It confirms that a particular design meets the certification standards the DGCA has published, and it is the precondition under the Drone Rules, 2021 for a drone to be manufactured or imported for sale and operated commercially in India.

The distinction between model and individual matters, and it catches people out. A certified model still leaves you with obligations: every aircraft you own must be separately registered with its own Unique Identification Number on the DigitalSky portal, and transfers of ownership must be recorded. Type certification is the manufacturer's job. Registration is yours.

Two categories sit outside the requirement. Drones used purely for research and development are treated differently, and the nano category — 250 grams and under — is largely exempt. Neither exemption helps you if you are buying a small-category thermal aircraft for plant inspection.

## What the assessment looks at

The certification scheme is concerned with whether the aircraft behaves predictably and fails safely. In practice the areas that consume the most effort are:

**Airworthiness of the design.** Structural integrity, propulsion, and whether the aircraft remains controllable across its stated envelope. This is where a manufacturer's own test data gets scrutinised, and where "we think it does about 25 minutes" is not an answer.

**Failsafe behaviour.** What the aircraft does when the control link drops, when GNSS degrades, and when the battery reaches its reserve. These behaviours must be defined, implemented and demonstrated rather than assumed.

**NPNT compliance.** No Permission, No Takeoff is the mechanism that ties a flight to a registered aircraft, a certified pilot and permitted airspace. The aircraft must obtain a digital permission before it will fly, which means the compliance logic lives in the drone's own software and hardware, not in a policy document.

**Software and firmware discipline.** Version control, the ability to identify what is running on a given aircraft, and a process for updates. An assessor wants to know that the thing you certified is the thing that shipped.

## Why it takes longer than people expect

Three reasons, in roughly descending order of how often they bite.

The first is test evidence. Most of certification is not a single examination; it is producing documentation that demonstrates claims. A manufacturer that has been flying prototypes without logging anything discovers that a year of flight time has generated no usable evidence.

The second is design freeze. Certification assesses a specific configuration. Every change after the point of freeze either resets part of the assessment or has to be carried as a variant. Engineering teams used to iterating find this genuinely uncomfortable.

The third is that the paperwork is real work. Drone Rules 2021 cut the number of forms from twenty-five to five and reduced the fees substantially — it is a far lighter regime than what preceded it. Lighter is not the same as light.

## What to ask a supplier

If you are evaluating a drone for a commercial site, these questions separate substance from claim quickly:

- Does this model hold a type certificate? If so, what is the reference?
- If not, where is it in the process, and with which certification body?
- What is the aircraft's category by all-up weight, and does that match how we intend to use it?
- Can you show test data for the endurance and range figures in your datasheet?
- What are the configured failsafe behaviours, and can we see them demonstrated at handover?

A supplier who answers "in preparation" to the second question is being straight with you. A supplier who answers a specification question with a number but no method is not necessarily lying — but they have not given you anything you can take to a procurement meeting either.

## Where we stand

Microptor is working through this process. We have not completed it, and we say so on our [compliance page](/compliance) rather than implying otherwise. We would rather lose an enquiry to a certified competitor than win one by being vague about it — the second outcome only postpones the problem to the point where it costs both of us more.

---

*This is general guidance, not legal advice, and the rules are amended from time to time. Check current DGCA guidance for your specific operation.*
