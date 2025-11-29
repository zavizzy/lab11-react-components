import React, { useState } from 'react'
import './ContactForm.css'

const ContactForm = () => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '',
		topic: '',
	})

	const handleChange = e => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		})
	}

	const handleSubmit = e => {
		e.preventDefault()
		console.log('Form submitted:', formData)
		// Здесь можно добавить логику отправки формы
	}

	return (
		<div className='back_color'>
			<div className='cont'>
				<div className='block_form'>
					<h2>Форма заказа обратного звонка</h2>
					<form onSubmit={handleSubmit}>
						<input
							type='text'
							name='name'
							placeholder='Имя'
							value={formData.name}
							onChange={handleChange}
							required
						/>
						<input
							type='email'
							name='email'
							placeholder='E-mail'
							value={formData.email}
							onChange={handleChange}
							required
						/>
						<input
							type='tel'
							name='phone'
							placeholder='Телефон'
							value={formData.phone}
							onChange={handleChange}
							required
						/>
						<input
							type='text'
							name='topic'
							placeholder='Какая тема Вас интересует?'
							value={formData.topic}
							onChange={handleChange}
							required
						/>
						<input className='btn' type='submit' value='Отправить вопрос!' />
					</form>
				</div>
			</div>
		</div>
	)
}

export default ContactForm
