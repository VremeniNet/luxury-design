import { ArrowUpRight, Phone, MessageCircle, Send, MapPin } from 'lucide-react'

import { company } from '../../config/company'

import './Footer.scss'

export default function Footer() {
	return (
		<footer className='footer' id='contacts' aria-labelledby='footer-title'>
			<div className='container'>
				<div className='footer__main'>
					<h2 id='footer-title'>Готовы обсудить проект?</h2>

					<p className='footer__description'>
						Оставьте заявку — мы свяжемся с вами, проконсультируем и бесплатно
						сделаем замер в черте города.
					</p>

					<a
						className='footer__button'
						href={company.messengers.telegram}
						target='_blank'
						rel='noopener noreferrer'
					>
						Оставить заявку
						<ArrowUpRight size={17} />
					</a>

					<div className='footer__contacts'>
						<a className='footer__phone' href={company.phone.link}>
							<Phone size={19} strokeWidth={1.6} />
							{company.phone.display}
						</a>

						<div className='footer__socials'>
							<a
								href={company.messengers.whatsapp}
								target='_blank'
								rel='noopener noreferrer'
								aria-label='Написать в WhatsApp'
								title='WhatsApp'
							>
								<MessageCircle size={19} />
							</a>

							<a
								href={company.messengers.telegram}
								target='_blank'
								rel='noopener noreferrer'
								aria-label='Написать в Telegram'
								title='Telegram'
							>
								<Send size={18} />
							</a>

							<a
								href={company.links.twoGis}
								target='_blank'
								rel='noopener noreferrer'
								aria-label='Открыть компанию в 2ГИС'
								title='2ГИС'
							>
								<MapPin size={19} />
							</a>
						</div>
					</div>
				</div>

				<div className='footer__bottom'>
					<span>© {new Date().getFullYear()} Luxury Design</span>

					<span>Монтаж натяжных потолков и освещения в Оренбурге</span>

					<a
						href={company.links.twoGis}
						target='_blank'
						rel='noopener noreferrer'
					>
						<MapPin size={13} />
						{company.region}
					</a>
				</div>
			</div>
		</footer>
	)
}
