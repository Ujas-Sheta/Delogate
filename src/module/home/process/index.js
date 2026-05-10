import React from 'react'
import './process.scss'

export default function Process() {
    return (
        <div className='process-section'>
            <div className='container'>
                <div className='process-heading'>
                    <h2 className='animate__animated animate__fadeInUp wow' data-wow-offset="50">Our process. Simple, seamless, streamlined<span>.</span></h2>
                </div>

                <div className='process-center'>
                    <div className='process-main-grid'>
                        <div className='process-main-item'>
                            <span>Step 01</span>
                        </div>
                        <div className='process-main-item'>
                            <span>Step 02</span>
                        </div>
                        <div className='process-main-item'>
                            <span>Step 03</span>
                        </div>
                    </div>

                    <div className='process-line'>
                        <div className='dot-one'></div>
                        <div className='dot-two'></div>
                        <div className='dot-three'></div>
                    </div>

                    <div className='process-grid'>
                        <div className='animate__animated animate__flipInX wow' data-wow-offset="100">
                            <div className='process-item'>
                                <h3>01</h3>
                                <h4>Explain us the problem</h4>
                                <p>Tell us more about your business on a discovery call. We’ll discuss team structure and approach, success criteria, timescale, budget, and required skill sets to see how we can help.</p>
                            </div>
                        </div>

                        <div className='animate__animated animate__flipInX wow' data-wow-offset="150">
                            <div className='process-item'>
                                <h3>02</h3>
                                <h4>Selecting together best candidates</h4>
                                <p>In a matter of days, we will finalize your project specifications, agree on an engagement model, select and onboard your team.</p>
                            </div>
                        </div>

                        <div className='animate__animated animate__flipInX wow' data-wow-offset="200">
                            <div className='process-item'>
                                <h3>03</h3>
                                <h4>Start working together</h4>
                                <p>Once we’ve agreed on milestones, we’ll immediately get to work. We’ll track progress, report updates, and continuously adapt to your needs.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
