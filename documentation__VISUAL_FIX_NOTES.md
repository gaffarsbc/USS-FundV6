# Hero, Carousel and Interaction Fix Notes

Date: August 19, 2026

## Visual correction

The generic carousel shell had overridden the hero carousel's absolute positioning. That made the full-bleed hero layer collapse to zero height while the text and background remained visible. The hero media and rotating stage now have explicit absolute positioning, full width and full height.

The deployed version was visually checked from its saved production screenshot. The home hero shows the African American family photograph, branded gradient overlay, carousel navigation and campaign actions.

## Motion and interaction

- Automatic carousel interval: 4.2 seconds.
- Visible previous/next controls, slide dots and timed progress indicator.
- Hero and content imagery use smooth reveal/scale transitions.
- Feature cards use lift, shadow, top accent, title movement and animated number badges.
- Framework, timeline, approach, contact, priority, statement, campaign and giving panels use visible lift/color/shadow states.
- Buttons keep smooth lift, sheen and arrow motion.
- Motion remains active regardless of an operating-system reduced-motion preference, as requested.

## Performance safeguards

- No third-party animation library was introduced.
- Only the active carousel image is rendered at a time.
- The following slide is preloaded after initial viewport work.
- Images are local, optimized JPEG files and decoded asynchronously.
- Initial hero imagery receives high fetch priority.

## Verification

- Production build: passed.
- Automated tests: 5 of 5 passed.
- Public routes checked: 15.
- Mission, Vision, Core Values, motto and campaign text: passed.
- Confirmed donation, registry, social, email, phone and map destinations: passed.
