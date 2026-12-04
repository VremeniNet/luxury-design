import pricingData from '../../content/pricing.json'

export type CeilingType = 'matte' | 'satin' | 'gloss'

export type LightingType = 'none' | 'spots' | 'lines' | 'perimeter'

export const ceilingTypes = [
	{ id: 'matte', title: 'Матовый' },
	{ id: 'satin', title: 'Сатиновый' },
	{ id: 'gloss', title: 'Глянцевый' },
] as const

export const pricing = {
	isDemoPricing: false,

	ceiling: {
		matte: pricingData.ceiling,
		satin: pricingData.ceiling,
		gloss: pricingData.ceiling,
	},

	profile: pricingData.profile,

	lighting: {
		spots: pricingData.spots,
		lines: pricingData.lines,
		perimeter: pricingData.perimeter,
	},
}

export interface CalculatorParams {
	width: number
	length: number
	ceiling: CeilingType
	lighting: LightingType
	spots: number
	lineLength: number
}

export function calculatePrice(params: CalculatorParams) {
	const area = params.width * params.length

	const perimeter = 2 * (params.width + params.length)

	const ceilingCost = area * pricing.ceiling[params.ceiling]
	const profileCost = perimeter * pricing.profile

	let lightingCost = 0

	switch (params.lighting) {
		case 'spots':
			lightingCost = params.spots * pricing.lighting.spots
			break

		case 'lines':
			lightingCost = params.lineLength * pricing.lighting.lines
			break

		case 'perimeter':
			lightingCost = perimeter * pricing.lighting.perimeter
			break
	}

	return {
		area,
		perimeter,
		ceilingCost,
		profileCost,
		lightingCost,

		total: Math.round(ceilingCost + profileCost + lightingCost),
	}
}

export const formatPrice = (value: number) =>
	new Intl.NumberFormat('ru-RU', {
		style: 'currency',
		currency: 'RUB',
		maximumFractionDigits: 0,
	}).format(value)

export const formatDimension = (value: number) =>
	new Intl.NumberFormat('ru-RU', {
		maximumFractionDigits: 2,
	}).format(value)
