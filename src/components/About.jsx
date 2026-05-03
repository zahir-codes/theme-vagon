import React from 'react'
import { FaCheck } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";

const About = () => {
  return (
    <>
    <div className='row justify-content-center'>
      <div className="col-12 col-12 col-sm-12 mx-auto">
        <div className="row justify-content-center">
        <div className="col-12 col-sm-8 my-5" data-aos="fade-up" data-aos-duration="800">
          <img src="i9.svg" className="img-fluid" style={{OObjectFit:"cover"}} alt="" />
        </div>
        <div className="col-12 col-sm-4 my-5" data-aos="fade-up" data-aos-duration="1600">

          <span className="text-primary pt-5 d-block fw-bold" style={{fontFamily: "Nunito, sans-serif"}}>About</span>
          <span className='about'>About Us</span>
          <p className='paragraph2'>Far far away, behind the word mountains, far <br />
          from the countries Vokalia and Consonantia,<br />
          there live the blind texts. Separated they live in <br />
          Bookmarksgrove right at the coast <br /><br />
          Separated they live in Bookmarksgrove right at <br />
          the coast of the Semantics, a large language <br />
          ocean. A small river named Duden flows by their <br />
          place and supplies it with the necessary <br />
          regelialia. <br />
          </p>
          <FaCheck className='text-primary '/><span className='ps-2 para5 '>There live the blind texts</span><br />
          <FaCheck className='text-primary' /><span className='ps-2 para5'>There live the blind texts</span><br /><br />          
          <span className='member'>59M </span>  <span className='member' style={{paddingLeft:"150px"}}>14 </span><br />
          <span className='para5'>MEMBER</span><span className='para5' style={{paddingLeft:"180px"}}>TEAM</span>
          {/* <span className='member'>14</span> */}
        </div>
      </div>
      </div>
    </div>
    <div className="row justify-content-center">
      <div className="col-12 col-sm-12 mx-auto" style={{backgroundColor: "#f8f9fa !important"}}>
        <div className="row justify-content-center">
          <div className="col-sm-4 mx-auto" data-aos="fade-up" data-aos-duration="1300">
            <span className='paragraph3 d-block'>Our News</span>
            <p className='para5' style={{wordSpacing:"2px"}}>Far from the countries Vokalia and Consonantia</p>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-12 col-sm-4 my-5 card2 gx-5 shadow-lg" data-aos="fade-up" data-aos-duration="1200" style={{background: "#ffffff"}}>
            <div className="row justify-content-center">
              <div className="col-sm-4"><img src="/i6.webp" className='img-fluid rounded-circle ms-2 py-2' alt="" /></div>
              <div className="col-sm-8 py-4"><b>Posted by James</b> <br /><span className='para5'>Jun 14, 2020</span></div>
            </div>
            <div className="row justify-content-center">
              <span className='para5 py-4 pt-4'>Digital Service, 4 min read</span><br />
              <span className='paragraph4 pb-3'>Far far away, behind <br />
              the word mountains, <br />
              far from the countries
              </span><br />
            </div>
            <FaArrowRightLong className='fs-2 mb-4'/>
          </div>
          <div className="col-12 col-sm-4 my-5 card2 gx-5 shadow-lg" data-aos="fade-up" data-aos-duration="1400" style={{background: "#ffffff"}}>
            <div className="row justify-content-center ">
              <div className="col-sm-4 "><img src="/i8.webp" className='img-fluid rounded-circle ms-2 py-2' alt="" /></div>
              <div className="col-sm-8 py-4"><b>Posted by James</b> <br /><span className='para5'>Jun 14, 2020</span></div>
            </div>
            <div className="row justify-content-center">
              <span className='para5 py-4 pt-4'>Digital Service, 4 min read</span><br />
              <span className='paragraph4 pb-3'>Far far away, behind <br />
              the word mountains, <br />
              far from the countries
              </span><br />
            </div>
            <FaArrowRightLong className='fs-2 mb-4'/>
          </div>
           <div className="col-12 col-sm-4 my-5 card2 gx-5 shadow-lg" data-aos="fade-up" data-aos-duration="1600" style={{background: "#ffffff"}}>
            <div className="row justify-content-center">
              <div className="col-sm-4 "><img src="/i10.webp" className='img-fluid rounded-circle ms-2 py-2' alt="" /></div>
              <div className="col-sm-8 py-4"><b>Posted by James</b> <br /><span className='para5'>Jun 14, 2020</span></div>
            </div>
            <div className="row justify-content-center">
              <span className='para5 py-4 pt-4'>Digital Service, 4 min read</span><br />
              <span className='paragraph4 pb-3'>Far far away, behind <br />
              the word mountains, <br />
              far from the countries
              </span><br />
            </div>
            <FaArrowRightLong className='fs-2 mb-4'/>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default About
