import React from 'react'
import './expertise.scss'
import Icon1 from '../../../assests/icons/expertise-1.svg'
import Icon2 from '../../../assests/icons/expertise-2.svg'
import Icon3 from '../../../assests/icons/expertise-3.svg'
import Icon4 from '../../../assests/icons/expertise-4.svg'
import Icon5 from '../../../assests/icons/expertise-5.svg'
import Icon6 from '../../../assests/icons/expertise-6.svg'

export default function Expertise() {
    return (
        <div className='expertise-section'>
            <div className='container'>
                <div className='expertise-heading'>
                    <h2 className='animate__animated animate__fadeInUp wow' data-wow-offset="50">From Concept to Completion: Our Full-Stack Expertise<span>.</span></h2>
                </div>

                <div className='expertise-grid'>
                    <div className='expertise-item'>
                        <div className='expertise-image'>
                            <img src={Icon1} alt='Icon1'></img>
                        </div>
                        <div className='expertise-text'>
                            <h3>Custom Software Development</h3>
                            <p>Create <u>custom software</u> tailored for your unique needs, including front-end, and core <u>back-end</u> technology.</p>
                        </div>
                    </div>

                    <div className='expertise-item'>
                        <div className='expertise-image'>
                            <img src={Icon2} alt='Icon2'></img>
                        </div>
                        <div className='expertise-text'>
                            <h3>QA and <br></br> Testing</h3>
                            <p>Make your technology bulletproof, with  manual and automated testing</p>
                        </div>
                    </div>

                    <div className='expertise-item'>
                        <div className='expertise-image'>
                            <img src={Icon3} alt='Icon3'></img>
                        </div>
                        <div className='expertise-text'>
                            <h3>AI and <br></br> Data Science</h3>
                            <p>Use leading <u>AI, machine learning,</u> and data engineering technologies to unlock business value.</p>
                        </div>
                    </div>

                    <div className='expertise-item'>
                        <div className='expertise-image'>
                            <img src={Icon4} alt='Icon4'></img>
                        </div>
                        <div className='expertise-text'>
                            <h3>Mobile App <br></br>Development</h3>
                            <p>Build performant, scalable, and secure mobile applications for iOS and Android devices.</p>
                        </div>
                    </div>

                    <div className='expertise-item'>
                        <div className='expertise-image'>
                            <img src={Icon5} alt='Icon5'></img>
                        </div>
                        <div className='expertise-text'>
                            <h3>UX/UI Design</h3>
                            <p>Create beautiful, pixel-perfect, and easy-to-use <u>designs</u> that delight your end users.</p>
                        </div>
                    </div>

                    <div className='expertise-item'>
                        <div className='expertise-image'>
                            <img src={Icon6} alt='Icon6'></img>
                        </div>
                        <div className='expertise-text'>
                            <h3>Platform and <br></br>Infrastructure</h3>
                            <p>Ensure applications are secure, fault tolerant and highly available with our <u>DevOps</u> and <u>Security</u> engineers.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
