import portfolioData from '../../content/portfolio.json'

export interface PortfolioPhoto {
	id: number
	image: string
	title: string
	position: string
}

export const portfolioPhotos: PortfolioPhoto[] = portfolioData.photos.map(
	(photo, index) => ({
		id: index + 1,

		image: `${import.meta.env.BASE_URL}${photo.image.replace(/^\/+/, '')}`,

		title: photo.title,
		position: photo.position || '50% 20%',
	}),
)

export const formatPhotoNumber = (number: number) =>
	String(number).padStart(2, '0')
