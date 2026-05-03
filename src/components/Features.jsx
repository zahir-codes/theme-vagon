import React from 'react'
import { FaCheck } from "react-icons/fa6";
import { IoMdNotifications } from "react-icons/io";
import { MdRestartAlt } from "react-icons/md";
import { BsEnvelopePaper } from "react-icons/bs";
import { HiOutlineRectangleStack } from "react-icons/hi2";

const Features = () => {
  return (
    <>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-12 mx-auto">
          <div className="row justify-content-center">

            <div className="col-sm-6 features my-4">
              <div className="row justify-content-center">
                <div className="col-sm-12" data-aos="fade-up"  data-aos-duration="1000">
                  {/* <div className="col-sm-6 features  my-4"> */}
              <span className='text-primary fw-bold'>Digital Services</span><br />
              <span className='digital'>Selling Digital <br />Devices</span>
              <p className='para2'>Far far away, behind the word mountains, far <br />
              from the countries Vokalia and Consonantia, <br />
              there live the blind texts. Separated they live in <br />
              Bookmarksgrove right at the coast 
              </p>
              <FaCheck className='text-primary' /><span className='ps-3 para5'>There live the blind texts</span><br />
              <FaCheck className='text-primary' /><span className='ps-3 para5'>There live the blind texts</span><br />
              <p className='para3 pt-4'>“Separated they live in Bookmarksgrove right at <br />
              the coast of the Semantics, a large language <br />
              ocean. A small river named Duden flows by their <br />
              place and supplies it with the necessary <br />
              regelialia. ”
              </p>
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-12 col-sm-2 mt-3">
                  <img src="/i6.webp" className='img-fluid rounded-circle' height={80} width={80} alt="" />
                </div>
                <div className="col-12 col-sm-10 mt-4">
                  <span>James Anderson</span> <br /> Facebook, Product Lead
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-6  my-4 features" data-aos="fade-up" data-aos-duration="1200">
              <img src="/dash3.jpg" className='img-fluid' alt="" />
            </div>
            <div className="col-12 col-sm-6  my-4 features" data-aos="fade-left" data-aos-duration="2600">
              <img src="/dash1.avif" className='img-fluid' style={{height:"490px"}} alt="" />
            </div>
             <div className="col-12 col-sm-6 my-4 features">
              <div className="row justify-content-center">
                <div className="col-12 col-sm-12 shadow border-4 border-end border-primary" data-aos="fade-left" data-aos-duration="1000">
                  <div className="row justify-content-center">
                    <div className="col-sm-2">
                  <IoMdNotifications className='fs-1 rounded ms bg-info mt-2 text-light'/>
                </div>
                <div className="col-sm-10  mb-3">
                  <span>Grow Your Business <br />
                  Far far away, behind the world Mountain, far <br />
                  from the countries Vojalika and Consonantia.
                  </span>
                </div>
                  </div>
                </div>
              </div>
              <div className="row mt-5 justify-content-center">
                <div className="col-12 col-sm-12 shadow-lg border-4 border-end border-primary" data-aos="fade-left" data-aos-duration="1200">
                  <div className="row justify-content-center">
                    <div className="col-sm-2">
                  <MdRestartAlt className='fs-1 mt-2 text-light rounded bg-warning text-info'/>
                </div>
                <div className="col-12 col-sm-10 mb-3">
                  <span>Grow Your Business <br />
                  Far far away, behind the world Mountain, far <br />
                  from the countries Vojalika and Consonantia.
                  </span>
                </div>
                  </div>
                </div>
              </div>
              <div className="row mt-5 justify-content">
                <div className="col-12 col-12 col-sm-12 shadow-lg border-4 border-end border-primary" data-aos="fade-left" data-aos-duration="1300">
                  <div className="row justify-content">
                    <div className="col-sm-2">
                  <BsEnvelopePaper className='fs-1 mt-2 rounded text-light' style={{background:"#f73859"}}/>
                </div>
                <div className="col-sm-10 mb-3">
                  <span>Grow Your Business <br />
                  Far far away, behind the world Mountain, far <br />
                  from the countries Vojalika and Consonantia.
                  </span>
                </div>
                  </div>
                </div>
              </div>
              <div className="row mt-5">
                <div className="col-12 col-sm-12 shadow-lg border-4 border-end border-primary" data-aos="fade-left" data-aos-duration="1400">
                  <div className="row">
                    <div className="col-sm-2">
                  <HiOutlineRectangleStack className='fs-1 text-light rounded   bg-primary mt-2 text-info'/>
                </div>
                <div className="col-sm-10 mb-3">
                  <span>Grow Your Business <br />
                  Far far away, behind the world Mountain, far <br />
                  from the countries Vojalika and Consonantia.
                  </span>
                </div>
                  </div>
                </div>
              </div>
             </div>
          </div>
        </div>

        <div className="row">
          <div className="col-sm-12 my-5 bg- mx-auto">
            <div className="row">
              <div className="col-sm-3 rounded" data-aos="fade-up" data-aos-duration="1200">
                <IoMdNotifications className='fs-1 rounded bg-info mb-3 mt-2 text-light'/><br />
                <h6 className='fw-bold'>Grow Your Business </h6>
                  <p className='pt-1 para6'>Far far away, behind the word <br />
                    mountains, far from the countries <br />
                    Vokalia and Consonantia, there live <br />
                    the blind texts.
                    </p>
              </div>
              <div className="col-sm-3 rounded" data-aos="fade-up" data-aos-duration="1300">
                <MdRestartAlt className='fs-1 mb-3 mt-2 text-light rounded bg-warning text-info'/>
                <h6 className='fw-bold'>Grow Your Business </h6>
                  <p className='pt-1 para6'>Far far away, behind the word <br />
                    mountains, far from the countries <br />
                    Vokalia and Consonantia, there live <br />
                    the blind texts.
                    </p>
              </div>
              <div className="col-sm-3 rounded" data-aos="fade-up" data-aos-duration="1500">
                <BsEnvelopePaper className='fs-1 mt-2 mb-3 rounded text-light' style={{background:"#f73859"}}/>
                <h6 className='fw-bold'>Grow Your Business </h6>
                  <p className='pt-1 para6'>Far far away, behind the word <br />
                    mountains, far from the countries <br />
                    Vokalia and Consonantia, there live <br />
                    the blind texts.
                    </p>
              </div>
              <div className="col-sm-3 rounded" data-aos="fade-up" data-aos-duration="1600">
                <HiOutlineRectangleStack className='fs-1 mb-3 text-light rounded   bg-primary mt-2 text-info'/>
                <h6 className='fw-bold'>Grow Your Business </h6>
                  <p className='pt-1 para6'>Far far away, behind the word <br />
                    mountains, far from the countries <br />
                    Vokalia and Consonantia, there live <br />
                    the blind texts.
                    </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Features
