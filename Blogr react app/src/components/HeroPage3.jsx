import React from 'react'
  import './HeroPage3.css'
 import Img3 from '../assets/illustration-laptop-desktop.svg'
 const HeroPage3 = () => {
  return (
    <div>
    <div className='Landing_Container'>
       
        <div className='Future_Container3'>
            <article className='Future_Wrapper3'>
               
              <div className='Future_Content_Wrapper3'>
                  <div className='Future_Content_Container_Left3'>
                      <div className='Future_Content_side3'>
                      <h4>Free, Open, Simple</h4>
                      <p>Is a free and open source application backed by a large community of helpful developers,
                         it supports features such as code syntax highlighting, RSS Feeds, social media integration ,
                          third party commenting tools,  and work seamlessly with Google analytics .
                         The architecture is clean and is relatively easy to learn</p>
                  </div>
                  <div className='Future_Content_side3'>
                      <h4>Powerfull Tool</h4>
                      <p>Batteries included we built a simple and state forward CLI  
                        tool that makes customization and deployment a breeze, 
                         but capable of producing even the most complicated sites.</p>
                  </div>
                  </div>
                  <div className='Future_Content_Container_Right3'>
                    <img src={Img3} alt='Img1'/>
                  </div>
              </div>
            </article>
        </div>
    </div>
    </div>
  )
}
export default HeroPage3