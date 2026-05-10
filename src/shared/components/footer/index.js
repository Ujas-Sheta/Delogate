import React from 'react'
import './footer.scss'
import FooterLogo from '../../../assests/logo/logo.svg'
import Facebook from '../../../assests/logo/facebook.svg'
import Twitter from '../../../assests/logo/twitter.svg'
import Instagram from '../../../assests/logo/instagram.svg'
import Youtube from '../../../assests/logo/youtube.svg'
import Call from '../../../assests/icons/call.svg'
import RightArrow from '../../../assests/icons/right-arrow-white.svg'

export default function Footer() {
    return (
        <div className='footer-section'>
            <div className='container'>
                <div className='footer-grid'>
                    <div className='footer-item-1'>
                        <img src={FooterLogo} alt='FooterLogo'></img>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin vitae lobortis est, ac viverra sapien. Proin feugiat, mi vitae ultrices dictum, felis dui rutrum erat, sit amet molestie est erat auctor nisl.</p>
                        <div className='social-flex'>
                            <img src={Facebook} alt='Facebook'></img>
                            <img src={Twitter} alt='Twitter'></img>
                            <img src={Instagram} alt='Instagram'></img>
                            <img src={Youtube} alt='Youtube'></img>
                        </div>
                    </div>

                    <div className='footer-item-2'>
                        <div className='footer-menu-flex'>
                            <div className='footer-menu'>
                                <h3>Links</h3>
                                <div className='footer-line-flex'>
                                    <div className='footer-line'></div>
                                </div>
                                <div className='footer-menu-text'>
                                    <a>Services</a>
                                    <a>Our Clients</a>
                                    <a>About Us</a>
                                    <a>Careers</a>
                                    <a>Contact Us</a>
                                </div>
                            </div>
                            <div className='footer-menu'>
                                <h3>Pages</h3>
                                <div className='footer-line-flex'>
                                    <div className='footer-line'></div>
                                </div>
                                <div className='footer-menu-text'>
                                    <a>Privacy Policy</a>
                                    <a>Terms of Service</a>
                                    <a>Privacy Shield Policy</a>
                                </div>
                            </div>
                            <div className='footer-menu'>
                                <h3>Get in touch</h3>
                                <div className='footer-line-flex'>
                                    <div className='footer-line'></div>
                                </div>
                                <div className='footer-flex'>
                                    <img src={Call} alt='Call'></img>
                                    <span>+1 (408) 478-2739</span>
                                </div>

                                <div className='footer-btn'>
                                    <h4>Schedule a Call</h4>
                                    <img src={RightArrow} alt='RightArrow'></img>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='copy-right'>
                    <p>Delogate 2009 - 2023. All rights reserved.</p>
                </div>
            </div>
        </div >
    )
}
