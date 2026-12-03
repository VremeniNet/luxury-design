import { useId } from 'react'
import './ProcessFinish.scss'

const assets = `${import.meta.env.BASE_URL}images/process-v2/finish`

export { default as InstallationVisual } from './InstallationScene'

// Both layers use the same generated interior and identical framing.
export function ResultVisual() {
	const id = useId()
	return (
		<div
			className='finish__result'
			role='img'
			aria-label='Визуализация интерьера с натяжным потолком и световыми линиями'
		>
			<img
				className='finish__dim'
				src={`${assets}/interior-v291-dim.webp`}
				width={1400}
				height={1050}
				alt=''
				decoding='async'
			/>
			<svg
				className='finish__result-trace finish__overlay'
				viewBox='0 0 1400 1050'
				aria-hidden='true'
			>
				<defs>
					<filter
						id={`${id}-trace`}
						x='-20%'
						y='-50%'
						width='140%'
						height='200%'
					>
						<feGaussianBlur stdDeviation='9' />
					</filter>
				</defs>
				<path
					className='finish__trace-line'
					pathLength='1'
					d='M640 504 C544 474 368 425 296 394 C231 367 226 342 294 318 C421 276 712 227 906 190 C1032 167 1112 106 1200 0'
					fill='none'
					stroke='#ffdc9d'
					strokeWidth='16'
					filter={`url(#${id}-trace)`}
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
				<path
					className='finish__trace-line'
					pathLength='1'
					d='M640 504 C544 474 368 425 296 394 C231 367 226 342 294 318 C421 276 712 227 906 190 C1032 167 1112 106 1200 0'
					fill='none'
					stroke='#fff7e2'
					strokeWidth='6'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
			</svg>
			<img
				className='finish__lit'
				src={`${assets}/interior-v291-lit.webp`}
				width={1400}
				height={1050}
				alt=''
				decoding='async'
			/>
		</div>
	)
}
