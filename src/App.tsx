import Header from './components/Header/Header'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import ImagePreloader from './components/ImagePreloader/ImagePreloader'

import Hero from './sections/Hero/Hero'
import Process from './sections/Process/Process'
import Advantages from './sections/Advantages/Advantages'
import Portfolio from './sections/Portfolio/Portfolio'
import Calculator from './sections/Calculator/Calculator'
import SiteEnd from './sections/SiteEnd/SiteEnd'

export default function App() {
	return (
		<>
			<Header />

			<main>
				<Hero />
				<Process />
				<Advantages />
				<Portfolio />
				<Calculator />
			</main>

			<SiteEnd />

			<ScrollToTop />
			<ImagePreloader />
		</>
	)
}
