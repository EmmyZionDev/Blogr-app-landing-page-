import React from 'react'
  import './HeroPage1.css'
 import Img1 from '../assets/illustration-editor-desktop.svg'
 const HeroPage1 = () => {
  return (
    <div>
    <div className='Landing_Container'>
       
        <div className='Future_Container'>
            <article className='Future_Wrapper'>
                <h3>Designed for the future</h3>
              <div className='Future_Content_Wrapper'>
                  <div className='Future_Content_Container_Left'>
                      <div className='Future_Content_side'>
                      <h4>Introducing an extensible editor</h4>
                      <p>Blogr features an exceedingly intuitive interface which lets you focus on one thing: creating content. 
                      The editor supports management of multiple blogs and allows easy manipulation of embeds such as images, 
                      videos, and Markdown. Extensibility with plugins and themes provide easy ways to add functionality or 
                      change the looks of a blog.</p>
                  </div>
                  <div className='Future_Content_side'>
                      <h4>Robust content management</h4>
                      <p>Flexible content management enables users to easily move through posts. Increase the usability of your blog 
                      by adding customized categories, sections, format, or flow. With this functionality, you’re in full control.</p>
                  </div>
                  </div>
                  <div className='Future_Content_Container_Right'>
                    <img src={Img1} alt='Img1'/>
                  </div>
              </div>
            </article>
        </div>
    </div>
    </div>
  )
}
export default HeroPage1