import { useSyncExternalStore } from 'react'
import { ArrowUp } from 'lucide-react'

import './ScrollToTop.scss'

const SHOW_AFTER = 500

function subscribe(callback: () => void) {
	window.addEventListener('scroll', callback, {
		passive: true,
	})

	return () => {
		window.removeEventListener('scroll', callback)
	}
}

function getSnapshot() {
	return window.scrollY > SHOW_AFTER
}

export default function ScrollToTop() {
	const visible = useSyncExternalStore(subscribe, getSnapshot)

	const scrollToTop = () => {
		const reducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)',
		).matches

		const isFarFromTop = window.scrollY > window.innerHeight * 2.5

		if (window.location.hash) {
			window.history.replaceState(
				window.history.state,
				'',
				window.location.pathname + window.location.search,
			)
		}

		window.scrollTo({
			top: 0,
			behavior: reducedMotion || isFarFromTop ? 'instant' : 'smooth',
		})

		document
			.querySelector<HTMLElement>('#home h1')
			?.focus({ preventScroll: true })
	}

	return (
		<button
			type='button'
			className={`scroll-to-top ${visible ? 'is-visible' : ''}`}
			aria-label='Вернуться в начало страницы'
			title='Наверх'
			tabIndex={visible ? 0 : -1}
			onClick={scrollToTop}
		>
			<ArrowUp size={22} strokeWidth={1.7} aria-hidden='true' />
		</button>
	)
}
