import Header from './components/Header/Header'

import Hero from './sections/Hero/Hero'
import Process from './sections/Process/Process'
import Advantages from './sections/Advantages/Advantages'
import Portfolio from './sections/Portfolio/Portfolio'

export default function App() {
	return (
		<>
			<Header />

			<main>
				<Hero />
				<Process />
				<Advantages />
				<Portfolio />
			</main>
		</>
	)
}
