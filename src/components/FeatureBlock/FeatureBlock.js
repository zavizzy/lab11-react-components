import React from 'react'
import './FeatureBlock.css'

const FeatureBlock = ({ image, title, description }) => {
	return (
		<div className='block'>
			<img src={image} alt={title} />
			<h4>{title}</h4>
			<p>{description}</p>
		</div>
	)
}

export default FeatureBlock
