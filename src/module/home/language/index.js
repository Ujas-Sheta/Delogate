import React from 'react'
import './language.scss'
import language1 from '../../../assests/images/language-1.png'
import language2 from '../../../assests/images/language-2.png'
import language3 from '../../../assests/images/language-3.png'
import RightCircle from '../../../assests/icons/right-circle.svg'

export default function Language() {
    return (
        <div className='language-section'>
            <div className='container'>

                <div className='language-flex'>
                    <div className='language-item'>
                        <h2 className='animate__animated animate__fadeInUp wow' data-wow-offset="100">Yes. We cover your tech stack<span>.</span></h2>
                    </div>
                    <div className='language-item'>
                        <p className='animate__animated animate__fadeInUp wow' data-wow-offset="100">Our 4,000+ team has expertise in almost every programming language.</p>
                    </div>
                </div>

                <div className='language-grid'>

                    <div className='animate__animated animate__fadeIn wow' data-wow-offset="200">
                        <div className='language-item'>
                            <div className='language-image'>
                                <img src={language1} alt='language1'></img>
                            </div>
                            <div className='language-text'>
                                <h3>Node.js</h3>
                                <img src={RightCircle} alt='RightCircle'></img>
                            </div>
                        </div>
                    </div>

                    <div className='animate__animated animate__fadeIn wow' data-wow-offset="200">
                        <div className='language-item'>
                            <div className='language-image'>
                                <img src={language2} alt='language2'></img>
                            </div>
                            <div className='language-text'>
                                <h3>Python</h3>
                                <img src={RightCircle} alt='RightCircle'></img>
                            </div>
                        </div>
                    </div>

                    <div className='animate__animated animate__fadeIn wow' data-wow-offset="200">
                        <div className='language-item'>
                            <div className='language-image'>
                                <img src={language3} alt='language3'></img>
                            </div>
                            <div className='language-text'>
                                <h3>Node.js</h3>
                                <img src={RightCircle} alt='RightCircle'></img>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
