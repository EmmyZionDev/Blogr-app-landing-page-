import React from 'react' 
import Button from './Button'
import Header from './Header'
import './HeroHeader.css'
 const HeroHeader = () => {
  return (
    <>
     <div className='Hero_Container'>
        <div className='Hero_Wrapper'>
        <article className='Hero_Content_Wrapper'>
            <h3>A modern publishing platform</h3>
            <p>Grow your audience and build your online brand</p>
            <div className='Hero_Button_Wrapper'>
                <Button text = "Start for Free" width = "200px" height = "50px" backgroundColor = "white" color = "#fe6e66" border = "none"/>
                <Button text = "Learn More" width = "200px" height = "50px" backgroundColor = "transparent" color = "white" border = "1px solid white"/>
            </div>
        </article>
        </div>
    </div>
    </>
  )
}
export default HeroHeader
