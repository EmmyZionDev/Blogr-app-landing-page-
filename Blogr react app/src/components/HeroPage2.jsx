import React from 'react'
  import './HeroPage2.css'
 import Img2 from '../assets/illustration-phones.svg'
 const HeroPage2 = () => {
  return (
    <div>

       
        <div className='Future_Container2'>
         
             
              <div className='Future_Content_container'>
                  <div className='Future_Content_Containerright'>
                      <div className='Future_Content_side2'>
                      <h1>State of the Art Infrastructure</h1>
                      <p>With reliability and speed in mind, worldwide data centers provide the backbone for ultra fast connectivity, this ensures your site will load instantly, no matter where your readers are, keep your side competitive .</p>
                  </div>
                  
                  </div>
                  <div className='Future_Content_Containerleft'>
                    <img src={Img2} alt='Img1'/>
                  </div>
              </div>
           
     
      </div>
    </div>
  )
}
export default HeroPage2