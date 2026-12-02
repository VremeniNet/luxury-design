import { useRef } from 'react'
import type { CSSProperties } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { company } from '../../config/company'
import { processStages } from '../Process/processData'
import { MeasurementVisual, StructureVisual } from './ProcessEngineering'
import { InstallationVisual, ResultVisual } from './ProcessFinish'
import { animateFinish } from './finishAnimation'
import './ProcessV2.scss'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const desktopQuery =
	'(min-width: 1001px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'
const truckPath = '/images/process-v2/truck'
const firstStage = processStages[0]
const workerSprite = '/images/process-v2/worker/walk.webp'
const walkFrameCount = 16
const walkColumns = 4
const walkRows = 4
const walkCycles = 2

// Timeline units correspond to viewport heights of scroll.
const timing = {
	drive: 1.8,
	exit: 0.7,
	walk: 1.5,
	measurement: 1.1,
	structure: 1.65,
	installation: 2.1,
	result: 1.25,
}
const driveEnd = timing.drive
const walkStart = driveEnd + timing.exit
const walkEnd = walkStart + timing.walk
const measurementEnd = walkEnd + timing.measurement
const total = measurementEnd + timing.structure + timing.installation + timing.result

export default function ProcessV2() {
	const root = useRef<HTMLDivElement>(null)

	useGSAP(
		() => {
			const desktop = root.current
			if (!desktop) return
			const media = gsap.matchMedia()
			media.add(desktopQuery, () => {
				const scenes = gsap.utils.toArray<HTMLElement>(
					'.process__scene',
					desktop,
				)
				const truck = desktop.querySelector<HTMLElement>('.process-v2__truck')
				const wheels = gsap.utils.toArray<HTMLElement>(
					'.process-v2__wheel',
					desktop,
				)
				const route = desktop.querySelector<SVGRectElement>(
					'.process-v2__route-mask',
				)
				const arrival = desktop.querySelector<HTMLElement>(
					'.process-v2__arrival',
				)
				const progress = desktop.querySelector<HTMLElement>(
					'.process__progress-fill',
				)
				const copy = desktop.querySelector<HTMLElement>('.process-v2__intro')
				const nextCopy = desktop.querySelector<HTMLElement>(
					'.process-v2__intro--arrival',
				)
				const worker = desktop.querySelector<HTMLElement>('.process-v2__worker')
				const sprite = desktop.querySelector<HTMLElement>(
					'.process-v2__worker-sprite',
				)
				const entrance = gsap.utils.toArray<HTMLElement>(
					'.process-v2__entrance', desktop,
				)
				if (
					!truck ||
					!route ||
					!arrival ||
					!progress ||
					!copy ||
					!nextCopy ||
					!worker ||
					!sprite ||
					!entrance.length ||
					!scenes.length
				)
					return

				gsap.set(scenes.slice(1), { autoAlpha: 0 })
				gsap.set(scenes[0], { autoAlpha: 1 })
				gsap.set(truck, { left: '1%' })
				gsap.set(wheels, { rotation: 0, transformOrigin: '50% 50%' })
				gsap.set(route, { attr: { width: 0 } })
				gsap.set(arrival, { autoAlpha: 0, y: 8 })
				gsap.set(progress, { scaleX: 0, transformOrigin: 'left center' })
				gsap.set(copy, { autoAlpha: 1, y: 0 })
				gsap.set(nextCopy, { autoAlpha: 0, y: 12 })
				gsap.set(worker, { autoAlpha: 0, left: '65%', y: 0, scale: 1, zIndex: 4, transformOrigin: '50% 100%', filter: 'brightness(1)' })
				gsap.set(entrance, { autoAlpha: 0, y: 8 })
				gsap.set(sprite, { backgroundPosition: '0% 0%' })
				const step = { frame: 0 }
				const drawFrame = () => {
					const index = Math.floor(step.frame + 0.00001) % walkFrameCount
					const column = index % walkColumns
					const row = Math.floor(index / walkColumns)
					const x = (column * 100) / (walkColumns - 1)
					const y = (row * 100) / (walkRows - 1)
					sprite.style.backgroundPosition = `${x}% ${y}%`
				}

				const tl = gsap.timeline({
					defaults: { ease: 'none' },
					scrollTrigger: {
						trigger: desktop,
						start: 'top top',
						end: () => `+=${Math.round(window.innerHeight * total)}`,
						pin: true,
						scrub: 0.65,
						anticipatePin: 1,
						invalidateOnRefresh: true,
					},
				})

				// Travel has its own scroll budget, independently of the other scenes.
				tl.to(
					truck,
					{ left: '38%', duration: timing.drive, ease: 'power1.inOut' },
					0,
				)
				tl.to(
					wheels,
					{ rotation: 780, duration: timing.drive, ease: 'power1.inOut' },
					0,
				)
				tl.to(
					route,
					{
						attr: { width: 735 },
						duration: timing.drive,
						ease: 'power1.inOut',
					},
					0,
				)
				tl.to(arrival, { autoAlpha: 1, y: 0, duration: 0.18 }, driveEnd)

				// Handoff: reveal the installer beside the cab, then follow the same route.
				tl.to(copy, { autoAlpha: 0, y: -12, duration: 0.25 }, driveEnd)
				tl.to(nextCopy, { autoAlpha: 1, y: 0, duration: 0.3 }, driveEnd + 0.23)
				tl.to(entrance, { autoAlpha: 1, y: 0, duration: 0.45 }, driveEnd + 0.1)
				tl.to(
					worker,
					{ autoAlpha: 1, left: '73%', duration: 0.42, ease: 'power1.out' },
					driveEnd + 0.18,
				)
				tl.to(arrival, { autoAlpha: 0, duration: 0.2 }, walkStart)
				tl.to(
					worker,
					{ left: '93%', duration: timing.walk, ease: 'none' },
					walkStart,
				)
				tl.set(worker, { zIndex: 2 }, walkStart + timing.walk * 0.86)
				tl.to(
					step,
					{
						frame: walkFrameCount * walkCycles,
						duration: timing.walk,
						ease: 'none',
						onUpdate: drawFrame,
					},
					walkStart,
				)
				tl.to(
					route,
					{ attr: { width: 1000 }, duration: timing.walk },
					walkStart,
				)
                // Open both leaves inward, keeping the outer edges fixed to the jambs.
                // Tween SVG geometry, not CSS transform origins (which can shift SVG groups).
                const doorOpenStart = walkStart + timing.walk * 0.38
                const doorOpenDuration = timing.walk * 0.34
                const doorParts = gsap.utils.toArray<SVGPathElement>('[data-door-open]', desktop)
                doorParts.forEach((part) => {
                    const openPath = part.getAttribute('data-door-open')
                    if (openPath) tl.to(part, {
                        attr: { d: openPath }, duration: doorOpenDuration,
                        ease: 'power2.inOut',
                    }, doorOpenStart)
                })

                // The worker is in front of the dark interior, but behind the door frame.
                // A short depth movement and fade complete the entrance without a teleport.
                tl.to(worker, {
                    scale: 0.83, y: -8, filter: 'brightness(0.65)',
                    duration: timing.walk * 0.24, ease: 'power1.inOut',
                }, walkStart + timing.walk * 0.76)
                tl.to(worker, { autoAlpha: 0, duration: timing.walk * 0.12 }, walkStart + timing.walk * 0.88)

                const starts = [walkEnd, measurementEnd, measurementEnd + timing.structure, measurementEnd + timing.structure + timing.installation]
                const durations = [timing.measurement, timing.structure, timing.installation, timing.result]
                scenes.slice(1).forEach((scene, index) => {
                    const start = starts[index]
                    const duration = durations[index]
                    const visual = scene.querySelector<HTMLElement>('.process__visual')
                    const text = scene.querySelector<HTMLElement>('.process__copy')
                    tl.to(scene, { autoAlpha: 1, duration: 0.26 }, start)
                    tl.set(scenes[index], { autoAlpha: 0 }, start + 0.26)
                    if (text) tl.fromTo(text, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, immediateRender: false, ease: 'power2.out' }, start + 0.04)
                    if (visual && index >= 2) tl.fromTo(visual, { xPercent: 2, scale: 1.035 }, { xPercent: 0, scale: 1, duration, immediateRender: false }, start)
                })

                // Measurement: draw the room, reveal the installer and show the laser and dimensions.
                const measure = scenes[1]
                const roomLines = gsap.utils.toArray<SVGPathElement>('.engineering__room-line', measure)
                const roomFill = measure.querySelector('.engineering__room-fill')
                const installer = measure.querySelector('.engineering__installer')
                const device = measure.querySelector('.engineering__laser-device')
                const laser = measure.querySelector('.engineering__laser')
                const beam = measure.querySelector('.engineering__beam')
                const dimensions = measure.querySelector('.engineering__dimensions')
                gsap.set(roomLines, { attr: { 'stroke-dashoffset': 1 } })
                gsap.set([roomFill, installer, device, laser, dimensions].filter(Boolean), { autoAlpha: 0 })
                if (beam) gsap.set(beam, { attr: { 'stroke-dashoffset': 1 } })
                tl.to(roomLines, { attr: { 'stroke-dashoffset': 0 }, duration: 0.42, stagger: 0.04 }, walkEnd + 0.04)
                if (roomFill) tl.to(roomFill, { autoAlpha: 1, duration: 0.3 }, walkEnd + 0.22)
                if (installer) tl.fromTo(installer, { x: -18, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.25, immediateRender: false }, walkEnd + 0.28)
                if (device) tl.to(device, { autoAlpha: 1, duration: 0.18 }, walkEnd + 0.44)
                if (laser) tl.to(laser, { autoAlpha: 1, duration: 0.12 }, walkEnd + 0.52)
                if (beam) tl.to(beam, { attr: { 'stroke-dashoffset': 0 }, duration: 0.3 }, walkEnd + 0.53)
                if (dimensions) tl.to(dimensions, { autoAlpha: 1, duration: 0.3 }, walkEnd + 0.68)

                // Engineering: separate parts move into their positions; the detailed original
                // is revealed at the end so the reconstructed cutaway has no seams.
                const structure = scenes[2]
                const slab = structure.querySelector('.engineering__layer--slab')
                const profile = structure.querySelector('.engineering__layer--profile')
                const cloth = structure.querySelector('.engineering__layer--cloth')
                const light = structure.querySelector('.engineering__light')
                const unlit = structure.querySelector('.engineering__unlit')
                const complete = structure.querySelector('.engineering__complete')
                const legend = gsap.utils.toArray<HTMLElement>('.engineering__legend-item', structure)
                gsap.set([slab, profile, cloth, light, complete, ...legend].filter(Boolean), { autoAlpha: 0 })
                if (slab) tl.fromTo(slab, { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.38, immediateRender: false }, measurementEnd + 0.08)
                if (profile) tl.fromTo(profile, { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.48, immediateRender: false }, measurementEnd + 0.38)
                if (light) tl.to(light, { autoAlpha: 1, duration: 0.25 }, measurementEnd + 0.83)
                if (unlit) tl.to(unlit, { autoAlpha: 0, duration: 0.25 }, measurementEnd + 0.83)
                if (cloth) tl.fromTo(cloth, { y: 55, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, immediateRender: false }, measurementEnd + 1.02)
                if (complete) tl.to(complete, { autoAlpha: 1, duration: 0.15 }, measurementEnd + 1.47)
                legend.forEach((item, index) => tl.to(item, { autoAlpha: 1, duration: 0.2 }, measurementEnd + [0.20, 0.65, 1.15][index]))
                animateFinish(tl, scenes[3], scenes[4], measurementEnd + timing.structure, timing.installation, timing.result)
				tl.to(progress, { scaleX: 1, duration: total }, 0)
			})
			return () => media.revert()
		},
		{ scope: root },
	)

	return (
		<div className='process__desktop process-v2' ref={root}>
			<article
				className='process__scene process-v2__delivery'
				style={
					{
						'--scene-bg': firstStage.background,
						'--scene-accent': firstStage.accent,
					} as CSSProperties
				}
			>
				<div className='process-v2__inner container'>
					<div className='process-v2__intro-wrap'>
						<div className='process-v2__intro'>
							<div>
								<p className='process__eyebrow'>Как мы работаем / 01</p>
								<h2>
									Всё начинается
									<br />с деталей.
								</h2>
							</div>
							<div className='process-v2__text'>
								<h3>Привозим материалы</h3>
								<p>{firstStage.description}</p>
							</div>
						</div>
						<div className='process-v2__intro process-v2__intro--arrival'>
							<div>
								<p className='process__eyebrow'>Как мы работаем / 02</p>
								<h2>
									Точность в каждом
									<br />
									миллиметре.
								</h2>
							</div>
							<div className='process-v2__text'>
								<h3>Учитываем детали помещения</h3>
								<p>{processStages[1].description}</p>
							</div>
						</div>
					</div>
					<div className='process-v2__track'>
						<svg
							className='process-v2__architecture'
							viewBox='0 0 1000 300'
							preserveAspectRatio='none'
							aria-hidden='true'
						>
							<g
								fill='none'
								stroke='currentColor'
								strokeWidth='1'
								vectorEffect='non-scaling-stroke'
							>
								<path d='M0 265H1000 M0 258H1000 M20 253V106L114 79V253 M114 253V52H252V253 M252 253V132H365V253 M365 253V82L485 54V253 M485 253V144H570V253 M570 253V65H700V253 M700 253V35H872V253 M872 253V92H980V253' />
								<path d='M130 68H236 M130 94H236 M130 120H236 M130 146H236 M130 172H236 M130 198H236 M130 224H236 M590 90H680 M590 120H680 M590 150H680 M590 180H680 M590 210H680 M720 60H852 M720 90H852 M720 120H852 M720 150H852 M720 180H852 M720 210H852 M744 60V253 M785 60V253 M826 60V253 M900 110V253 M947 110V253' />
							</g>
						</svg>
						<svg
							className='process-v2__route'
							viewBox='0 0 1000 40'
							preserveAspectRatio='none'
							aria-hidden='true'
						>
							<defs>
								<clipPath id='process-v2-route-clip'>
									<rect
										className='process-v2__route-mask'
										x='0'
										y='0'
										width='0'
										height='40'
									/>
								</clipPath>
							</defs>
							<path
								className='process-v2__route-base'
								d='M8 20 H992'
								vectorEffect='non-scaling-stroke'
							/>
							<path
								className='process-v2__route-active'
								d='M8 20 H992'
								clipPath='url(#process-v2-route-clip)'
								vectorEffect='non-scaling-stroke'
							/>
						</svg>
                        {/* Separate background and foreground keep the worker inside the opening. */}
                        <div className='process-v2__entrance process-v2__entrance--interior' aria-hidden='true'>
                            <svg viewBox='0 0 160 240' preserveAspectRatio='none'>
                                <defs>
                                    <linearGradient id='process-door-interior' x1='0' y1='0' x2='0' y2='1'>
                                        <stop offset='0' stopColor='#393730' />
                                        <stop offset='1' stopColor='#514b40' />
                                    </linearGradient>
                                </defs>
                                <path d='M36 39H124V240H36Z' fill='url(#process-door-interior)' />
                            </svg>
                        </div>
                        <div className='process-v2__entrance process-v2__entrance--frame' aria-hidden='true'>
                            <svg viewBox='0 0 160 240' preserveAspectRatio='none'>
                                <path d='M14 240V8H146V240H131V31H29V240Z' fill='#e2d7c6' stroke='#9b8970' strokeWidth='1.5' />
                                <path d='M29 240V31H131V240H124V39H36V240Z' fill='#766a59' stroke='#8c795e' strokeWidth='1.4' />
                                <path d='M21 23H139' stroke='#b08b50' strokeWidth='2' />
                                <g className='process-v2__door-leaf process-v2__door-leaf--left'>
                                    <path d='M36 39 L80 39 L80 240 L36 240 Z' data-door-open='M36 39 L44 51 L44 228 L36 240 Z' fill='#59564d' stroke='#c9b69a' strokeWidth='1' />
                                    <path d='M36 89 L80 89' data-door-open='M36 89 L44 95' stroke='#bba577' strokeWidth='1.2' />
                                    <path d='M72 142 L72 164' data-door-open='M42.5 141.7 L42.5 161.5' stroke='#d5b678' strokeWidth='1.5' strokeLinecap='round' />
                                </g>
                                <g className='process-v2__door-leaf process-v2__door-leaf--right'>
                                    <path d='M124 39 L80 39 L80 240 L124 240 Z' data-door-open='M124 39 L116 51 L116 228 L124 240 Z' fill='#59564d' stroke='#c9b69a' strokeWidth='1' />
                                    <path d='M124 89 L80 89' data-door-open='M124 89 L116 95' stroke='#bba577' strokeWidth='1.2' />
                                    <path d='M88 142 L88 164' data-door-open='M117.5 141.7 L117.5 161.5' stroke='#d5b678' strokeWidth='1.5' strokeLinecap='round' />
                                </g>
                            </svg>
                        </div>
						<div
							className='process-v2__truck'
							role='img'
							aria-label='Иллюстрация фирменного фургона Luxury Design'
						>
							<div className='process-v2__shadow' />
							<img
								className='process-v2__body'
								src={`${truckPath}/body.webp`}
								alt=''
								decoding='async'
							/>
							<img
								className='process-v2__wheel process-v2__wheel--back'
								src={`${truckPath}/wheel-back.webp`}
								alt=''
								decoding='async'
							/>
							<img
								className='process-v2__wheel process-v2__wheel--front'
								src={`${truckPath}/wheel-front.webp`}
								alt=''
								decoding='async'
							/>
							<span className='process-v2__truck-brand' aria-hidden='true'>
								LUXURY DESIGN
							</span>
						</div>
						<div
							className='process-v2__worker'
							role='img'
							aria-label='Монтажник с инструментами идёт к объекту'
						>
							<div className='process-v2__worker-shadow' aria-hidden='true' />
							<div
								className='process-v2__worker-sprite'
								style={{ backgroundImage: `url('${workerSprite}')` }}
								aria-hidden='true'
							/>
						</div>
						<div className='process-v2__arrival'>
							<span /> Материалы на объекте
						</div>
						<span className='process-v2__origin'>01 / Доставка</span>
					</div>
				</div>
			</article>
            <article className='process__scene' style={{ '--scene-bg': '#e9e1d4', '--scene-accent': '#866638' } as CSSProperties}>
                <div className='process__scene-inner container'>
                    <div className='process__copy'>
                        <p className='process__eyebrow'>Как мы работаем <span> / 02</span></p>
                        <h2>Каждый миллиметр имеет значение.</h2>
                        <p className='process__description'>Уточняем размеры, геометрию и расположение освещения. Замер в черте Оренбурга — бесплатно.</p>
                    </div>
                    <figure className='process__figure'>
                        <MeasurementVisual />
                        <figcaption>Схема замера • размеры индивидуальны для каждого проекта</figcaption>
                    </figure>
                </div>
            </article>
			{processStages.slice(2).map((stage, index) => (
				<article
					className={`process__scene${index === 2 ? ' process__scene--final' : ''}`}
					key={stage.image}
					style={
						{
							'--scene-bg': stage.background,
							'--scene-accent': stage.accent,
						} as CSSProperties
					}
				>
					<div className='process__scene-inner container'>
						<div className='process__copy'>
							<p className='process__eyebrow'>
								Как мы работаем <span> / 0{index + 3}</span>
							</p>
							<h2>{stage.title}</h2>
							<p className='process__description'>{stage.description}</p>
							{index === 2 && (
								<a
									className='process__cta'
									href={company.messengers.whatsapp}
									target='_blank'
									rel='noopener noreferrer'
								>
									Записаться на замер{' '}
									<ArrowRight size={18} aria-hidden='true' />
								</a>
							)}
						</div>
						<figure className='process__figure'>
							{index === 0 ? <StructureVisual /> : index === 1 ? <InstallationVisual /> : <ResultVisual />}
                            {index !== 2 && (
                                <figcaption>{index === 0 ? 'Условный разрез • монтаж зависит от выбранной системы' : 'Иллюстрация процесса монтажа'}</figcaption>
                            )}
						</figure>
					</div>
				</article>
			))}
			<div className='process__controls container'>
				<div className='process__hint'>
					<ArrowDown size={16} aria-hidden='true' /> Прокрутите, чтобы
					продолжить
				</div>
				<div className='process__progress' aria-hidden='true'>
					<div className='process__progress-fill' />
				</div>
				<a className='process__skip' href='#advantages'>
					Пропустить <ArrowRight size={15} aria-hidden='true' />
				</a>
			</div>
		</div>
	)
}
