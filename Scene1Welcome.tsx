import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Scene1Welcome() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLImageElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Ink blob entrance
      loadTl.fromTo(
        blobRef.current,
        { opacity: 0, scale: 0.92 },
        { opacity: 0.9, scale: 1, duration: 0.6 },
        0
      );

      // Headline words stagger
      const headlineWords = headlineRef.current?.querySelectorAll('.word');
      if (headlineWords) {
        loadTl.fromTo(
          headlineWords,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.05 },
          0.2
        );
      }

      // Underline bar
      loadTl.fromTo(
        underlineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.45 },
        0.5
      );

      // Subheadline + CTAs
      loadTl.fromTo(
        [subheadRef.current, ctaRef.current],
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.08 },
        0.6
      );

      // Tagline
      loadTl.fromTo(
        taglineRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4 },
        0.7
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([headlineRef.current, subheadRef.current, ctaRef.current, taglineRef.current], {
              opacity: 1,
              x: 0,
              y: 0,
            });
            gsap.set(underlineRef.current, { scaleX: 1, x: 0, opacity: 1 });
            gsap.set(blobRef.current, { opacity: 0.9, x: 0, scale: 1 });
          },
        },
      });

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        underlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [subheadRef.current, ctaRef.current],
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        taglineRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        blobRef.current,
        { x: 0, scale: 1, opacity: 0.9 },
        { x: '10vw', scale: 1.06, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scene-pinned z-10 flex items-center justify-center"
      style={{ backgroundColor: '#F4F1EA' }}
    >
      {/* Ink wash blob */}
      <img
        ref={blobRef}
        src="/ink-blob.png"
        alt=""
        className="absolute ink-blob"
        style={{
          right: '-6vw',
          top: '-10vh',
          width: '52vw',
          opacity: 0,
        }}
      />

      {/* Main content */}
      <div className="relative w-full h-full">
        {/* Headline block */}
        <div
          className="absolute"
          style={{
            left: '9vw',
            top: '26vh',
            width: '46vw',
          }}
        >
          <h1 ref={headlineRef} className="h1-om font-serif text-[#2A2320]">
            <span className="word inline-block">A</span>{' '}
            <span className="word inline-block">quiet</span>{' '}
            <span className="word inline-block">place</span>
            <br />
            <span className="word inline-block">for</span>{' '}
            <span className="word inline-block">slow</span>{' '}
            <span className="word inline-block">thoughts.</span>
          </h1>
        </div>

        {/* Accent underline bar */}
        <div
          ref={underlineRef}
          className="absolute accent-bar"
          style={{
            left: '9vw',
            top: '56vh',
            width: '34vw',
            transformOrigin: 'left',
          }}
        />

        {/* Subheadline */}
        <p
          ref={subheadRef}
          className="absolute body-om text-[#7A6B60]"
          style={{
            left: '9vw',
            top: '62vh',
            width: '34vw',
          }}
        >
          OM is a digital ashram for reflection—letters, scrolls, and circles
          without the noise.
        </p>

        {/* CTA row */}
        <div
          ref={ctaRef}
          className="absolute flex items-center gap-6"
          style={{
            left: '9vw',
            top: '72vh',
          }}
        >
          <button className="btn-primary">Begin the journey</button>
          <button className="text-sm text-[#7A6B60] hover:text-[#C75D3A] transition-colors underline underline-offset-4">
            Explore as a guest
          </button>
        </div>

        {/* Top-right micro-tagline */}
        <div
          ref={taglineRef}
          className="absolute text-right"
          style={{
            right: '6vw',
            top: '8vh',
            maxWidth: '26vw',
          }}
        >
          <p className="mono-label mb-2">OM Digital Ashram</p>
          <p className="text-sm text-[#7A6B60]">
            No feeds. No followers. Just meaning.
          </p>
        </div>
      </div>
    </section>
  );
}
