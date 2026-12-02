import { useId, useRef } from 'react';
import type { CSSProperties } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { company } from '../../config/company';
import { processStages } from './processData';
import './Process.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const desktopQuery = '(min-width: 1001px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';
const mobileQuery = '((max-width: 1000px) or (max-height: 599px)) and (prefers-reduced-motion: no-preference)';

function Route({ reverse, last }: { reverse: boolean; last: boolean }) {
  const maskId = useId();
  const d = last
    ? 'M 7 0 V 76 Q 7 91 22 91 H 50 V 100'
    : 'M 7 0 V 76 Q 7 91 22 91 H 78 Q 93 91 93 100';

  return (
    <svg
      className={`process__route${reverse ? ' process__route--reverse' : ''}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <mask id={maskId} x="0" y="0" width="100" height="100" maskUnits="userSpaceOnUse">
          <path
            className="process__route-reveal"
            d={d}
            fill="none"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1 1"
            strokeDashoffset="0"
          />
        </mask>
      </defs>
      <path d={d} className="process__route-base" vectorEffect="non-scaling-stroke" />
      <path d={d} className="process__route-active" vectorEffect="non-scaling-stroke" mask={`url(#${maskId})`} />
    </svg>
  );
}

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!root.current) return;
    const scope = root.current;
    const media = gsap.matchMedia();

    media.add(desktopQuery, () => {
      const desktop = scope.querySelector<HTMLElement>('.process__desktop');
      if (!desktop) return;
      const scenes = gsap.utils.toArray<HTMLElement>('.process__scene', desktop);
      const progress = desktop.querySelector<HTMLElement>('.process__progress-fill');
      if (!scenes.length || !progress) return;

      gsap.set(scenes.slice(1), { autoAlpha: 0 });
      gsap.set(scenes[0], { autoAlpha: 1 });
      gsap.set(progress, { scaleX: 0, transformOrigin: 'left center' });

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: desktop,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 3.5)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      scenes.forEach((scene, index) => {
        const visual = scene.querySelector<HTMLElement>('.process__visual');
        const copy = scene.querySelector<HTMLElement>('.process__copy');
        const start = index;

        if (index > 0) {
          timeline.to(scene, { autoAlpha: 1, duration: 0.34 }, start - 0.25);
          timeline.set(scenes[index - 1], { autoAlpha: 0 }, start + 0.09);
          if (copy) {
            timeline.fromTo(copy, { y: 22, opacity: 0 }, {
              y: 0, opacity: 1, duration: 0.4, ease: 'power2.out', immediateRender: false,
            }, start - 0.18);
          }
        }

        if (visual) {
          timeline.fromTo(visual, {
            xPercent: index === 0 ? 6 : 2,
            scale: 1.035,
          }, {
            xPercent: index === 0 ? -2 : 0,
            scale: 1,
            duration: 1,
            immediateRender: false,
          }, start);
        }
      });

      timeline.to(progress, { scaleX: 1, duration: scenes.length }, 0);
    });

    media.add(mobileQuery, () => {
      const steps = gsap.utils.toArray<HTMLElement>('.process__step', scope);
      steps.forEach((step) => {
        const content = step.querySelector<HTMLElement>('.process__step-content');
        const route = step.querySelector<SVGPathElement>('.process__route-reveal');
        if (content) {
          gsap.fromTo(content, { opacity: 0, y: 25 }, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: { trigger: content, start: 'top 88%', once: true },
          });
        }
        if (route) {
          gsap.fromTo(route, { attr: { 'stroke-dashoffset': 1 } }, {
            attr: { 'stroke-dashoffset': 0 },
            ease: 'none',
            scrollTrigger: { trigger: step, start: 'top 85%', end: 'bottom 60%', scrub: true },
          });
        }
      });
    });

    return () => media.revert();
  }, { scope: root });

  return (
    <section className="process" id="process" ref={root} aria-label="Как мы работаем">
      <div className="process__desktop">
        {processStages.map((stage, index) => (
          <article
            className={`process__scene${index === processStages.length - 1 ? ' process__scene--final' : ''}`}
            key={stage.image}
            style={{ '--scene-bg': stage.background, '--scene-accent': stage.accent } as CSSProperties}
          >
            <div className="process__scene-inner container">
              <div className="process__copy">
                <p className="process__eyebrow">Как мы работаем <span> / 0{index + 1}</span></p>
                <h2>{stage.title}</h2>
                <p className="process__description">{stage.description}</p>
                {index === processStages.length - 1 && (
                  <a className="process__cta" href={company.messengers.whatsapp} target="_blank" rel="noopener noreferrer">
                    Записаться на замер <ArrowRight size={18} aria-hidden="true" />
                  </a>
                )}
              </div>
              <figure className="process__figure">
                <div className="process__visual">
                  <img src={stage.image} alt={stage.alt} width={index === 4 ? 1400 : 887} height={index === 4 ? 1050 : 444} decoding="async" />
                </div>
                <figcaption>{stage.note}</figcaption>
              </figure>
            </div>
          </article>
        ))}
        <div className="process__controls container">
          <div className="process__hint"><ArrowDown size={16} aria-hidden="true" /> Прокрутите, чтобы продолжить</div>
          <div className="process__progress" aria-hidden="true"><div className="process__progress-fill" /></div>
          <a className="process__skip" href="#advantages">Пропустить <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>

      <div className="process__mobile container">
        <p className="process__eyebrow">Как мы работаем</p>
        <h2 className="process__mobile-title">Весь процесс — просто и прозрачно.</h2>
        <ol className="process__steps">
          {processStages.map((stage, index) => (
            <li className="process__step" key={stage.image}>
              <Route reverse={index % 2 !== 0} last={index === processStages.length - 1} />
              <div className="process__step-content">
                <span className="process__step-number">0{index + 1} / 05</span>
                <img src={stage.image} alt={stage.alt} width={index === 4 ? 1400 : 887} height={index === 4 ? 1050 : 444} loading="lazy" decoding="async" />
                <h3>{stage.shortTitle}</h3>
                <p>{stage.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <a className="process__cta" href={company.messengers.whatsapp} target="_blank" rel="noopener noreferrer">
          Записаться на замер <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
