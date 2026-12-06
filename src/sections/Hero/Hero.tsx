import { ArrowRight, MapPin, ChevronDown } from 'lucide-react'

import { company } from '../../config/company'
import './Hero.scss'

export default function Hero() {
	return (
		<section className='hero' id='home'>
			<div className='hero__background' />

			<div className='hero__container container'>
				<div className='hero__content'>
					<div className='hero__eyebrow'>
						<span className='hero__line' />
						Натяжные потолки в Оренбурге
					</div>

					<h1 className='hero__title' tabIndex={-1}>
						Потолки, которые <br className='hero__break' />
						создают атмосферу
					</h1>

					<p className='hero__description'>
						Современные натяжные потолки и освещение под ваш интерьер.
						Профессиональный монтаж с гарантией на материалы и работы.
					</p>

					<div className='hero__actions'>
						<a
							className='hero__button hero__button--primary'
							href='#calculator'
						>
							Рассчитать стоимость
							<ArrowRight size={19} />
						</a>

						<a
							className='hero__button hero__button--secondary'
							href='#portfolio'
						>
							Смотреть работы
							<ArrowRight size={17} />
						</a>
					</div>

					<div className='hero__location'>
						<MapPin size={17} />
						{company.region}
					</div>
				</div>

				<div className='hero__details'>
					<span>Свет.</span>
					<span>Геометрия.</span>
					<span>Комфорт.</span>
				</div>

				<a className='hero__scroll' href='#process'>
					<ChevronDown size={20} />
					<span>Познакомьтесь с нашим процессом</span>
				</a>
			</div>
		</section>
	)
}
