import { useEffect, useId, useRef, useState } from 'react'

import { ArrowLeft, ArrowRight, ArrowUpRight, Star, X } from 'lucide-react'

import { reviewsSource } from './reviewsData'
import type { Review } from './reviewsData'

interface ReviewDialogProps {
	review: Review
	initialPhoto: number
	onClose: () => void
}

export default function ReviewDialog({
	review,
	initialPhoto,
	onClose,
}: ReviewDialogProps) {
	const dialogRef = useRef<HTMLDialogElement>(null)
	const titleId = useId()

	const [photoIndex, setPhotoIndex] = useState(initialPhoto)

	const photoCount = review.photos.length

	useEffect(() => {
		const dialog = dialogRef.current

		if (!dialog) return

		const previousOverflow = document.body.style.overflow

		const previousFocus = document.activeElement as HTMLElement | null

		if (!dialog.open) {
			dialog.showModal()
		}

		document.body.style.overflow = 'hidden'

		return () => {
			document.body.style.overflow = previousOverflow
			previousFocus?.focus()
		}
	}, [])

	const movePhoto = (direction: number) => {
		if (!photoCount) return

		setPhotoIndex(previous => (previous + direction + photoCount) % photoCount)
	}

	return (
		<dialog
			ref={dialogRef}
			className='review-dialog'
			aria-labelledby={titleId}
			onCancel={event => {
				event.preventDefault()
				onClose()
			}}
			onClick={event => {
				if (event.target === event.currentTarget) {
					onClose()
				}
			}}
			onKeyDown={event => {
				if (event.key === 'ArrowLeft') {
					event.preventDefault()
					movePhoto(-1)
				}

				if (event.key === 'ArrowRight') {
					event.preventDefault()
					movePhoto(1)
				}
			}}
		>
			<div className='review-dialog__shell'>
				<header className='review-dialog__header'>
					<div>
						<p className='review-dialog__eyebrow'>Luxury Design / Отзывы</p>

						<h2 id={titleId}>{review.name}</h2>

						<div className='review-dialog__meta'>
							<div
								className='reviews__stars'
								aria-label={`Оценка ${review.rating} из 5`}
							>
								{Array.from({ length: 5 }, (_, index) => (
									<Star
										key={index}
										size={16}
										fill={index < review.rating ? 'currentColor' : 'none'}
										aria-hidden='true'
									/>
								))}
							</div>

							<time dateTime={review.date}>
								{new Date(review.date).toLocaleDateString('ru-RU', {
									day: 'numeric',
									month: 'long',
									year: 'numeric',
									timeZone: 'UTC',
								})}
								{review.edited && ', изменён'}
							</time>
						</div>
					</div>

					<button
						type='button'
						className='review-dialog__close'
						aria-label='Закрыть отзыв'
						onClick={onClose}
					>
						<X size={23} />
					</button>
				</header>

				<div className='review-dialog__body'>
					<div className='review-dialog__gallery'>
						{photoCount > 0 && (
							<>
								<div className='review-dialog__image'>
									<img
										key={photoIndex}
										src={review.photos[photoIndex]}
										alt={`Фото работы ${photoIndex + 1}`}
									/>
								</div>

								<div className='review-dialog__controls'>
									<button
										type='button'
										onClick={() => movePhoto(-1)}
										aria-label='Предыдущая фотография'
										disabled={photoCount <= 1}
									>
										<ArrowLeft size={20} />
									</button>

									<span aria-live='polite'>
										{photoIndex + 1} / {photoCount}
									</span>

									<button
										type='button'
										onClick={() => movePhoto(1)}
										aria-label='Следующая фотография'
										disabled={photoCount <= 1}
									>
										<ArrowRight size={20} />
									</button>
								</div>

								<div className='review-dialog__thumbnails'>
									{review.photos.map((photo, index) => (
										<button
											type='button'
											key={photo}
											className={photoIndex === index ? 'is-active' : ''}
											aria-label={`Фотография ${index + 1}`}
											aria-pressed={photoIndex === index}
											onClick={() => setPhotoIndex(index)}
										>
											<img src={photo} alt='' />
										</button>
									))}
								</div>
							</>
						)}
					</div>

					<div className='review-dialog__content'>
						<span className='review-dialog__source'>Отзыв из 2ГИС</span>

						<p className='review-dialog__text'>{review.text}</p>

						<a
							className='review-dialog__link'
							href={reviewsSource.url}
							target='_blank'
							rel='noopener noreferrer'
						>
							Все отзывы в 2ГИС
							<ArrowUpRight size={16} />
						</a>
					</div>
				</div>
			</div>
		</dialog>
	)
}
