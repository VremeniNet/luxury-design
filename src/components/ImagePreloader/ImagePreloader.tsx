import { useEffect } from 'react'

import { portfolioPhotos } from '../../sections/Portfolio/portfolioData'
import { reviews } from '../../sections/Reviews/reviewsData'

const images = [
	...new Set([
		...portfolioPhotos.map(photo => photo.image),
		...reviews.flatMap(review => review.photos),
	]),
]

export default function ImagePreloader() {
	useEffect(() => {
		let cancelled = false
		let currentIndex = 0

		const loadNext = () => {
			if (cancelled || currentIndex >= images.length) {
				return
			}

			const src = images[currentIndex++]
			const image = new Image()

			image.decoding = 'async'
			image.fetchPriority = 'low'

			image.onload = loadNext
			image.onerror = loadNext

			image.src = src
		}

		const startPreloading = () => {
			if (cancelled) return

			// Загружаем до трёх фотографий одновременно.
			for (let i = 0; i < 3; i++) {
				loadNext()
			}
		}

		let timeout: number | undefined

		if (document.readyState === 'complete') {
			timeout = window.setTimeout(startPreloading, 0)
		} else {
			window.addEventListener('load', startPreloading, {
				once: true,
			})
		}

		return () => {
			cancelled = true

			window.clearTimeout(timeout)

			window.removeEventListener('load', startPreloading)
		}
	}, [])

	return null
}
