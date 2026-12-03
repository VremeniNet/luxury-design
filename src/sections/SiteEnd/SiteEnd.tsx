import Reviews from '../Reviews/Reviews'
import Footer from '../../components/Footer/Footer'

import './SiteEnd.scss'

export default function SiteEnd() {
	return (
		<div className='site-end'>
			<div className='site-end__background' aria-hidden='true'>
				<svg
					className='site-end__light'
					viewBox='0 0 1440 210'
					preserveAspectRatio='none'
				>
					<defs>
						<linearGradient
							id='site-end-light-gradient'
							x1='0%'
							y1='0%'
							x2='100%'
							y2='0%'
						>
							<stop offset='0%' stopColor='#b69460' stopOpacity='0' />

							<stop offset='35%' stopColor='#c5a16b' stopOpacity='0.25' />

							<stop offset='65%' stopColor='#ffce91' stopOpacity='0.85' />

							<stop offset='85%' stopColor='#fff0cc' />

							<stop offset='100%' stopColor='#fff8e9' />
						</linearGradient>

						<linearGradient
							id='site-end-wall-gradient'
							x1='0%'
							y1='0%'
							x2='0%'
							y2='100%'
						>
							<stop stopColor='#776048' stopOpacity='0.28' />

							<stop offset='100%' stopColor='#211e1a' stopOpacity='0' />
						</linearGradient>

						<filter
							id='site-end-glow-wide'
							x='-20%'
							y='-100%'
							width='140%'
							height='300%'
						>
							<feGaussianBlur stdDeviation='18' />
						</filter>

						<filter
							id='site-end-glow-near'
							x='-20%'
							y='-100%'
							width='140%'
							height='300%'
						>
							<feGaussianBlur stdDeviation='5' />
						</filter>
					</defs>

					{/* Поверхность стены под световой линией */}
					<path
						d='
							M -40 165
							C 280 165, 530 173, 780 151
							C 1010 131, 1115 67, 1250 50
							S 1430 24, 1490 -4
							L 1490 210
							H -40 Z
						'
						fill='url(#site-end-wall-gradient)'
					/>

					{/* Широкое рассеянное свечение */}
					<path
						className='site-end__light-halo'
						d='
							M -40 165
							C 280 165, 530 173, 780 151
							C 1010 131, 1115 67, 1250 50
							S 1430 24, 1490 -4
						'
						fill='none'
						stroke='url(#site-end-light-gradient)'
						strokeWidth='38'
						filter='url(#site-end-glow-wide)'
					/>

					{/* Свечение рядом с источником света */}
					<path
						d='
							M -40 165
							C 280 165, 530 173, 780 151
							C 1010 131, 1115 67, 1250 50
							S 1430 24, 1490 -4
						'
						fill='none'
						stroke='url(#site-end-light-gradient)'
						strokeWidth='13'
						filter='url(#site-end-glow-near)'
					/>

					{/* Сама световая линия */}
					<path
						d='
							M -40 165
							C 280 165, 530 173, 780 151
							C 1010 131, 1115 67, 1250 50
							S 1430 24, 1490 -4
						'
						fill='none'
						stroke='url(#site-end-light-gradient)'
						strokeWidth='2.5'
						strokeLinecap='round'
						vectorEffect='non-scaling-stroke'
					/>
				</svg>
			</div>

			<Reviews />
			<Footer />
		</div>
	)
}
