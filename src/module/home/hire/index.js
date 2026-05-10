import React from 'react'
import './hire.scss'
import Icon1 from '../../../assests/icons/hire-1.svg'
import Icon2 from '../../../assests/icons/hire-2.svg'
import Icon3 from '../../../assests/icons/hire-3.svg'
import Icon4 from '../../../assests/icons/hire-4.svg'
import ArrowImage from '../../../assests/icons/download.png'

export default function Hire() {
    return (
        <div className='hire-section'>
            <div className='container'>
                <div className='hire-heading'>
                    <h2 className='animate__animated animate__fadeInUp wow' data-wow-offset="50">How We Hire</h2>
                </div>

                <div className='hire-grid'>

                    <div className='animate__animated animate__fadeInUp wow' data-wow-offset="200" >
                        <div className='hire-item'>
                            <div className='hire-line'>
                                <img src={ArrowImage} alt='ArrowImage'></img>
                            </div>
                            <div className='hire-image'>
                                <img src={Icon1} alt='Icon1'></img>
                            </div>
                            <div className='hire-text'>
                                <h3>Call</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque fringilla
                                    vestibulum arcu, ac facilisis sem sagittis et. Cras vitae gravida leo, vitae
                                    aliquam nunc.
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className='animate__animated animate__fadeInUp wow' data-wow-offset="200" >
                        <div className='hire-item'>
                            <div className='hire-line-tablet'>
                                <img src={ArrowImage} alt='ArrowImage'></img>
                            </div>
                            <div className='hire-image'>
                                <img src={Icon2} alt='Icon2'></img>
                            </div>
                            <div className='hire-text'>
                                <h3>Psychological test</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque fringilla
                                    vestibulum arcu, ac facilisis sem sagittis et. Cras vitae gravida leo, vitae
                                    aliquam nunc.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className='animate__animated animate__fadeInUp wow' data-wow-offset="200" >
                        <div className='hire-item'>
                            <div className='hire-line'>
                                <img src={ArrowImage} alt='ArrowImage'></img>
                            </div>
                            <div className='hire-image'>
                                <img src={Icon3} alt='Icon3'></img>
                            </div>
                            <div className='hire-text'>
                                <h3>Leetcode test</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque fringilla
                                    vestibulum arcu, ac facilisis sem sagittis et. Cras vitae gravida leo, vitae
                                    aliquam nunc.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className='animate__animated animate__fadeInUp wow' data-wow-offset="200" >
                        <div className='hire-item'>
                            <div className='hire-image'>
                                <img src={Icon4} alt='Icon4'></img>
                            </div>
                            <div className='hire-text'>
                                <h3>Welcome to the team</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque fringilla
                                    vestibulum arcu, ac facilisis sem sagittis et. Cras vitae gravida leo, vitae
                                    aliquam nunc.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
