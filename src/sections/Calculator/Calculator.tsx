import { useState } from 'react'

import {
	ArrowUpRight,
	CircleOff,
	Lightbulb,
	Minus,
	Plus,
	Slash,
	SquareDashed,
} from 'lucide-react'

import { company } from '../../config/company'

import {
	calculatePrice,
	ceilingTypes,
	formatDimension,
	formatPrice,
	pricing,
} from './calculatorData'

import type { CalculatorParams, LightingType } from './calculatorData'

import RoomPreview from './RoomPreview'

import './Calculator.scss'

const lightingOptions = [
	{
		id: 'none',
		title: 'Без света',
		icon: CircleOff,
	},
	{
		id: 'spots',
		title: 'Точечное',
		icon: Lightbulb,
	},
	{
		id: 'lines',
		title: 'Линии',
		icon: Slash,
	},
	{
		id: 'perimeter',
		title: 'Контурное',
		icon: SquareDashed,
	},
] as const

export default function Calculator() {
	const [params, setParams] = useState<CalculatorParams>({
		width: 4,
		length: 4.5,
		ceiling: 'matte',
		lighting: 'lines',
		spots: 6,
		lineLength: 4,
	})

	const update = <K extends keyof CalculatorParams>(
		key: K,
		value: CalculatorParams[K],
	) => {
		setParams(previous => ({
			...previous,
			[key]: value,
		}))
	}

	const calculation = calculatePrice(params)

	const changeQuantity = (direction: number) => {
		setParams(previous => {
			if (previous.lighting === 'spots') {
				return {
					...previous,
					spots: Math.max(1, Math.min(24, previous.spots + direction)),
				}
			}

			return {
				...previous,
				lineLength: Math.max(1, Math.min(30, previous.lineLength + direction)),
			}
		})
	}

	const ceilingTitle = ceilingTypes.find(
		item => item.id === params.ceiling,
	)?.title

	const lightingTitle = lightingOptions.find(
		item => item.id === params.lighting,
	)?.title

	const message = [
		'Здравствуйте! Хочу рассчитать стоимость натяжного потолка.',
		'',
		`Размеры помещения: ${formatDimension(params.width)} × ${formatDimension(params.length)} м`,
		`Площадь: ${formatDimension(calculation.area)} м²`,
		`Периметр: ${formatDimension(calculation.perimeter)} м`,
		`Тип потолка: ${ceilingTitle}`,
		`Освещение: ${lightingTitle}`,

		params.lighting === 'spots'
			? `Количество светильников: ${params.spots} шт.`
			: '',

		params.lighting === 'lines'
			? `Длина световых линий: ${params.lineLength} м`
			: '',

		params.lighting === 'perimeter'
			? `Длина контурной подсветки: ${formatDimension(calculation.perimeter)} м`
			: '',

		'',
		`Предварительный расчёт на сайте: от ${formatPrice(calculation.total)}`,
		'',
		'Подскажите, пожалуйста, окончательную стоимость и когда можно записаться на замер?',
	]
		.filter(line => line !== null)
		.join('\n')

	const telegramUrl = new URL(company.messengers.telegram)
	telegramUrl.searchParams.set('text', message)

	const hasQuantity = params.lighting === 'spots' || params.lighting === 'lines'

	const isSpots = params.lighting === 'spots'

	const quantity = isSpots ? params.spots : params.lineLength

	return (
		<section
			className='calculator'
			id='calculator'
			aria-labelledby='calculator-title'
		>
			<div className='container'>
				<div className='calculator__header'>
					<div>
						<p className='calculator__eyebrow'>
							<span />
							Калькулятор
						</p>

						<h2 id='calculator-title'>
							Ваш потолок.
							<br />
							Ваша атмосфера.
						</h2>
					</div>

					<p className='calculator__intro'>
						Укажите размеры помещения, тип натяжного потолка и освещение, чтобы
						узнать предварительную стоимость. Замер в черте Оренбурга —
						бесплатно.
					</p>
				</div>

				<div className='calculator__layout'>
					<RoomPreview {...params} />

					<div className='calculator__settings'>
						<div className='calculator__field'>
							<label
								className='calculator__field-header'
								htmlFor='calculator-width'
							>
								Ширина помещения
								<strong>{formatDimension(params.width)} м</strong>
							</label>

							<input
								id='calculator-width'
								className='calculator__range'
								type='range'
								min='2'
								max='10'
								step='0.1'
								value={params.width}
								onChange={event => update('width', Number(event.target.value))}
							/>

							<div className='calculator__range-labels'>
								<span>2 м</span>
								<span>10 м</span>
							</div>
						</div>

						<div className='calculator__field'>
							<label
								className='calculator__field-header'
								htmlFor='calculator-length'
							>
								Длина помещения
								<strong>{formatDimension(params.length)} м</strong>
							</label>

							<input
								id='calculator-length'
								className='calculator__range'
								type='range'
								min='2'
								max='10'
								step='0.1'
								value={params.length}
								onChange={event => update('length', Number(event.target.value))}
							/>

							<div className='calculator__range-labels'>
								<span>2 м</span>
								<span>10 м</span>
							</div>
						</div>

						<div className='calculator__field'>
							<p className='calculator__label' id='ceiling-type-label'>
								Тип потолка
							</p>

							<div
								className='calculator__types'
								role='group'
								aria-labelledby='ceiling-type-label'
							>
								{ceilingTypes.map(type => (
									<button
										type='button'
										key={type.id}
										aria-pressed={params.ceiling === type.id}
										className={`calculator__type ${
											params.ceiling === type.id ? 'is-active' : ''
										}`}
										onClick={() => update('ceiling', type.id)}
									>
										{type.title}
									</button>
								))}
							</div>
						</div>

						<div className='calculator__field'>
							<p className='calculator__label' id='lighting-type-label'>
								Освещение
							</p>

							<div
								className='calculator__lighting'
								role='group'
								aria-labelledby='lighting-type-label'
							>
								{lightingOptions.map(option => {
									const Icon = option.icon

									return (
										<button
											type='button'
											key={option.id}
											aria-pressed={params.lighting === option.id}
											className={`calculator__light ${
												params.lighting === option.id ? 'is-active' : ''
											}`}
											onClick={() =>
												update('lighting', option.id as LightingType)
											}
										>
											<Icon size={23} strokeWidth={1.4} aria-hidden='true' />
											<span>{option.title}</span>
										</button>
									)
								})}
							</div>
						</div>

						{hasQuantity && (
							<div className='calculator__quantity'>
								<span>
									{isSpots ? 'Количество светильников' : 'Длина световых линий'}
								</span>

								<div className='calculator__stepper'>
									<button
										type='button'
										aria-label='Уменьшить значение'
										disabled={quantity <= 1}
										onClick={() => changeQuantity(-1)}
									>
										<Minus size={16} />
									</button>

									<strong>
										{quantity} {isSpots ? 'шт.' : 'м'}
									</strong>

									<button
										type='button'
										aria-label='Увеличить значение'
										disabled={quantity >= (isSpots ? 24 : 30)}
										onClick={() => changeQuantity(1)}
									>
										<Plus size={16} />
									</button>
								</div>
							</div>
						)}
					</div>

					<div className='calculator__result'>
						<p className='calculator__result-label'>
							Предварительная стоимость
						</p>

						<div
							className='calculator__price'
							aria-live='polite'
							aria-atomic='true'
						>
							<span>от</span>
							<strong>{formatPrice(calculation.total)}</strong>
						</div>

						{pricing.isDemoPricing && (
							<p className='calculator__demo'>Демонстрационный расчёт</p>
						)}

						<div className='calculator__breakdown'>
							<div>
								<span>Площадь</span>
								<strong>{formatDimension(calculation.area)} м²</strong>
							</div>

							<div>
								<span>Периметр</span>
								<strong>{formatDimension(calculation.perimeter)} м</strong>
							</div>

							<div className='calculator__separator' />

							<div>
								<span>Полотно и монтаж</span>
								<strong>{formatPrice(calculation.ceilingCost)}</strong>
							</div>

							<div>
								<span>Профиль</span>
								<strong>{formatPrice(calculation.profileCost)}</strong>
							</div>

							<div>
								<span>Освещение</span>
								<strong>{formatPrice(calculation.lightingCost)}</strong>
							</div>
						</div>

						<a
							className='calculator__button'
							href={telegramUrl.toString()}
							target='_blank'
							rel='noopener noreferrer'
						>
							Получить точный расчёт
							<ArrowUpRight size={18} aria-hidden='true' />
						</a>

						<p className='calculator__disclaimer'>
							Итоговая стоимость определяется после замера. В черте Оренбурга
							замер бесплатный.
						</p>
					</div>
				</div>
			</div>
		</section>
	)
}
