import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand } from 'lucide-react'

import { portfolioPhotos, formatPhotoNumber } from './portfolioData'

import PortfolioDialog from './PortfolioDialog'
import type { PortfolioDialogRequest } from './PortfolioDialog'

import './Portfolio.scss'

const photoCount = portfolioPhotos.length

export default function Portfolio() {
	const [activeIndex, setActiveIndex] = useState(0)

	const [dialog, setDialog] = useState<PortfolioDialogRequest | null>(null)

	const previousIndex = (activeIndex - 1 + photoCount) % photoCount

	const nextIndex = (activeIndex + 1) % photoCount

	const activePhoto = portfolioPhotos[activeIndex]
	const previousPhoto = portfolioPhotos[previousIndex]
	const nextPhoto = portfolioPhotos[nextIndex]

	const move = (direction: number) => {
		setActiveIndex(current => (current + direction + photoCount) % photoCount)
	}

	return (
		<section
			className='portfolio'
			id='portfolio'
			aria-labelledby='portfolio-title'
		>
			<div className='container'>
				<div className='portfolio__top'>
					<p className='portfolio__eyebrow'>
						<span />
						Портфолио
					</p>

					<button
						className='portfolio__all'
						type='button'
						aria-haspopup='dialog'
						onClick={() => setDialog({ mode: 'gallery' })}
					>
						Смотреть все работы
						<ArrowUpRight size={18} />
					</button>
				</div>

				<div className='portfolio__inner'>
					<div className='portfolio__intro'>
						<h2 className='portfolio__title' id='portfolio-title'>
							Примеры наших работ.
						</h2>

						<p className='portfolio__description'>
							Реальные проекты натяжных потолков в квартирах, домах и
							коммерческих помещениях Оренбурга и области. Внимание к каждой
							детали.
						</p>
					</div>

					<div className='portfolio__gallery'>
						<div className='portfolio__slides'>
							<button
								className='portfolio__slide portfolio__slide--side'
								type='button'
								aria-label='Предыдущая фотография'
								onClick={() => move(-1)}
							>
								<img
									key={previousPhoto.id}
									src={previousPhoto.image}
									alt={previousPhoto.title}
									style={{
										objectPosition: previousPhoto.position,
									}}
									loading='lazy'
									decoding='async'
								/>
							</button>

							<button
								className='portfolio__slide portfolio__slide--active'
								type='button'
								aria-label={`Увеличить: ${activePhoto.title}`}
								aria-haspopup='dialog'
								onClick={() =>
									setDialog({
										mode: 'photo',
										index: activeIndex,
									})
								}
							>
								<img
									key={activePhoto.id}
									src={activePhoto.image}
									alt={activePhoto.title}
									style={{
										objectPosition: activePhoto.position,
									}}
									loading='lazy'
									decoding='async'
								/>

								<div className='portfolio__shade' />

								<span className='portfolio__expand'>
									<Expand size={18} />
								</span>

								<div className='portfolio__caption'>
									<span>Luxury Design</span>
									<h3>{activePhoto.title}</h3>
								</div>
							</button>

							<button
								className='portfolio__slide portfolio__slide--side'
								type='button'
								aria-label='Следующая фотография'
								onClick={() => move(1)}
							>
								<img
									key={nextPhoto.id}
									src={nextPhoto.image}
									alt={nextPhoto.title}
									style={{
										objectPosition: nextPhoto.position,
									}}
									loading='lazy'
									decoding='async'
								/>
							</button>
						</div>

						<div className='portfolio__controls'>
							<div className='portfolio__counter' aria-live='polite'>
								<strong>{formatPhotoNumber(activeIndex + 1)}</strong>
								<span>/</span>
								<span>{formatPhotoNumber(photoCount)}</span>
							</div>

							<div className='portfolio__progress' aria-hidden='true'>
								<span
									style={{
										width: `${((activeIndex + 1) / photoCount) * 100}%`,
									}}
								/>
							</div>

							<div className='portfolio__arrows'>
								<button
									className='portfolio__arrow'
									type='button'
									aria-label='Предыдущая фотография'
									onClick={() => move(-1)}
								>
									<ArrowLeft size={20} />
								</button>

								<button
									className='portfolio__arrow portfolio__arrow--next'
									type='button'
									aria-label='Следующая фотография'
									onClick={() => move(1)}
								>
									<ArrowRight size={20} />
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>

			{dialog && (
				<PortfolioDialog request={dialog} onClose={() => setDialog(null)} />
			)}
		</section>
	)
}
