import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brain, Wrench, Scale } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const moods = [
  {
    icon: Brain,
    title: 'Contemplative',
    description: 'Philosophy, art, and slow questions.',
  },
  {
    icon: Wrench,
    title: 'Practical',
    description: 'Life advice, routines, and real tradeoffs.',
  },
  {
    icon: Scale,
    title: 'Challenging',
    description: 'Opposing views, steel-manning, nuance.',
  },
];

export default function Scene3Wandering() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const noteRef = useRef<HTMLParagraphElement>(null);
  const underlinesRef = useRef<(HTMLDivElement | null)[]>([]);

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
      // Headline + subheadline
      scrollTl.fromTo(
        headlineRef.current,
        { y: '-12vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        subheadRef.current,
        { y: '-12vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Mood cards staggered
      cardsRef.current.forEach((card, i) => {
        if (card) {
          scrollTl.fromTo(
            card,
            { y: '60vh', opacity: 0, scale: 0.98 },
            { y: 0, opacity: 1, scale: 1, ease: 'none' },
            0.08 + i * 0.08
          );
        }
      });

      // Card accent underlines
      underlinesRef.current.forEach((underline, i) => {
        if (underline) {
          scrollTl.fromTo(
            underline,
            { scaleX: 0 },
            { scaleX: 1, ease: 'none' },
            0.15 + i * 0.05
          );
        }
      });

      // Micro-note
      scrollTl.fromTo(
        noteRef.current,
        { x: '6vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.1
      );

      // SETTLE phase (30% - 70%) - hold positions

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        subheadRef.current,
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      cardsRef.current.forEach((card) => {
        if (card) {
          scrollTl.fromTo(
            card,
            { y: 0, opacity: 1 },
            { y: '18vh', opacity: 0, ease: 'power2.in' },
            0.7
          );
        }
      });

      scrollTl.fromTo(
        noteRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scene-pinned z-30"
      style={{ backgroundColor: '#F4F1EA' }}
    >
      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute h2-om font-serif text-[#2A2320]"
        style={{
          left: '9vw',
          top: '14vh',
          width: '52vw',
        }}
      >
        The Wandering Path
      </h2>

      {/* Subheadline */}
      <p
        ref={subheadRef}
        className="absolute body-om text-[#7A6B60]"
        style={{
          left: '9vw',
          top: '30vh',
          width: '44vw',
        }}
      >
        No algorithm. No viral race. Choose a mood and wander—across topics,
        across time.
      </p>

      {/* Mood cards */}
      <div
        className="absolute flex gap-[3vw]"
        style={{
          left: '9vw',
          top: '46vh',
        }}
      >
        {moods.map((mood, index) => (
          <div
            key={index}
            ref={(el) => { cardsRef.current[index] = el; }}
            className="mood-card"
            style={{ width: '26vw', height: '34vh' }}
          >
            <mood.icon className="w-6 h-6 text-[#C75D3A] mb-4" />
            <h3 className="font-serif text-2xl text-[#2A2320] mb-2">
              {mood.title}
            </h3>
            <p className="text-sm text-[#7A6B60] mb-4">{mood.description}</p>
            <div
              ref={(el) => { underlinesRef.current[index] = el; }}
              className="accent-bar mt-auto"
              style={{ width: '40%', transformOrigin: 'left' }}
            />
            <button className="mt-4 text-sm text-[#C75D3A] hover:underline underline-offset-4">
              Select
            </button>
          </div>
        ))}
      </div>

      {/* Bottom-right micro-note */}
      <p
        ref={noteRef}
        className="absolute text-right text-sm text-[#7A6B60]"
        style={{
          right: '7vw',
          bottom: '10vh',
          width: '26vw',
        }}
      >
        Cross-pollination happens once a day—one post from outside your usual
        paths.
      </p>
    </section>
  );
}
