import React from 'react'
import './Header.css'

import Button from './Button'
export const Header = () => {
  return (
    <div className='Header_Container'>
            <article className='Header_Wrapper'>
            <div className='Header_LogoandNav'>
                <h3>Blogr</h3>
                <nav>
                    <ul>
                        <li>Product</li>
                        <li>Company</li>
                        <li>Connect</li>
                    </ul>
                </nav>
            </div>

            <div className='Header_Button'>
                <Button classNames = "Header_Login" text = "Login" width = "150px" height = "50px" backgroundColor = "transparent" color = "white" border = "none"/>
                <Button text = "Sign Up" width = "150px" height = "50px" backgroundColor = "white" color = "#fe6e66" border = "none" className = "Header_Signup"/>
            </div>
            </article>
          
    </div>
  )
}
export default Header;