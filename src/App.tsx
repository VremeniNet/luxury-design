import Header from './components/Header/Header'

import Hero from './sections/Hero/Hero'
import Process from './sections/Process/Process'
import Advantages from './sections/Advantages/Advantages'

export default function App() {
	return (
		<>
			<Header />

			<main>
				<Hero />
				<Process />
				<Advantages />
			</main>
		</>
	)
}
