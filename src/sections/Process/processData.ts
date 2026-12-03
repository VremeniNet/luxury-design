export const processStages = [
	{
		title: 'Всё начинается с деталей.',
		shortTitle: 'Привозим материалы',
		description:
			'Подготавливаем полотно, комплектующие и оборудование под ваш проект.',
		image: `${import.meta.env.BASE_URL}images/process/delivery.webp`,
		alt: 'Иллюстрация: автомобиль с материалами на городской улице',
		background: '#f1e9dd',
		accent: '#866638',
		note: 'Доставка материалов',
	},
	{
		title: 'Точность в каждом миллиметре.',
		shortTitle: 'Учитываем особенности помещения',
		description:
			'Согласовываем детали проекта, геометрию потолка и расположение освещения.',
		image: `${import.meta.env.BASE_URL}images/process/arrival.webp`,
		alt: 'Иллюстрация: монтажник с инструментами у входа в здание',
		background: '#e5ddd1',
		accent: '#866638',
		note: 'Подготовка к монтажу',
	},
	{
		title: 'Красота начинается с конструкции.',
		shortTitle: 'Монтируем конструкцию',
		description: 'Устанавливаем профиль и подготавливаем систему освещения.',
		image: `${import.meta.env.BASE_URL}images/process/structure.webp`,
		alt: 'Условная иллюстрация слоёв потолочной конструкции',
		background: '#e7e0d5',
		accent: '#866638',
		note: 'Конструкция и свет',
	},
	{
		title: 'Безупречная поверхность.',
		shortTitle: 'Натягиваем полотно',
		description:
			'Аккуратно устанавливаем потолок и завершаем монтаж освещения.',
		image: `${import.meta.env.BASE_URL}images/process/installation.webp`,
		alt: 'Иллюстрация: два монтажника устанавливают полотно потолка',
		background: '#dbd0c0',
		accent: '#866638',
		note: 'Монтаж полотна',
	},
	{
		title: 'Пространство преображается.',
		shortTitle: 'Готовый результат',
		description:
			'Ровная поверхность, продуманное освещение и новый облик вашего интерьера.',
		image: `${import.meta.env.BASE_URL}images/process/result.webp`,
		alt: 'Реальная работа Luxury Design: потолок кухни со световой линией',
		background: '#24221f',
		accent: '#d3b478',
		note: 'Пример выполненной работы',
	},
] as const
