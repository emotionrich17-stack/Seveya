import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pen, BookOpen, Moon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Pen,
    text: 'Write your Intention Statement—why you\'re here.',
  },
  {
    icon: BookOpen,
    text: 'Choose your depth: Curious / Practitioner / Mentor.',
  },
  {
    icon: Moon,
    text: 'Set your rhythm: Morning Thinker, Evening Debater, Silent Observer.',
  },
];

export default function Scene2Seeding() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLImageElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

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
      // Left image card
      scrollTl.fromTo(
        imageRef.current,
        { x: '-50vw', opacity: 0, scale: 0.96 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Quote block
      scrollTl.fromTo(
        quoteRef.current,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Right content block
      scrollTl.fromTo(
        contentRef.current,
        { x: '50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Steps staggered
      stepsRef.current.forEach((step, i) => {
        if (step) {
          scrollTl.fromTo(
            step,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, ease: 'none' },
            0.1 + i * 0.06
          );
        }
      });

      // Ink blob
      scrollTl.fromTo(
        blobRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 0.85, scale: 1, ease: 'none' },
        0
      );

      // SETTLE phase (30% - 70%) - hold positions

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        quoteRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        contentRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.7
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
      className="scene-pinned z-20"
      style={{ backgroundColor: '#F4F1EA' }}
    >
      {/* Ink wash blob */}
      <img
        ref={blobRef}
        src="/ink-blob.png"
        alt=""
        className="absolute ink-blob"
        style={{
          left: '-8vw',
          top: '34vh',
          width: '44vw',
          opacity: 0,
        }}
      />

      {/* Left image card */}
      <div
        ref={imageRef}
        className="absolute overflow-hidden"
        style={{
          left: '7vw',
          top: '18vh',
          width: '34vw',
          height: '56vh',
        }}
      >
        <img
          src="/ritual-portrait.jpg"
          alt="Person writing in journal"
          className="w-full h-full object-cover sepia-grade"
        />
      </div>

      {/* Quote block overlay */}
      <div
        ref={quoteRef}
        className="absolute"
        style={{
          left: '10vw',
          top: '62vh',
          width: '28vw',
        }}
      >
        <p className="font-serif text-lg text-[#2A2320] italic leading-relaxed">
          "First, set down your weapons—haste, vanity, and fear."
        </p>
        <p className="mono-label mt-3">— OM Guide</p>
      </div>

      {/* Right content block */}
      <div
        ref={contentRef}
        className="absolute"
        style={{
          left: '52vw',
          top: '22vh',
          width: '40vw',
        }}
      >
        <p className="mono-label mb-4">ONBOARDING</p>
        <h2 className="h2-om font-serif text-[#2A2320] mb-8">
          The Seeding Ritual
        </h2>

        {/* Steps list */}
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={index}
              ref={(el) => { stepsRef.current[index] = el; }}
              className="flex items-start gap-4"
            >
              <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-[#2A2320]/20">
                <step.icon className="w-5 h-5 text-[#C75D3A]" />
              </div>
              <div className="flex-1">
                <p className="body-om text-[#2A2320]">{step.text}</p>
                {index < steps.length - 1 && (
                  <div className="rule mt-6" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10">
          <button className="btn-primary">Start your ritual</button>
          <p className="mt-4 text-sm text-[#7A6B60]">
            Or continue as a guest—no account required to read.
          </p>
        </div>
      </div>
    </section>
  );
}
