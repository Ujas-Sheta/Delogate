import React from 'react'
import './herobanner.scss'
import HeroImage from '../../../assests/images/Herobanner.png'

export default function Herobanner() {
  return (
    <div className='herobanner-section'>
        <div className='container'>
            <div className='herobanner-grid'>
                <div className='herobanner-text'>
                    <h1 className='animate__animated animate__fadeInDown wow' data-wow-offset="200">Simplify Operations. Amplify <span>Success.</span></h1>
                    <p className='animate__animated animate__fadeInUp wow' data-wow-offset="50">Access 4,000+ timezone aligned software engineers with experience in 100+ technologies.</p>
                    <button className='animate__animated animate__fadeInUp wow' data-wow-offset="50">Schedule a Call</button>
                </div>

                <div className='herobanner-image'>
                    <img className='animate__animated animate__fadeIn wow' data-wow-offset="50"
                    src={HeroImage} alt='HeroImage'></img>
                </div>
            </div>
        </div>
    </div>
  )
}
