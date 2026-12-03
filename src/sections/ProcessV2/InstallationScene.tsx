import { useId } from 'react'
import './InstallationScene.scss'

export const clothLoose =
	'M42 35 L958 35 L815 180 C735 198 677 264 510 278 C349 280 266 214 185 180 Z'
export const clothHalf =
	'M42 35 L958 35 L815 180 C735 180 677 207 510 221 C349 224 266 189 185 180 Z'
export const clothFlat =
	'M42 35 L958 35 L815 180 C735 180 677 180 510 180 C349 180 266 180 185 180 Z'
export const poseCount = 13
const sprite = `${import.meta.env.BASE_URL}images/process-v2/installation/installer-poses.webp`

export default function InstallationScene() {
	const id = useId()
	const url = (suffix: string) => `url(#${id}-${suffix})`
	return (
		<div
			className='install27'
			role='img'
			aria-label='Условная сцена монтажа: два мастера на стремянках устанавливают полотно, после чего включается контурное освещение'
		>
			<svg
				className='install27__room'
				viewBox='0 0 1000 660'
				aria-hidden='true'
			>
				<defs>
					<linearGradient id={`${id}-back`} x1='0' y1='0' x2='.2' y2='1'>
						<stop stopColor='#b8a995' />
						<stop offset='.38' stopColor='#ded3c4' />
						<stop offset='1' stopColor='#c7b9a6' />
					</linearGradient>
					<linearGradient id={`${id}-left`} x1='0' x2='1' y1='.2' y2='.65'>
						<stop stopColor='#e9e1d5' />
						<stop offset='1' stopColor='#c2b19b' />
					</linearGradient>
					<linearGradient id={`${id}-right`} x1='0' x2='1' y1='.4' y2='.7'>
						<stop stopColor='#b0a18d' />
						<stop offset='1' stopColor='#ddd0be' />
					</linearGradient>
					<linearGradient id={`${id}-floor`} x1='0' y1='0' x2='.2' y2='1'>
						<stop stopColor='#ad9c84' />
						<stop offset='1' stopColor='#e1d5c1' />
					</linearGradient>
					<linearGradient id={`${id}-slab`} x1='.1' y1='0' x2='.7' y2='1'>
						<stop stopColor='#a59b8c' />
						<stop offset='1' stopColor='#7d756a' />
					</linearGradient>
					<linearGradient id={`${id}-glass`} x1='0' y1='0' x2='.6' y2='1'>
						<stop stopColor='#f8f6f0' />
						<stop offset='1' stopColor='#d6d5ca' />
					</linearGradient>
					<linearGradient id={`${id}-cloth`} x1='.3' y1='0' x2='.65' y2='1'>
						<stop stopColor='#faf7f0' />
						<stop offset='.7' stopColor='#e8dfd2' />
						<stop offset='1' stopColor='#c9bbaa' />
					</linearGradient>
					<linearGradient id={`${id}-steel`} x1='0' y1='0' x2='0' y2='1'>
						<stop stopColor='#827e75' />
						<stop offset='.25' stopColor='#e6e1d7' />
						<stop offset='.55' stopColor='#a6a199' />
						<stop offset='1' stopColor='#615e58' />
					</linearGradient>
					<linearGradient id={`${id}-lightwash`} x1='0' y1='0' x2='0' y2='1'>
						<stop stopColor='#ffd596' stopOpacity='.7' />
						<stop offset='1' stopColor='#f9c57b' stopOpacity='0' />
					</linearGradient>
					<filter
						id={`${id}-glow`}
						x='-15%'
						y='-40%'
						width='130%'
						height='180%'
					>
						<feGaussianBlur stdDeviation='11' />
					</filter>
					<filter id={`${id}-texture`} x='0%' y='0%' width='100%' height='100%'>
						<feTurbulence
							type='fractalNoise'
							baseFrequency='.55'
							numOctaves='3'
							seed='8'
						/>
						<feColorMatrix type='saturate' values='0' />
					</filter>
					<filter
						id={`${id}-shadow`}
						x='-30%'
						y='-100%'
						width='160%'
						height='300%'
					>
						<feGaussianBlur stdDeviation='9' />
					</filter>
					<clipPath id={`${id}-roomclip`}>
						<rect x='0' y='0' width='1000' height='660' />
					</clipPath>
					<clipPath id={`${id}-ceilingclip`}>
						<path d='M42 35H958L815 180H185Z' />
					</clipPath>
					<clipPath id={`${id}-fabricclip`}>
						<use href={`#${id}-fabric`} />
					</clipPath>
				</defs>
				<g clipPath={url('roomclip')}>
					{/* Independent architectural surfaces, not a cropped installation photograph. */}
					<path fill={url('back')} d='M185 180H815V540H185Z' />
					<path fill={url('left')} d='M0 0L185 180V540L0 660Z' />
					<path fill={url('right')} d='M1000 0L815 180V540L1000 660Z' />
					<path fill={url('floor')} d='M0 660L185 540H815L1000 660Z' />
					<path fill={url('slab')} d='M0 0H1000L815 180H185Z' />
					<g opacity='.055' style={{ mixBlendMode: 'multiply' }}>
						<rect width='1000' height='660' filter={url('texture')} />
					</g>
					<g stroke='#948775' strokeWidth='1' opacity='.35' fill='none'>
						<path d='M185 540H815M185 180V540M815 180V540' />
						<path d='M54 660L240 540M240 660L350 540M427 660L460 540M615 660L570 540M802 660L680 540M980 660L790 540' />
						<path d='M110 590H890M43 634H957' />
					</g>
					<g fill='none' stroke='#9c8b74' opacity='.75'>
						<path d='M0 648L185 529H815L1000 648' strokeWidth='3' />
						<path d='M0 642L185 523H815L1000 642' />
					</g>
					{/* Window on the left wall, with inset jamb and soft daylight. */}
					<path d='M21 221L145 284V488L21 561Z' fill='#b5a48e' />
					<path
						d='M31 235L134 290V482L31 540Z'
						fill='#f4eee3'
						stroke='#c6b8a5'
						strokeWidth='6'
					/>
					<path d='M41 247L124 297V474L41 522Z' fill={url('glass')} />
					<path
						d='M83 272V498M41 379L124 378'
						fill='none'
						stroke='#b3b1a7'
						strokeWidth='3'
					/>
					<path d='M31 540L134 482L146 488L21 561Z' fill='#f5eee3' />
					<path d='M31 236L134 290' stroke='#fffaf1' strokeWidth='2' />
					<g
						clipPath={url('ceilingclip')}
						fill='none'
						stroke='#6c655b'
						opacity='.6'
					>
						<path d='M100 48H900M140 85H860M179 123H821' />
						<path d='M255 35L345 180M500 35V180M745 35L655 180' />
					</g>
					{/* Aluminium perimeter and channels remain separate from the membrane. */}
					<g className='install27__profile' fill='none' strokeLinejoin='round'>
						<path
							d='M42 35H958L815 180H185Z'
							stroke='#514b42'
							strokeWidth='13'
						/>
						<path
							d='M42 35H958L815 180H185Z'
							stroke={url('steel')}
							strokeWidth='9'
						/>
						<path
							d='M42 35H958L815 180H185Z'
							stroke='#d8d1c5'
							strokeWidth='2'
						/>
						<path
							d='M185 185H815L958 40M185 185L42 40'
							stroke='#6f6456'
							strokeWidth='3'
						/>
						{Array.from({ length: 10 }, (_, n) => (
							<circle
								key={n}
								cx={210 + n * 64}
								cy='180'
								r='1.8'
								fill='#4e4b46'
								stroke='none'
							/>
						))}
					</g>
					<g className='install27__cloth'>
						<path
							id={`${id}-fabric`}
							className='install27__fabric'
							d={clothLoose}
							fill={url('cloth')}
							stroke='#c5b7a5'
							strokeWidth='1.3'
						/>
						<g
							className='install27__folds'
							clipPath={url('fabricclip')}
							fill='none'
							strokeLinecap='round'
						>
							<path
								d='M185 180C315 212 398 265 510 278C652 271 737 208 815 180'
								stroke='#aa9c88'
								strokeWidth='4'
								opacity='.5'
							/>
							<path
								d='M70 45C180 108 335 205 504 267M930 45C821 108 684 202 517 267M285 35C306 111 390 216 490 260M715 35C689 120 619 218 526 260'
								stroke='#b7a993'
								strokeWidth='2.5'
								opacity='.5'
							/>
							<path
								d='M88 46C231 105 359 211 503 258M910 46C769 108 640 211 520 259M319 40C351 125 411 214 497 254M678 40C647 125 592 212 524 254'
								stroke='#fffdf6'
								strokeWidth='4'
								opacity='.55'
							/>
						</g>
					</g>
					<g className='install27__lighting'>
						<path
							d='M185 183H815V310H185Z'
							fill={url('lightwash')}
							opacity='.7'
						/>
						<path
							d='M42 35L185 180H815L958 35'
							fill='none'
							stroke='#f9b85f'
							strokeWidth='18'
							filter={url('glow')}
						/>
						<path
							d='M42 35L185 180H815L958 35'
							fill='none'
							stroke='#ffe5af'
							strokeWidth='5'
							strokeLinejoin='round'
						/>
						<path
							className='install27__led'
							d='M42 35L185 180H815L958 35'
							pathLength='1'
							fill='none'
							stroke='#fff9e9'
							strokeWidth='3'
							strokeLinejoin='round'
						/>
					</g>
					{/* Ladders are standalone groups with metal rails and individual steps. */}
					{[320, 680].map((x, i) => (
						<g
							key={x}
							className='install27__ladder'
							transform={`translate(${x} 0)`}
						>
							<ellipse
								cx='0'
								cy='618'
								rx='89'
								ry='9'
								fill='#403426'
								opacity='.23'
								filter={url('shadow')}
							/>
							<g transform={i ? 'scale(-1 1)' : undefined}>
								<path
									d='M-26 490L-73 617M27 490L75 617'
									fill='none'
									stroke='#635d52'
									strokeWidth='10'
									strokeLinecap='round'
								/>
								<path
									d='M-26 490L-73 617M27 490L75 617'
									fill='none'
									stroke='#a6a097'
									strokeWidth='6'
								/>
								<path
									d='M-19 493L-47 616M34 493L60 616'
									fill='none'
									stroke='#4f4e4a'
									strokeWidth='13'
									strokeLinecap='round'
								/>
								<path
									d='M-19 493L-47 616M34 493L60 616'
									fill='none'
									stroke='#d3cfc5'
									strokeWidth='8'
									strokeLinecap='round'
								/>
								{[520, 548, 577, 605].map((y, n) => (
									<g key={y}>
										<path
											d={`M${-25 - n * 6} ${y}H${40 + n * 6}`}
											stroke='#6c6961'
											strokeWidth='9'
											strokeLinecap='round'
										/>
										<path
											d={`M${-25 - n * 6} ${y - 2}H${40 + n * 6}`}
											stroke='#dfdbd1'
											strokeWidth='4'
											strokeLinecap='round'
										/>
									</g>
								))}
								<path
									d='M-29 484H38L47 493L34 503H-30L-39 494Z'
									fill='#b08b45'
									stroke='#7c6136'
									strokeWidth='2'
								/>
								<path d='M-29 484H38L47 493H-39Z' fill='#dbba72' />
								<path
									d='M-53 616H-40M54 616H67M-79 617H-67M68 617H82'
									stroke='#45423d'
									strokeWidth='6'
									strokeLinecap='round'
								/>
							</g>
						</g>
					))}
				</g>
			</svg>
			{(['left', 'right'] as const).map(side => (
				<div
					key={side}
					className={`install27__worker install27__worker--${side}`}
					aria-hidden='true'
				>
					<div
						className='install27__pose'
						style={{ backgroundImage: `url('${sprite}')` }}
					/>
				</div>
			))}
		</div>
	)
}
