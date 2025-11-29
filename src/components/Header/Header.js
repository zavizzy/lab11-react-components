import React from 'react'
import './Header.css'
import logo from '../images/logo.png'
import headerImg from '../images/header-img.png'

const Header = () => {
	return (
		<header>
			<div className='cont'>
				<img src={logo} alt='Logo' className='logo' />
				<div className='title_slider'>
					<div className='column'>
						<div className='text__block'>
							<h1>
								С помощью нас
								<br />
								вы можете создать то, о чем
								<br />
								<span className='big'>желаете!</span>
							</h1>
							<p>
								Наши возможности + опыт позволяют Вам достичь огромного успеха.
								Мы верим в Вас! И знаем это на все 100%. Вас не остановить!
							</p>
							<button className='btn'>Узнать больше...</button>
						</div>
					</div>
					<div className='column'>
						<img src={headerImg} alt='Header' className='header_img' />
					</div>
				</div>
			</div>
		</header>
	)
}

export default Header
