import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { company } from '../../config/company'
import './Header.scss'

const navigation = [
	{ title: 'Преимущества', href: '#advantages' },
	{ title: 'Работы', href: '#portfolio' },
	{ title: 'Калькулятор', href: '#calculator' },
	{ title: 'Отзывы', href: '#reviews' },
	{ title: 'Контакты', href: '#contacts' },
]

export default function Header() {
	const [menuOpen, setMenuOpen] = useState(false)

	return (
		<header className='header'>
			<div className='header__inner container'>
				<a
					className='header__logo'
					href='#home'
					aria-label='Luxury Design — главная'
					onClick={() => setMenuOpen(false)}
				>
					<img
						src={`${import.meta.env.BASE_URL}images/brand/logo.webp`}
						alt='Luxury Design'
						width={660}
						height={220}
						decoding='async'
					/>
				</a>

				<nav
					id='main-navigation'
					aria-label='Основная навигация'
					className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}
				>
					{navigation.map(item => (
						<a
							key={item.href}
							href={item.href}
							onClick={() => setMenuOpen(false)}
						>
							{item.title}
						</a>
					))}
				</nav>

				<div className='header__actions'>
					<a className='header__phone' href={company.phone.link}>
						{company.phone.display}
					</a>

					<a
						className='header__button'
						href={company.messengers.telegram}
						target='_blank'
						rel='noopener noreferrer'
					>
						Оставить заявку
						<ArrowUpRight size={17} />
					</a>
				</div>

				<button
					className='header__menu-button'
					type='button'
					aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
					aria-expanded={menuOpen}
					aria-controls='main-navigation'
					onClick={() => setMenuOpen(!menuOpen)}
				>
					{menuOpen ? <X size={26} /> : <Menu size={26} />}
				</button>
			</div>
		</header>
	)
}
