import React from 'react'
import './Footer.css'

export const Footer = () => {
  return (
    <div>
            <footer className='footer_container'>
                <article className='footer_container_wrapper'>
                   
                   <div className='list_container'>
                      <section>
                        <ul  className='list_holder'>
                            <li><h1  className='h1_footerh1'>Blogr</h1></li>
                             
                        </ul>
                      </section>
                      <section>
                        <ul  className='list_holder'>
                            <li><h1 className='h1_footer'>Products</h1></li>
                            <li>Overview</li>
                            <li>Pricing</li>
                            <li>Marketplace</li>
                            <li>Feaures</li>
                            <li>Integration</li>
                        </ul>
                      </section>
                      <section>
                        <ul  className='list_holder'>
                            <li><h1  className='h1_footer'>Company</h1></li>
                            <li>About</li>
                            <li>Team</li>
                            <li>Blog</li>
                            <li>Careers</li>
                        </ul>
                      </section>
                      <section>
                        <ul  className='list_holder'>
                            <li><h1  className='h1_footer'>Connect</h1></li>
                            <li>Contact</li>
                            <li>Newsletter</li>
                            <li>LinkedIn</li>
                        </ul>
                      </section>
                   
                   </div>
                  
                </article>
               
                     <div className='icon_left'>
                         <i class="fa-brands fa-facebook"></i>
                         <i class="fa-brands fa-x-twitter"></i>
                         <i class="fa-brands fa-youtube"></i>
                         <i class="fa-brands fa-linkedin"></i>
                         <i class="fa-brands fa-instagram"></i>
                     </div>
                     
                  
               
            </footer>

        </div>
  )
}
export default Footer