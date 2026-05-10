import React from 'react'
import './trust.scss'
import TrustLogo from '../../../assests/logo/dummylogo.svg'

export default function Trust() {
  return (
    <div className='trust-section'>
      <div className='container'>
        <div className='trust-heading'>
          <h2 className='animate__animated animate__fadeInUp wow' data-wow-offset="50">Trusted by many <span>companies</span></h2>
        </div>

        <div className='animate__animated animate__slideInUp wow' data-wow-offset="100">
          <div className='trust-flex'>
            <img src={TrustLogo} alt='TrustLogo'></img>
            <img src={TrustLogo} alt='TrustLogo'></img>
            <img src={TrustLogo} alt='TrustLogo'></img>
            <img src={TrustLogo} alt='TrustLogo'></img>
            <img src={TrustLogo} alt='TrustLogo'></img>
            <img src={TrustLogo} alt='TrustLogo'></img>
          </div>
        </div>
      </div>
    </div>
  )
}
