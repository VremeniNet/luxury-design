const basePath = `${import.meta.env.BASE_URL}images/portfolio`

export const portfolioPhotos = [
	{
		id: 1,
		image: `${basePath}/photo_2026-12-02_20-06-22.webp`,
		title: 'Световые линии на кухне',
		position: '50% 20%',
	},
	{
		id: 2,
		image: `${basePath}/photo_2026-12-02_20-06-26.webp`,
		title: 'Комбинированное освещение',
		position: '50% 30%',
	},
	{
		id: 3,
		image: `${basePath}/photo_2026-12-02_20-06-09.webp`,
		title: 'Трековая система и подсветка',
		position: '50% 20%',
	},
	{
		id: 4,
		image: `${basePath}/photo_2026-12-02_20-06-36.webp`,
		title: 'Световые линии в прихожей',
		position: '50% 15%',
	},
	{
		id: 5,
		image: `${basePath}/photo_2026-12-02_20-06-17.webp`,
		title: 'Трековое освещение гостиной',
		position: '50% 20%',
	},
	{
		id: 6,
		image: `${basePath}/photo_2026-12-02_20-06-30.webp`,
		title: 'Освещение кухни',
		position: '50% 20%',
	},
	{
		id: 7,
		image: `${basePath}/photo_2026-12-02_20-06-33.webp`,
		title: 'Линейное освещение прихожей',
		position: '50% 15%',
	},
]

export const formatPhotoNumber = (number: number) =>
	String(number).padStart(2, '0')
