import { useId, useRef, useSyncExternalStore } from 'react'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import { company } from '../../config/company'
import { processStages } from './processData'
import ProcessV2 from '../ProcessV2/ProcessV2'
import './Process.scss'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const mobileQuery =
	'((max-width: 1000px) or (max-height: 599px)) and (prefers-reduced-motion: no-preference)'

const desktopQuery =
	'(min-width: 1001px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'

function subscribeDesktop(callback: () => void) {
	const media = window.matchMedia(desktopQuery)

	media.addEventListener('change', callback)

	return () => {
		media.removeEventListener('change', callback)
	}
}

function getDesktopSnapshot() {
	return window.matchMedia(desktopQuery).matches
}

function Route({ reverse, last }: { reverse: boolean; last: boolean }) {
	const maskId = useId()
	const d = last
		? 'M 7 0 V 76 Q 7 91 22 91 H 50 V 100'
		: 'M 7 0 V 76 Q 7 91 22 91 H 78 Q 93 91 93 100'

	return (
		<svg
			className={`process__route${reverse ? ' process__route--reverse' : ''}`}
			viewBox='0 0 100 100'
			preserveAspectRatio='none'
			aria-hidden='true'
		>
			<defs>
				<mask
					id={maskId}
					x='0'
					y='0'
					width='100'
					height='100'
					maskUnits='userSpaceOnUse'
				>
					<path
						className='process__route-reveal'
						d={d}
						fill='none'
						stroke='white'
						strokeWidth='6'
						strokeLinecap='round'
						pathLength='1'
						strokeDasharray='1 1'
						strokeDashoffset='0'
					/>
				</mask>
			</defs>
			<path
				d={d}
				className='process__route-base'
				vectorEffect='non-scaling-stroke'
			/>
			<path
				d={d}
				className='process__route-active'
				vectorEffect='non-scaling-stroke'
				mask={`url(#${maskId})`}
			/>
		</svg>
	)
}

export default function Process() {
	const root = useRef<HTMLElement>(null)

	const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot)

	useGSAP(
		() => {
			if (!root.current || isDesktop) return
			const scope = root.current
			const media = gsap.matchMedia()

			media.add(mobileQuery, () => {
				const steps = gsap.utils.toArray<HTMLElement>('.process__step', scope)
				steps.forEach(step => {
					const content = step.querySelector<HTMLElement>(
						'.process__step-content',
					)
					const route = step.querySelector<SVGPathElement>(
						'.process__route-reveal',
					)
					if (content) {
						gsap.fromTo(
							content,
							{ opacity: 0, y: 25 },
							{
								opacity: 1,
								y: 0,
								duration: 0.65,
								ease: 'power2.out',
								scrollTrigger: {
									trigger: content,
									start: 'top 88%',
									once: true,
								},
							},
						)
					}
					if (route) {
						gsap.fromTo(
							route,
							{ attr: { 'stroke-dashoffset': 1 } },
							{
								attr: { 'stroke-dashoffset': 0 },
								ease: 'none',
								scrollTrigger: {
									trigger: step,
									start: 'top 85%',
									end: 'bottom 60%',
									scrub: true,
								},
							},
						)
					}
				})
			})

			return () => media.revert()
		},
		{
			scope: root,
			dependencies: [isDesktop],
			revertOnUpdate: true,
		},
	)

	return (
		<section
			className='process'
			id='process'
			ref={root}
			aria-label='Как мы работаем'
		>
			{isDesktop && <ProcessV2 />}

			{!isDesktop && (
				<div className='process__mobile container'>
					<p className='process__eyebrow'>Как мы работаем</p>
					<h2 className='process__mobile-title'>
						Весь процесс — просто и прозрачно.
					</h2>
					<ol className='process__steps'>
						{processStages.map((stage, index) => (
							<li className='process__step' key={stage.image}>
								<Route
									reverse={index % 2 !== 0}
									last={index === processStages.length - 1}
								/>
								<div className='process__step-content'>
									<span className='process__step-number'>
										0{index + 1} / 05
									</span>
									<img
										src={stage.image}
										alt={stage.alt}
										width={index === 4 ? 1400 : 887}
										height={index === 4 ? 1050 : 444}
										loading='lazy'
										decoding='async'
									/>
									<h3>{stage.shortTitle}</h3>
									<p>{stage.description}</p>
								</div>
							</li>
						))}
					</ol>
					<a
						className='process__cta'
						href={company.messengers.telegram}
						target='_blank'
						rel='noopener noreferrer'
					>
						Записаться на замер <ArrowRight size={18} aria-hidden='true' />
					</a>
				</div>
			)}
		</section>
	)
}
