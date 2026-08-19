# Motion, Carousel and Loading Update

## Always-on motion

The website no longer checks or responds to the device/browser `prefers-reduced-motion` setting. The carousel timer, scroll reveals, campaign background movement, CTA orbits and hover transitions remain active in all device motion settings, as requested.

## Carousel visibility

Every multi-image visual now includes:

- automatic slide changes every 4.2 seconds;
- a continuously animated timing bar;
- visible previous and next controls;
- clickable slide-position dots; and
- a zoom-and-fade transition on every active image.

## Loading strategy

- Only the active carousel image is rendered initially.
- The next image is preloaded after an 850 ms delay.
- Below-fold imagery remains lazy loaded.
- Images use asynchronous decoding.
- Local JPEG files were resized only when larger than the production display ceiling, stripped of unnecessary metadata and recompressed at web-appropriate quality.

## Navigation branding

The desktop navigation logo is now 82 × 82 pixels with a proportionally larger organization name and subheading. Tablet and mobile sizes are scaled separately to prevent navigation overflow.

