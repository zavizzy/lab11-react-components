import React from 'react'
import './App.css'
import Header from './components/Header/Header'
import FeatureBlock from './components/FeatureBlock/FeatureBlock'
import ContactForm from './components/ContactForm/ContactForm'
import Footer from './components/Footer/Footer'
import f3 from './images/f3.png' // из App.js -> один уровень вниз
import f4 from './images/f4.png'
import f5 from './images/f5.png'

function App() {
	const features = [
		{
			image: f3,
			title: 'Первый блок',
			description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
		},
		{
			image: f4,
			title: 'Второй блок',
			description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.',
		},
		{
			image: f5,
			title: 'Третий блок',
			description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
		},
	]

	return (
		<div className='App'>
			<Header />
			<main>
				<div className='cont'>
					<div className='advans_blocks'>
						<h2>Что Вам необходимо?</h2>
						<div className='blocks'>
							{features.map((feature, index) => (
								<FeatureBlock
									key={index}
									image={feature.image}
									title={feature.title}
									description={feature.description}
								/>
							))}
						</div>
					</div>
				</div>
				<ContactForm />
			</main>
			<Footer />
		</div>
	)
}

export default App
