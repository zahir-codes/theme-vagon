import React from 'react'
import { IoLocation } from "react-icons/io5";
import {Link} from "react-router-dom"
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaGlobeAsia } from "react-icons/fa";

const Contact = () => {
  return (
    <div>
      <div className="row justify-content-center" style={{background:"#ffffff"}}>
        <div className="col-12 col-sm-12 my-5">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-4 mx-auto text-center" data-aos="fade-up" data-aos-duration="1200">
              <span className='paragraph3'>Get In Touch</span> <br />
              <span className='para5'>Far from the countries Vokalia and Consonantia</span>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-12 col-sm-8" data-aos="fade-up" data-aos-duration="1500">
              <div className="row">
                <div className="col-12 col-sm-6 my-5">
                  <input type="text" placeholder='First Name' className='form-control shadow-none' />
                </div>
                <div className="col-sm-6 my-5">
                  <input type="text" placeholder='Last Name' className='form-control shadow-none' />
                </div>
              </div>
              <div className="row">
                <div className="col-12 col-sm-12">
                  <input type="email" placeholder='Last Name' className='form-control shadow-none' />
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-12 col-sm-12">
                  <textarea placeholder='Message' className='form-control area shadow-none my-5' style={{resize:"none"}}></textarea>
                </div>
                {/* <textarea placeholder='Message' className='form-control area shadow-none my-5' style={{resize:"none"}}></textarea> */}
              </div>
              <input type="button" className='btn btn-primary text-light rounded-5 my-1 text-center px-4' value={"SEND MESSAGE"} />
            </div>
            <div className="col-sm-4" data-aos="fade-up" data-aos-duration="1700">
              <span className='fs-4 contact d-block ps-5 pb-3 '>Contact Info</span>
              <span className='ps-5 pt-3'><IoLocation className='me-2'/> 43 Raymouth Rd. Baltemoer, London.</span>
              <Link className='phone text-dark'><span className='ps-5 pt-3 icon'><FaPhoneAlt className='me-2'/> +1 (123)-456 -7890</span></Link><br />
              <Link className='phone text-dark'><span className='ps-5 pt-3 icon'><FaPhoneAlt className='me-2'/> +1 (123)-456 -7890</span></Link><br />      
              <Link className='phone text-dark'><span className='ps-5 pt-3 icon'><FaEnvelope className='me-2'/>  info@mydomain.com</span></Link><br />
              <Link className='phone text-dark'><span className='ps-5 pt-3 icon'><FaGlobeAsia className='me-2'/> https://ColorLib.com/</span></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
