import { useLayoutEffect, useEffect, useRef, useState, useId } from 'react'

import { X, ArrowLeft, ArrowRight, Expand, LayoutGrid } from 'lucide-react'

import { portfolioPhotos, formatPhotoNumber } from './portfolioData'

export type PortfolioDialogRequest =
	| { mode: 'gallery' }
	| { mode: 'photo'; index: number }

interface PortfolioDialogProps {
	request: PortfolioDialogRequest
	onClose: () => void
}

export default function PortfolioDialog({
	request,
	onClose,
}: PortfolioDialogProps) {
	const dialogRef = useRef<HTMLDialogElement>(null)
	const closeRef = useRef<HTMLButtonElement>(null)
	const backRef = useRef<HTMLButtonElement>(null)
	const returnIndex = useRef<number | null>(null)

	const titleId = useId()

	const [mode, setMode] = useState<'gallery' | 'photo'>(request.mode)

	const [activeIndex, setActiveIndex] = useState(
		request.mode === 'photo' ? request.index : 0,
	)

	const [fromGallery, setFromGallery] = useState(request.mode === 'gallery')

	const photoCount = portfolioPhotos.length
	const activePhoto = portfolioPhotos[activeIndex]

	useLayoutEffect(() => {
		const dialog = dialogRef.current

		if (!dialog) return

		const previousOverflow = document.body.style.overflow

		if (!dialog.open) {
			dialog.showModal()
		}

		document.body.style.overflow = 'hidden'

		return () => {
			document.body.style.overflow = previousOverflow
		}
	}, [])

	useEffect(() => {
		if (mode === 'photo' && fromGallery) {
			backRef.current?.focus()
		} else if (mode === 'gallery' && returnIndex.current !== null) {
			dialogRef.current
				?.querySelector<HTMLButtonElement>(
					`[data-photo-index="${returnIndex.current}"]`,
				)
				?.focus()

			returnIndex.current = null
		} else {
			closeRef.current?.focus()
		}
	}, [mode, fromGallery])

	const close = () => {
		dialogRef.current?.close()
	}

	const openPhoto = (index: number) => {
		setActiveIndex(index)
		setFromGallery(true)
		setMode('photo')
	}

	const goToGallery = () => {
		returnIndex.current = activeIndex
		setMode('gallery')
	}

	const move = (direction: number) => {
		setActiveIndex(current => (current + direction + photoCount) % photoCount)
	}

	return (
		<dialog
			ref={dialogRef}
			className='portfolio-dialog'
			aria-labelledby={titleId}
			onClose={onClose}
			onClick={event => {
				if (event.target === event.currentTarget) {
					close()
				}
			}}
			onCancel={event => {
				if (mode === 'photo' && fromGallery) {
					event.preventDefault()
					goToGallery()
				}
			}}
			onKeyDown={event => {
				if (mode !== 'photo') return

				if (event.key === 'ArrowLeft') {
					event.preventDefault()
					move(-1)
				}

				if (event.key === 'ArrowRight') {
					event.preventDefault()
					move(1)
				}
			}}
		>
			<div className='portfolio-dialog__shell'>
				<header className='portfolio-dialog__header'>
					<div className='portfolio-dialog__heading'>
						<p className='portfolio-dialog__eyebrow'>
							Luxury Design / Портфолио
						</p>

						<h2 id={titleId}>
							{mode === 'gallery' ? 'Наши работы.' : activePhoto.title}
						</h2>

						{mode === 'gallery' && (
							<p className='portfolio-dialog__subtitle'>
								{photoCount} фотографий
							</p>
						)}
					</div>

					<button
						ref={closeRef}
						className='portfolio-dialog__close'
						type='button'
						aria-label='Закрыть галерею'
						onClick={close}
					>
						<X size={24} />
					</button>
				</header>

				<div className='portfolio-dialog__body'>
					{mode === 'gallery' ? (
						<>
							<div className='portfolio-dialog__mosaic'>
								{portfolioPhotos.map((photo, index) => (
									<button
										key={photo.id}
										type='button'
										className='portfolio-dialog__tile'
										data-photo-index={index}
										aria-label={`Увеличить: ${photo.title}`}
										onClick={() => openPhoto(index)}
									>
										<img
											src={photo.image}
											alt={photo.title}
											style={{
												objectPosition: photo.position,
											}}
											decoding='async'
										/>

										<span className='portfolio-dialog__tile-number'>
											{formatPhotoNumber(index + 1)}
										</span>

										<span className='portfolio-dialog__tile-expand'>
											<Expand size={18} />
										</span>
									</button>
								))}
							</div>

							<p className='portfolio-dialog__hint'>
								Нажмите на фотографию для увеличения
							</p>
						</>
					) : (
						<div className='portfolio-dialog__viewer'>
							<div className='portfolio-dialog__image-wrap'>
								<img
									key={activePhoto.id}
									className='portfolio-dialog__full-image'
									src={activePhoto.image}
									alt={activePhoto.title}
								/>
							</div>

							<div className='portfolio-dialog__toolbar'>
								<button
									ref={backRef}
									className='portfolio-dialog__back'
									type='button'
									onClick={goToGallery}
								>
									<LayoutGrid size={18} />
									Все работы
								</button>

								<span className='portfolio-dialog__count' aria-live='polite'>
									{formatPhotoNumber(activeIndex + 1)}
									{' / '}
									{formatPhotoNumber(photoCount)}
								</span>

								<div className='portfolio__arrows'>
									<button
										type='button'
										className='portfolio__arrow'
										aria-label='Предыдущая фотография'
										onClick={() => move(-1)}
									>
										<ArrowLeft size={20} />
									</button>

									<button
										type='button'
										className='portfolio__arrow'
										aria-label='Следующая фотография'
										onClick={() => move(1)}
									>
										<ArrowRight size={20} />
									</button>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</dialog>
	)
}
