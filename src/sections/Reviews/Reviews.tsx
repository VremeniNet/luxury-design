import { useState } from 'react'

import {
	ArrowLeft,
	ArrowRight,
	ArrowUpRight,
	MapPin,
	Plus,
	Star,
} from 'lucide-react'

import { reviews, reviewsSource } from './reviewsData'

import type { Review } from './reviewsData'

import ReviewDialog from './ReviewDialog'

import './Reviews.scss'

function formatDate(value: string) {
	return new Date(value).toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	})
}

function getInitials(name: string) {
	return name
		.split(' ')
		.slice(0, 2)
		.map(part => part.charAt(0))
		.join('')
		.toUpperCase()
}

function Stars({ rating = 5 }: { rating?: number }) {
	return (
		<div className='reviews__stars' aria-label={`Оценка ${rating} из 5`}>
			{Array.from({ length: 5 }, (_, index) => (
				<Star
					key={index}
					size={14}
					strokeWidth={1.5}
					fill={index < Math.round(rating) ? 'currentColor' : 'none'}
					aria-hidden='true'
				/>
			))}
		</div>
	)
}

interface SelectedReview {
	review: Review
	photoIndex: number
}

export default function Reviews() {
	const [activeIndex, setActiveIndex] = useState(0)

	const [selectedReview, setSelectedReview] = useState<SelectedReview | null>(
		null,
	)

	const count = reviews.length

	const move = (direction: number) => {
		if (!count) return

		setActiveIndex(previous => (previous + direction + count) % count)
	}

	const visibleReviews = Array.from(
		{ length: Math.min(2, count) },
		(_, index) => reviews[(activeIndex + index) % count],
	)

	const openReview = (review: Review, photoIndex = 0) => {
		setSelectedReview({ review, photoIndex })
	}

	return (
		<section className='reviews' id='reviews' aria-labelledby='reviews-title'>
			<div className='container'>
				<div className='reviews__inner'>
					<div className='reviews__intro'>
						<p className='reviews__eyebrow'>
							<span />
							Отзывы клиентов
						</p>

						<h2 id='reviews-title'>
							Нас рекомендуют
							<br /> в 2ГИС.
						</h2>

						<div className='reviews__rating'>
							<a
								className='reviews__brand'
								href={reviewsSource.url}
								target='_blank'
								rel='noopener noreferrer'
							>
								<span className='reviews__brand-icon'>
									<MapPin size={20} />
								</span>

								<strong>2ГИС</strong>
							</a>

							<div className='reviews__rating-info'>
								<div className='reviews__rating-top'>
									<strong>{reviewsSource.rating}</strong>

									<Stars
										rating={Number(reviewsSource.rating.replace(',', '.'))}
									/>
								</div>

								<span className='reviews__rating-count'>
									{reviewsSource.count} отзывов
								</span>
							</div>
						</div>

						<p className='reviews__note'>По данным последнего обновления.</p>

						{count > 1 && (
							<div className='reviews__navigation'>
								<span className='reviews__counter'>
									{String(activeIndex + 1).padStart(2, '0')}
									{' / '}
									{String(count).padStart(2, '0')}
								</span>

								<button
									type='button'
									className='reviews__arrow'
									onClick={() => move(-1)}
									aria-label='Предыдущий отзыв'
								>
									<ArrowLeft size={18} />
								</button>

								<button
									type='button'
									className='reviews__arrow reviews__arrow--next'
									onClick={() => move(1)}
									aria-label='Следующий отзыв'
								>
									<ArrowRight size={18} />
								</button>
							</div>
						)}
					</div>

					<div className='reviews__cards' aria-live='polite'>
						{visibleReviews.map(review => {
							const visiblePhotos = review.photos.slice(0, 3)

							return (
								<article className='reviews__card' key={review.id}>
									<div className='reviews__card-header'>
										<div className='reviews__avatar'>
											{review.avatar ? (
												<img src={review.avatar} alt='' loading='lazy' />
											) : (
												getInitials(review.name)
											)}
										</div>

										<div className='reviews__author'>
											<h3>{review.name}</h3>
											<Stars rating={review.rating} />
										</div>

										<time className='reviews__date' dateTime={review.date}>
											{formatDate(review.date)}
										</time>
									</div>

									<p className='reviews__text'>{review.text}</p>

									<button
										type='button'
										className='reviews__read-more'
										aria-haspopup='dialog'
										onClick={() => openReview(review)}
									>
										Читать полностью
										<ArrowUpRight size={13} />
									</button>

									{visiblePhotos.length > 0 && (
										<div className='reviews__photos'>
											{visiblePhotos.map((photo, index) => {
												const showMore = index === 2 && review.photos.length > 3

												return (
													<button
														type='button'
														key={photo}
														aria-haspopup='dialog'
														aria-label={
															showMore
																? 'Посмотреть остальные фотографии'
																: `Увеличить фотографию ${index + 1}`
														}
														onClick={() => openReview(review, index)}
													>
														<img
															src={photo}
															alt={`Фото работы ${index + 1}`}
															loading='lazy'
															decoding='async'
														/>

														{showMore && (
															<span className='reviews__photo-more'>
																+{review.photos.length - 2}
															</span>
														)}
													</button>
												)
											})}
										</div>
									)}
								</article>
							)
						})}
					</div>

					<a
						className='reviews__all'
						href={reviewsSource.url}
						target='_blank'
						rel='noopener noreferrer'
					>
						<span className='reviews__all-icon'>
							<Plus size={25} strokeWidth={1.3} />
						</span>

						<span className='reviews__all-text'>
							Смотреть все
							<br />
							отзывы в 2ГИС
							<ArrowUpRight size={15} />
						</span>
					</a>
				</div>
			</div>

			{selectedReview && (
				<ReviewDialog
					review={selectedReview.review}
					initialPhoto={selectedReview.photoIndex}
					onClose={() => setSelectedReview(null)}
				/>
			)}
		</section>
	)
}
