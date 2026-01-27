import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, MessageCircle, Clock, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Heart,
    text: 'Weekly Appreciation Notes—anonymous gratitude.',
  },
  {
    icon: MessageCircle,
    text: 'Socratic replies—templates that deepen conversation.',
  },
  {
    icon: Clock,
    text: 'Cooling periods—hot threads breathe for 6 hours.',
  },
];

export default function Scene4Helpful() {
  const sectionRef = useRef<HTMLElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const topImageRef = useRef<HTMLDivElement>(null);
  const bottomImageRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLImageElement>(null);
  const featuresRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE phase (0% - 30%)
      // Left text block
      scrollTl.fromTo(
        textBlockRef.current,
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Right collage images
      scrollTl.fromTo(
        topImageRef.current,
        { x: '50vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        bottomImageRef.current,
        { x: '50vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.05
      );

      // Feature list items
      featuresRef.current.forEach((feature, i) => {
        if (feature) {
          scrollTl.fromTo(
            feature,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, ease: 'none' },
            0.1 + i * 0.06
          );
        }
      });

      // Ink blob
      scrollTl.fromTo(
        blobRef.current,
        { opacity: 0, scale: 0.92 },
        { opacity: 0.85, scale: 1, ease: 'none' },
        0
      );

      // SETTLE phase (30% - 70%) - hold positions

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        textBlockRef.current,
        { x: 0, opacity: 1 },
        { x: '-12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        topImageRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bottomImageRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        blobRef.current,
        { opacity: 0.85 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scene-pinned z-40"
      style={{ backgroundColor: '#F4F1EA' }}
    >
      {/* Ink wash blob */}
      <img
        ref={blobRef}
        src="/ink-blob.png"
        alt=""
        className="absolute ink-blob"
        style={{
          right: '-10vw',
          top: '40vh',
          width: '46vw',
          opacity: 0,
        }}
      />

      {/* Left text block */}
      <div
        ref={textBlockRef}
        className="absolute"
        style={{
          left: '9vw',
          top: '18vh',
          width: '40vw',
        }}
      >
        <p className="mono-label mb-4">ENGAGEMENT</p>
        <h2 className="h2-om font-serif text-[#2A2320] mb-6">
          The Helpful Web
        </h2>
        <p className="body-om text-[#7A6B60] mb-8">
          OM replaces likes with a single mark:{' '}
          <span className="helpful-symbol">&#10043;</span> Helpful. To give it,
          you read first. To receive it, you contribute clarity.
        </p>

        {/* Features list */}
        <div className="space-y-5">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => { featuresRef.current[index] = el; }}
              className="flex items-start gap-3"
            >
              <feature.icon className="w-5 h-5 text-[#C75D3A] mt-0.5 flex-shrink-0" />
              <p className="text-sm text-[#2A2320]">{feature.text}</p>
            </div>
          ))}
        </div>

        {/* Link */}
        <button className="mt-8 flex items-center gap-2 text-sm text-[#C75D3A] hover:underline underline-offset-4">
          Read the community guidelines
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Right image collage */}
      <div
        ref={topImageRef}
        className="absolute overflow-hidden"
        style={{
          left: '56vw',
          top: '18vh',
          width: '36vw',
          height: '28vh',
        }}
      >
        <img
          src="/collage-top.jpg"
          alt="Hands holding tea cup"
          className="w-full h-full object-cover sepia-grade"
        />
      </div>

      <div
        ref={bottomImageRef}
        className="absolute overflow-hidden"
        style={{
          left: '56vw',
          top: '52vh',
          width: '36vw',
          height: '28vh',
        }}
      >
        <img
          src="/collage-bottom.jpg"
          alt="Open book with glasses"
          className="w-full h-full object-cover sepia-grade"
        />
      </div>
    </section>
  );
}
