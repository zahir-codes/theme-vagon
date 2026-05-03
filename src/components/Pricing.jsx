import React from "react";
import { FaCheck } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";

const Pricing = () => {
  return (
    <>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-4 mx-auto" data-aos="fade-up" data-aos-duration="1300">
          <span className="fs-1 text-center d-block" style={{fontFamily:"serif"}}>Pricing</span>
          <p className="text-center" style={{color:"#939393"}}>Pricing for everyone. Choose your plan now!</p>
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-12 my-5 mx-auto mt-5" style={{gap:"5px"}}>
          <div className="row justify-content-center">
            <div className="col-12 col-sm-4 my-3" data-aos="fade-up" data-aos-duration="1500">
              <span className="fs-2 pt-5 d-block" style={{paddingLeft:"70px"}}>Free <br /><sup className="text-primary">$</sup><b className="text-primary">0</b></span><br />
              <FaCheck className='text-primary fs-5 ms-3' /><span className='ps-2 para5'>There live the blind <br /><span className="ps-5 d-block"> texts</span></span><br />
              <FaCheck className='text-primary fs-5 ms-3' /><span className='ps-2 para5'>There live the blind <br /><span className="ps-5 d-block"> texts</span></span><br />
              <FaCheck className='text-primary fs-5 ms-3' /><span className='ps-2 para5'>Far from the<br /> <span className="ps-5 d-block">countries Vokalia and</span><span className="ps-5 d-block"> texts</span></span><br />
              <button className="btn my-5 btn-outline-primary rounded-5 ms-5">GET STARTED</button>               
            </div>
            <div className="col-12 col-sm-4 my-3 " data-aos="fade-up" data-aos-duration="1500">
              <span className="fs-2 pt-5 d-block" style={{paddingLeft:"50px"}}>Standard <br /><sup className="text-primary ps-4">$</sup><b className="text-primary">19.99</b></span><br />
              <FaCheck className='text-primary fs-5 ms-3' /><span className='ps-2 para5'>There live the blind <br /><span className="ps-5 d-block"> texts</span></span><br />
              <FaCheck className='text-primary fs-5 ms-3' /><span className='ps-2 para5'>There live the blind <br /><span className="ps-5 d-block"> texts</span></span><br />
              <FaCheck className='text-primary fs-5 ms-3' /><span className='ps-2 para5'>Far from the<br /> <span className="ps-5 d-block">countries Vokalia and</span><span className="ps-5 d-block"> texts</span></span><br />               
              <button className="btn my-5 btn-outline text-light bg-primary rounded-5 ms-5">GET STARTED</button>
            </div>
            <div className="col-12 col-sm-4 my-3" data-aos="fade-up" data-aos-duration="1500">
              <span className="fs-2 pt-5 d-block" style={{paddingLeft:"50px"}}>Premium <br /><sup className="text-primary ps-4">$</sup><b className="text-primary">79.99</b></span><br />
              <FaCheck className='text-primary fs-5 ms-3' /><span className='ps-2 para5'>There live the blind <br /><span className="ps-5 d-block"> texts</span></span><br />
              <FaCheck className='text-primary fs-5 ms-3' /><span className='ps-2 para5'>There live the blind <br /><span className="ps-5 d-block"> texts</span></span><br />
              <FaCheck className='text-primary fs-5 ms-3' /><span className='ps-2 para5'>Far from the<br /> <span className="ps-5 d-block">countries Vokalia and</span><span className="ps-5 d-block"> texts</span></span><br />               
              <button className="btn my-5 btn-outline-primary rounded-5 ms-5">GET STARTED</button>
            </div>
          </div>
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-12">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-4 my-5" data-aos="fade-up" data-aos-duration="1200">
              <span className="text-primary">Testimonials</span><br />
              <span className="fs-3" style={{letterSpacing:"1px", color: "#000000", fontFamily:"  serif"}}>Our Customers <br />Feedbck</span><br />
              <button className="btn mt-3 btn-outline text-light bg-secondary"><FaArrowLeftLong/></button>
              <button className="btn mt-3 ms-2 btn-outline text-light bg-secondary"><FaArrowRightLong/></button>
            </div>
            <div className="col-12 col-sm-4 my-5" data-aos="fade-left" data-aos-duration="1300">
              <div className="row justify-content-center">
                <div className="col-12 col-sm-12 paragraph">
                  <p>“Separated they live in Bookmarksgrove right at <br />
                    the coast of the Semantics, a large language <br />
                    ocean. A small river named Duden flows by their <br />
                    place and supplies it with the necessary <br />
                    regelialia. ”
                  </p>
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-12 col-sm-2">
                  <img src="/i6.webp" className="img-fluid rounded-circle pt-1 ms-2" style={{height:"120", width:"120", objectFit:"cover"}} alt="" />
                </div>
                <div className="col-12 col-sm-10">
                  <span className="color: #939393; d-block" style={{paddingLeft:"-15px",}}>James Anderson <br />Facebook, Product Lead</span> 
                </div>
              </div>  
            </div>
            <div className="col-12 col-sm-4 my-5" data-aos="fade-left" data-aos-duration="1300">
              <div className="row justify-content-center">
                <div className="col-12 col-sm-12 paragraph">
                  <p>“Separated they live in Bookmarksgrove right at <br />
                    the coast of the Semantics, a large language <br />
                    ocean. A small river named Duden flows by their <br />
                    place and supplies it with the necessary <br />
                    regelialia. ”
                  </p>
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-12 col-sm-2">
                  <img src="/i8.webp" className="img-fluid rounded-circle pt-1 ms-2" height={100} width={100} style={{height:"100", width:"100", objectFit:"cover"}} alt="" />
                </div>
                <div className="col-12 col-sm-10">
                  <span className="color: #939393;">James Anderson <br />Facebook, Product Lead</span> 
                </div>
              </div>  
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Pricing;
