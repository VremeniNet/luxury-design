import { useId } from 'react'

import { formatDimension } from './calculatorData'

import type { CalculatorParams } from './calculatorData'

export default function RoomPreview(params: CalculatorParams) {
	const id = useId()

	const { width, length, ceiling, lighting, spots, lineLength } = params

	const area = width * length

	// Пропорции помещения в перспективе.
	const ratio = width / length

	const halfWidth = Math.max(105, Math.min(190, 155 * Math.sqrt(ratio)))

	const left = 250 - halfWidth
	const right = 250 + halfWidth

	const depth = Math.max(45, Math.min(85, 65 / Math.sqrt(ratio)))

	const backLeft = left + halfWidth * 0.38
	const backRight = right - halfWidth * 0.38

	const top = 45
	const bottom = 300

	const backTop = top + depth
	const backBottom = bottom - depth * 0.65

	const ceilingPath = `
		M ${left} ${top}
		H ${right}
		L ${backRight} ${backTop}
		H ${backLeft}
		Z
	`

	// Координата на плоскости потолка.
	// u — по ширине, v — по глубине.
	const point = (u: number, v: number) => {
		const x1 = backLeft + (left - backLeft) * v
		const x2 = backRight + (right - backRight) * v

		return {
			x: x1 + (x2 - x1) * u,
			y: backTop + (top - backTop) * v,
		}
	}

	const p1 = point(0.04, 0.08)
	const p2 = point(0.96, 0.08)
	const p3 = point(0.96, 0.92)
	const p4 = point(0.04, 0.92)

	const perimeterPath = `
		M ${p1.x} ${p1.y}
		L ${p2.x} ${p2.y}
		L ${p3.x} ${p3.y}
		L ${p4.x} ${p4.y}
		Z
	`

	const columns = Math.ceil(Math.sqrt(spots))
	const rows = Math.ceil(spots / columns)

	const lineSize = Math.min(0.82, Math.max(0.22, lineLength / (width * 2)))

	const windowLeft = backLeft + (backRight - backLeft) * 0.2
	const windowRight = backRight - (backRight - backLeft) * 0.2

	return (
		<div className='calculator-room'>
			<div className='calculator-room__top'>
				<span>Визуализация</span>
				<strong>{formatDimension(area)} м²</strong>
			</div>

			<svg
				className='calculator-room__svg'
				viewBox='0 0 500 350'
				role='img'
				aria-label={`Схема потолка помещения площадью ${formatDimension(area)} квадратных метров`}
			>
				<defs>
					<linearGradient id={`${id}-left`} x1='0%' y1='0%' x2='100%' y2='40%'>
						<stop stopColor='#c5b9a8' />
						<stop offset='1' stopColor='#e9e1d5' />
					</linearGradient>

					<linearGradient id={`${id}-right`} x1='0%' y1='0%' x2='100%' y2='60%'>
						<stop stopColor='#ddd3c4' />
						<stop offset='1' stopColor='#ada08d' />
					</linearGradient>

					<linearGradient id={`${id}-back`} x1='0%' y1='0%' x2='0%' y2='100%'>
						<stop stopColor='#e6ded2' />
						<stop offset='1' stopColor='#c6b8a5' />
					</linearGradient>

					<linearGradient id={`${id}-floor`} x1='0%' y1='0%' x2='0%' y2='100%'>
						<stop stopColor='#a69781' />
						<stop offset='1' stopColor='#cebaa0' />
					</linearGradient>

					<linearGradient
						id={`${id}-ceiling`}
						x1='10%'
						y1='0%'
						x2='60%'
						y2='100%'
					>
						<stop stopColor={ceiling === 'gloss' ? '#aaa59c' : '#c9c4ba'} />

						<stop
							offset='0.5'
							stopColor={ceiling === 'matte' ? '#ded9d0' : '#e8e4dc'}
						/>

						<stop
							offset='1'
							stopColor={ceiling === 'matte' ? '#c8c3b9' : '#b8b2a8'}
						/>
					</linearGradient>

					<linearGradient
						id={`${id}-window`}
						x1='0%'
						y1='0%'
						x2='100%'
						y2='100%'
					>
						<stop stopColor='#b9c9c9' />
						<stop offset='0.5' stopColor='#f9faf3' />
						<stop offset='1' stopColor='#a5b7b7' />
					</linearGradient>

					<radialGradient id={`${id}-wash`}>
						<stop stopColor='#ffe4b2' stopOpacity='0.65' />
						<stop offset='1' stopColor='#ffe4b2' stopOpacity='0' />
					</radialGradient>

					<filter
						id={`${id}-glow`}
						x='-100%'
						y='-100%'
						width='300%'
						height='300%'
					>
						<feGaussianBlur stdDeviation='4' />
					</filter>
				</defs>

				{/* Задняя стена */}
				<path
					d={`M ${backLeft} ${backTop}
						H ${backRight}
						V ${backBottom}
						H ${backLeft} Z`}
					fill={`url(#${id}-back)`}
				/>

				{/* Левая стена */}
				<path
					d={`M ${left} ${top}
						L ${backLeft} ${backTop}
						V ${backBottom}
						L ${left} ${bottom} Z`}
					fill={`url(#${id}-left)`}
				/>

				{/* Правая стена */}
				<path
					d={`M ${right} ${top}
						L ${backRight} ${backTop}
						V ${backBottom}
						L ${right} ${bottom} Z`}
					fill={`url(#${id}-right)`}
				/>

				{/* Пол */}
				<path
					d={`M ${left} ${bottom}
						L ${backLeft} ${backBottom}
						H ${backRight}
						L ${right} ${bottom} Z`}
					fill={`url(#${id}-floor)`}
				/>

				{Array.from({ length: 10 }, (_, index) => {
					const t = index / 9

					return (
						<line
							key={index}
							x1={left + (right - left) * t}
							y1={bottom}
							x2={backLeft + (backRight - backLeft) * t}
							y2={backBottom}
							stroke='#8e806c'
							strokeWidth='0.7'
							opacity='0.35'
						/>
					)
				})}

				{/* Окно */}
				<rect
					x={windowLeft}
					y={backTop + 16}
					width={windowRight - windowLeft}
					height={backBottom - backTop - 16}
					fill={`url(#${id}-window)`}
					stroke='#aaa092'
					strokeWidth='3'
				/>

				<line
					x1='250'
					y1={backTop + 16}
					x2='250'
					y2={backBottom}
					stroke='#f0eee7'
					strokeWidth='3'
				/>

				{/* Шторы */}
				{Array.from({ length: 9 }, (_, index) => (
					<g key={index}>
						<line
							x1={windowLeft - 8 + index * 2.5}
							x2={windowLeft - 8 + index * 2.5}
							y1={backTop + 12}
							y2={backBottom}
							stroke={index % 2 ? '#a89a87' : '#c1b3a0'}
							strokeWidth='3'
						/>

						<line
							x1={windowRight - 12 + index * 2.5}
							x2={windowRight - 12 + index * 2.5}
							y1={backTop + 12}
							y2={backBottom}
							stroke={index % 2 ? '#a89a87' : '#c1b3a0'}
							strokeWidth='3'
						/>
					</g>
				))}

				{/* Свет на стенах */}
				<ellipse
					className='calculator-room__wash'
					cx='250'
					cy={backTop + 24}
					rx={halfWidth * 0.6}
					ry='34'
					fill={`url(#${id}-wash)`}
					opacity={lighting === 'none' ? 0 : 0.75}
				/>

				{/* Потолок */}
				<path
					d={ceilingPath}
					fill={`url(#${id}-ceiling)`}
					stroke='#b5aa9b'
					strokeWidth='0.8'
				/>

				{/* Контурное освещение */}
				{lighting === 'perimeter' && (
					<g className='calculator-room__lighting'>
						<path
							d={perimeterPath}
							fill='none'
							stroke='#ffc779'
							strokeWidth='12'
							filter={`url(#${id}-glow)`}
						/>
						<path
							d={perimeterPath}
							fill='none'
							stroke='#fff9e9'
							strokeWidth='3.2'
							strokeLinejoin='round'
						/>
					</g>
				)}

				{/* Световые линии */}
				{lighting === 'lines' &&
					[0.3, 0.72].map(v => {
						const start = point((1 - lineSize) / 2, v)

						const end = point((1 + lineSize) / 2, v)

						return (
							<g key={v} className='calculator-room__lighting'>
								<line
									x1={start.x}
									y1={start.y}
									x2={end.x}
									y2={end.y}
									stroke='#ffc779'
									strokeWidth='12'
									filter={`url(#${id}-glow)`}
								/>

								<line
									x1={start.x}
									y1={start.y}
									x2={end.x}
									y2={end.y}
									stroke='#fffdf1'
									strokeWidth='3.2'
									strokeLinecap='round'
								/>
							</g>
						)
					})}

				{/* Точечные светильники */}
				{lighting === 'spots' &&
					Array.from({ length: spots }, (_, index) => {
						const col = index % columns
						const row = Math.floor(index / columns)

						const rowCount = Math.min(columns, spots - row * columns)

						const position = point(
							(col + 1) / (rowCount + 1),
							(row + 1) / (rows + 1),
						)

						return (
							<g key={index} className='calculator-room__lighting'>
								<ellipse
									cx={position.x}
									cy={position.y}
									rx='10'
									ry='5'
									fill='#ffd992'
									filter={`url(#${id}-glow)`}
								/>

								<ellipse
									cx={position.x}
									cy={position.y}
									rx='5'
									ry='2.5'
									fill='#fffdf2'
									stroke='#a49c90'
									strokeWidth='0.8'
								/>
							</g>
						)
					})}

				{/* Размеры помещения */}
				<g fill='none' stroke='#9a8d7b' strokeWidth='0.8'>
					<path
						d={`M ${left} 320 H ${right}
							M ${left} 315 V325
							M ${right} 315 V325`}
					/>

					<path
						d={`M ${backRight + 15} ${backBottom + 6}
							L ${right + 15} ${bottom + 6}`}
					/>
				</g>

				<g fill='#756958' fontSize='12' textAnchor='middle'>
					<text x='250' y='340'>
						{formatDimension(width)} м
					</text>

					<text
						x={(backRight + right) / 2 + 23}
						y={(backBottom + bottom) / 2 - 2}
					>
						{formatDimension(length)} м
					</text>
				</g>
			</svg>

			<p className='calculator-room__note'>
				Схематичная визуализация вашего потолка
			</p>
		</div>
	)
}
