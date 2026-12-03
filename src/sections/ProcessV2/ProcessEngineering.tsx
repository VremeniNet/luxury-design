import { useId } from 'react'
import './ProcessEngineering.scss'

const workerSprite = `${import.meta.env.BASE_URL}images/process-v2/worker/walk.webp`

// The dimensions are illustrative, not a quotation or a measured customer room.
export function MeasurementVisual() {
	const marker = useId()
	return (
		<div
			className='engineering__measure'
			role='img'
			aria-label='Схема замера комнаты: ширина, длина, высота и лазерный уровень'
		>
			<svg
				viewBox='0 0 760 510'
				className='engineering__drawing'
				aria-hidden='true'
			>
				<defs>
					<linearGradient id={`${marker}-wall`} x1='0' x2='1' y1='0' y2='1'>
						<stop stopColor='#faf5ec' />
						<stop offset='1' stopColor='#d7cbbb' />
					</linearGradient>
					<marker
						id={`${marker}-arrow`}
						markerWidth='6'
						markerHeight='6'
						refX='3'
						refY='3'
						orient='auto-start-reverse'
					>
						<path d='M6 3L0 0V6Z' fill='#98733c' />
					</marker>
				</defs>
				<g
					className='engineering__room-fill'
					fill={`url(#${marker}-wall)`}
					stroke='none'
				>
					<path d='M84 135L482 78L664 183V400L274 458L84 350Z' />
					<path
						d='M84 350L274 458L664 400L482 294Z'
						fill='#cbbba6'
						opacity='.55'
					/>
					<path d='M482 78L664 183V400L482 294Z' fill='#d4c6b3' />
				</g>
				<g
					fill='none'
					stroke='#827768'
					strokeWidth='1.5'
					strokeLinejoin='round'
				>
					<path
						className='engineering__room-line'
						pathLength='1'
						d='M84 350V135L482 78L664 183V400L274 458L84 350'
					/>
					<path
						className='engineering__room-line'
						pathLength='1'
						d='M84 135L274 241L664 183M274 241V458M482 78V294L664 400M84 350L482 294'
					/>
					<path
						className='engineering__room-line'
						pathLength='1'
						d='M130 178L229 233V313L130 258ZM180 205V285M130 218L229 273'
					/>
					<path
						className='engineering__room-line'
						pathLength='1'
						d='M529 137L619 188V373L529 321Z'
					/>
				</g>
				<g
					className='engineering__dimensions'
					fill='none'
					stroke='#98733c'
					strokeWidth='1.3'
				>
					<path
						d='M84 350V392M274 458V492M664 400V432M482 78V45M84 135V106'
						strokeDasharray='3 4'
						opacity='.7'
					/>
					<path
						d='M84 386L274 490M282 490L664 432M49 135V350'
						markerStart={`url(#${marker}-arrow)`}
						markerEnd={`url(#${marker}-arrow)`}
					/>
					<path d='M49 135H84M49 350H84' strokeDasharray='3 4' opacity='.7' />
					<g
						fill='#876532'
						stroke='none'
						fontSize='14'
						fontWeight='650'
						letterSpacing='.4'
					>
						<text x='157' y='448' transform='rotate(29 157 448)'>
							Длина
						</text>
						<text x='451' y='475' transform='rotate(-9 451 475)'>
							Ширина
						</text>
						<text x='35' y='275' transform='rotate(-90 35 275)'>
							Высота
						</text>
					</g>
				</g>
				<g
					className='engineering__laser-device'
					stroke='#403e37'
					strokeWidth='3'
					strokeLinecap='round'
				>
					<path d='M429 328L404 382M429 328L453 379M429 328V390' fill='none' />
					<rect x='415' y='307' width='29' height='22' rx='4' fill='#4a4942' />
					<circle cx='432' cy='316' r='3' fill='#e7c77b' stroke='none' />
				</g>
				<g
					className='engineering__laser'
					fill='none'
					stroke='#b48b45'
					strokeWidth='2'
					strokeLinecap='round'
				>
					<path
						className='engineering__beam'
						pathLength='1'
						d='M432 316L484 228L664 334M484 228L84 285'
					/>
					<circle cx='484' cy='228' r='4' fill='#dfb969' stroke='none' />
				</g>
			</svg>
			<div
				className='engineering__installer'
				style={{ backgroundImage: `url('${workerSprite}')` }}
				aria-hidden='true'
			/>
			<span className='engineering__tag'>Геометрия помещения</span>
		</div>
	)
}

const structureImage = `${import.meta.env.BASE_URL}images/process/structure.webp`
// Each mask selects a different part of the existing detailed illustration.
export function StructureVisual() {
	const id = useId()
	return (
		<div
			className='engineering__structure'
			role='img'
			aria-label='Условная послойная визуализация потолка: перекрытие, крепления, профиль, свет и полотно'
		>
			<svg viewBox='0 0 887 520' aria-hidden='true'>
				<defs>
					<clipPath id={`${id}-slab`}>
						<path d='M66 148L460 2L819 147V181L744 207L510 117L164 221L66 186Z' />
					</clipPath>
					<clipPath id={`${id}-profile`}>
						<path d='M79 249L149 222L149 171L192 156L195 212L318 162L318 111L361 96L372 151L510 117L697 185L697 162L737 152L748 207L809 239V305L517 204L79 316Z' />
					</clipPath>
					<clipPath id={`${id}-cloth`}>
						<path d='M80 316L517 204L809 305L437 386Z' />
					</clipPath>
					<filter
						id={`${id}-glow`}
						x='-25%'
						y='-100%'
						width='150%'
						height='300%'
					>
						<feGaussianBlur stdDeviation='5' />
					</filter>
				</defs>
				<g transform='translate(0 42)'>
					<g className='engineering__layer engineering__layer--slab'>
						<image
							href={structureImage}
							width='887'
							height='444'
							clipPath={`url(#${id}-slab)`}
						/>
					</g>
					<g className='engineering__layer engineering__layer--profile'>
						<image
							href={structureImage}
							width='887'
							height='444'
							clipPath={`url(#${id}-profile)`}
						/>
						<path
							d='M144 263L508 162'
							stroke='#40392e'
							strokeWidth='6'
							strokeLinecap='round'
							className='engineering__unlit'
						/>
						<g className='engineering__light'>
							<path
								d='M144 263L508 162'
								stroke='#e9ad54'
								strokeWidth='12'
								filter={`url(#${id}-glow)`}
								fill='none'
							/>
							<path
								d='M144 263L508 162'
								stroke='#fff0c8'
								strokeWidth='3'
								strokeLinecap='round'
								fill='none'
							/>
						</g>
					</g>
					<g className='engineering__layer engineering__layer--cloth'>
						<image
							href={structureImage}
							width='887'
							height='444'
							clipPath={`url(#${id}-cloth)`}
						/>
					</g>
					<image
						className='engineering__complete'
						href={structureImage}
						width='887'
						height='444'
					/>
				</g>
			</svg>
			<div className='engineering__legend' aria-hidden='true'>
				<span className='engineering__legend-item'>
					<i />
					Перекрытие
				</span>
				<span className='engineering__legend-item'>
					<i />
					Профиль и свет
				</span>
				<span className='engineering__legend-item'>
					<i />
					Полотно
				</span>
			</div>
		</div>
	)
}
