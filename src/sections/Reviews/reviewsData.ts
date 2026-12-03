export interface Review {
	id: number
	name: string
	text: string

	rating?: number
	date?: string
	avatar?: string
	photos?: string[]
	url?: string
	isSummary?: boolean
}

export const reviewsSource = {
	url: 'https://2gis.ru/orenburg/firm/70000001061134130/tab/reviews',
	rating: '5,0',
	count: 75,
}

export const reviews: Review[] = [
	{
		id: 1,
		name: 'Наталия',
		text: 'Осталась довольна качеством выполненной работы.',
	},
	{
		id: 2,
		name: 'Миша К.',
		text: 'Мастера приехали вовремя, аккуратно установили потолок и освещение. Отмечает профессионализм, чистоту и качество монтажа.',
	},
	{
		id: 3,
		name: 'Анастасия Н.',
		text: 'Отмечает скорость и качество монтажа потолков, а также дополнительную установку подсветки на лестнице.',
	},
	{
		id: 4,
		name: 'Елизавета П.',
		text: 'Мастера помогли подобрать освещение, выполнили работу в согласованные сроки и оставили после себя чистоту.',
	},
]
