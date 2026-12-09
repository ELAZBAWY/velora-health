"use client";

import React, { useRef, useState, useEffect } from "react";

/**
 * MotionReveal Component
 * Progressive-enhancement viewport intersection reveal.
 * Ensures zero content loss: immediately visible if reduced-motion or observer unsupported,
 * with a fallback timer guaranteeing rendering even if observer stalls.
 */
const VARIANT_CLASS = {
  default: "velora-reveal-init",
  up: "velora-reveal-up",
  "up-scale": "velora-reveal-up-scale",
  scale: "velora-reveal-scale",
  left: "velora-reveal-left",
  right: "velora-reveal-right",
  clip: "velora-reveal-clip",
};

export default function MotionReveal({
  children,
  className = "",
  delay = 0,
  variant = "default",
  as: Component = "div",
  threshold = 0.05,
  rootMargin = "0px 0px -20px 0px",
  style = {},
  ...props
}) {
  const domRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    // 1. Accessibility check: if reduced motion requested, reveal immediately
    if (typeof window !== "undefined") {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || !("IntersectionObserver" in window)) {
        const animId = requestAnimationFrame(() => {
          setIsRevealed(true);
        });
        return () => cancelAnimationFrame(animId);
      }
    }

    const currentElem = domRef.current;
    if (!currentElem) return;

    // 2. Fallback timeout: guarantee visibility regardless of scroll
    const fallbackTimer = setTimeout(() => {
      setIsRevealed(true);
    }, 1100 + delay);

    // 3. Intersection Observer setup
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            clearTimeout(fallbackTimer);
            if (currentElem) {
              observer.unobserve(currentElem);
            }
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(currentElem);

    return () => {
      clearTimeout(fallbackTimer);
      if (currentElem) {
        observer.unobserve(currentElem);
      }
      observer.disconnect();
    };
  }, [threshold, rootMargin, delay]);

  const variantClass = VARIANT_CLASS[variant] || VARIANT_CLASS.default;

  return (
    <Component
      ref={domRef}
      className={`${variantClass} ${isRevealed ? "velora-revealed" : ""} ${className}`}
      style={{
        ...style,
        ...(delay ? { transitionDelay: `${delay}ms` } : {}),
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
