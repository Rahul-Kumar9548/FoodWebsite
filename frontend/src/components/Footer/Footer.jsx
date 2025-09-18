import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
          <div className="footer-content">
              <div className="footer-content-left">
                     <img className='footer-logo' src={assets.logo} alt="" />
                     <p>A logo is a visual mark that represents a company or brand. It's often the first thing customers see and remember about a brand. A logo can be a simple wordmark, a graphic symbol or a combination of both. Branding is the process of creating a unique identity for a company or brand.</p>
                     <div className="footer-social-icons">
                         <img src={assets.facebook_icon} alt="" />
                         <img src={assets.twitter_icon} alt="" />
                         <img src={assets.linkedin_icon} alt="" />
                     </div>
              </div>

              <div className="footer-content-center">
                        <h2>COMPANY</h2>
                        <ul>
                            <li>Home</li>
                            <li>About us</li>
                            <li>Delivery</li>
                            <li>Privacy policy</li>
                        </ul>
                </div>

               <div className="footer-content-right">
                      <h2>GET IN TOUCH</h2>
                      <ul>
                           <li>+1-212-456-7899</li>
                           <li>contact@food.com</li>
                      </ul>
               </div>            
          </div>
          <hr />
           <p className="footer-copyright">Copyright 2024 @ Food.com - All Right Reserved</p>
    </div>
  )
}

export default Footer