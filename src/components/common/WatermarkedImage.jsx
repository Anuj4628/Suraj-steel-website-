import React from 'react';
import watermarkLogo from '../../assets/logo/suraj-logo-watermark.png';
import './WatermarkedImage.css';

/**
 * Reusable product/material image renderer with an official Suraj Pipe and Fitting
 * brand logo watermark overlay anchored in the bottom-right corner.
 * Renders as a fragment inside any position: relative; overflow: hidden media container
 * so existing card CSS, hover zoom animations, and aspect ratios remain untouched.
 */
export default function WatermarkedImage({
  watermarkPlacement = 'bottom-right',
  ...imgProps
}) {
  const overlayClass =
    watermarkPlacement === 'above-pill'
      ? 'spf-watermark-overlay spf-watermark-overlay--above-pill'
      : 'spf-watermark-overlay';

  return (
    <>
      <img {...imgProps} />
      <span className={overlayClass} aria-hidden="true">
        <img
          src={watermarkLogo}
          alt=""
          className="spf-watermark-img"
          loading="eager"
          decoding="async"
          draggable={false}
        />
      </span>
    </>
  );
}
