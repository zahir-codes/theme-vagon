import React, { useEffect } from "react";
import "aos/dist/aos.css"
import AOS from 'aos'

const Slider = () => {
  useEffect(()=>{
    AOS.init();
  },[]);
  return (
    <div className="row">
      <div className="col-sm-12">
        <div className="row">
          <div className="col-sm-6 mb-5" data-aos="fade-up"  data-aos-duration="1000">
            <span className="slider d-block">
              Promote Your <br />
              Products by <br />
              Colorlib
            </span> <br />
            <p className="para">Another cool free html css template by Colorlib Far far away, <br />
            behind the word mountains, far from the countries Vokalia <br />
            and Consonantia, there live the blind texts. Separated they<br />
            live in Bookmarksgrove right at the coast
            </p>
             <button className="btn btn-outline bg-primary text-light mt-4 rounded-5 regbtn signinbtn px-5" type="submit">
          See features
        </button>
        <button className="btn btn-outline-primary  mt-4 ms-3 regbtn rounded-5 px-5 ms-1" type="submit">
          Pricing
        </button>
          </div>
          <div className="col-sm-6 mb-5" data-aos="fade-right">
            <img src="/i1.svg"  className="img-fluid image" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
