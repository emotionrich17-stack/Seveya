import { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, UserCircle, BookOpen, Send, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const communityCards = [
  {
    icon: Users,
    title: 'Micro-Communities',
    description: '12 people. Shared focus. No admins.',
  },
  {
    icon: UserCircle,
    title: 'Mentorship Bridges',
    description: 'Office hours with experienced voices.',
  },
  {
    icon: BookOpen,
    title: 'Silent Reading Rooms',
    description: 'Read together. Reflect together.',
  },
];

export default function Scene5Circles() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const formRef = useRef<HTMLDivElement>(null);
  const newsletterRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading block
      gsap.fromTo(
        headingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Community cards stagger
      cardsRef.current.forEach((card, i) => {
        if (card) {
          gsap.fromTo(
            card,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              delay: i * 0.1,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });

      // Contact form
      gsap.fromTo(
        formRef.current,
        { x: '6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Newsletter
      gsap.fromTo(
        newsletterRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          scrollTrigger: {
            trigger: newsletterRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Footer
      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message. We will respond with care.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Welcome to The Quiet Letter. Expect slowness.');
    setNewsletterEmail('');
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-50"
      style={{
        backgroundColor: '#E9E2D7',
        minHeight: '100vh',
        paddingTop: '10vh',
        paddingBottom: '6vh',
      }}
    >
      {/* Heading block */}
      <div
        ref={headingRef}
        className="mb-12"
        style={{ paddingLeft: '9vw', maxWidth: '52vw' }}
      >
        <h2 className="h2-om font-serif text-[#2A2320] mb-4">
          Circles of Trust
        </h2>
        <p className="body-om text-[#7A6B60]">
          OM is built on small groups, rotating facilitation, and 1:1
          mentorship—not follower counts.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 px-[9vw]">
        {/* Left column - Community cards */}
        <div className="lg:w-[44vw] space-y-6">
          {communityCards.map((card, index) => (
            <div
              key={index}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="card-om flex items-start gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-[#2A2320]/20">
                <card.icon className="w-6 h-6 text-[#C75D3A]" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#2A2320] mb-1">
                  {card.title}
                </h3>
                <p className="text-sm text-[#7A6B60]">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right column - Contact form */}
        <div ref={formRef} className="lg:w-[40vw] lg:pl-8">
          <h3 className="font-serif text-2xl text-[#2A2320] mb-6">
            Write to us
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mono-label block mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="input-om"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="mono-label block mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="input-om"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="mono-label block mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="input-om min-h-[120px] resize-none"
                placeholder="Your thoughts..."
                required
              />
            </div>
            <button type="submit" className="btn-primary flex items-center gap-2">
              <Send className="w-4 h-4" />
              Send message
            </button>
          </form>
        </div>
      </div>

      {/* Newsletter strip */}
      <div
        ref={newsletterRef}
        className="mt-16 mx-[9vw] pt-8 border-t border-[#2A2320]/10"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl text-[#2A2320] mb-2">
              The Quiet Letter
            </h3>
            <p className="text-sm text-[#7A6B60]">
              A weekly digest of slow thinking—no feeds, no noise.
            </p>
          </div>
          <form
            onSubmit={handleNewsletterSubmit}
            className="flex gap-3"
          >
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A6B60]" />
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="input-om pl-10 w-64"
                placeholder="your@email.com"
                required
              />
            </div>
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="mt-16 mx-[9vw] pt-8 border-t border-[#2A2320]/10"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm text-[#7A6B60] hover:text-[#C75D3A] transition-colors"
            >
              Guidelines
            </a>
            <a
              href="#"
              className="text-sm text-[#7A6B60] hover:text-[#C75D3A] transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-[#7A6B60] hover:text-[#C75D3A] transition-colors"
            >
              Accessibility
            </a>
            <a
              href="#"
              className="text-sm text-[#7A6B60] hover:text-[#C75D3A] transition-colors"
            >
              GitHub
            </a>
          </div>
          <p className="text-sm text-[#7A6B60]">
            &copy; OM Digital Ashram. Built for slowness.
          </p>
        </div>
      </footer>
    </section>
  );
}
