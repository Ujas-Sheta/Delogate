import React from 'react'
import './header.scss'
import Logo from '../../../assests/logo/logo.svg'
import DownIcon from '../../../assests/icons/down-icon.svg'
import HeaderIcon from '../../../assests/icons/mobile-header.svg'

export default function Header() {
    return (
        <div className='header-section'>
            <div className='container'>
                <div className='header-flex'>
                    <div className='header-logo'>
                        <img src={Logo} alt='Logo'></img>
                        <div className='header-icon-tablet'>
                            <img src={HeaderIcon} alt='HeaderIcon'></img>
                        </div>
                    </div>

                    <div className='header-menu'>
                        <div className='text-icon'>
                            <div className='border'></div>
                            <a className='header-text-color'>Home</a></div>

                        <div className='text-icon'><a>Services</a><img src={DownIcon} alt='DownIcon'></img></div>

                        <div className='text-icon'><a>Our Clients</a></div>

                        <div className='text-icon'><a>About Us</a></div>

                        <div className='text-icon'><a>Careers</a></div>

                        <div className='text-icon-border-none'><a>Blog</a></div>

                    </div>
                    <div className='header-logo-tablet'>
                        <img src={Logo} alt='Logo'></img>
                    </div>

                    <div className='header-btn'>
                        <button>Schedule a Call</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
