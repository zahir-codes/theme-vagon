import React from "react";
import { GrInstagram } from "react-icons/gr";
import { TbBrandTwitterFilled } from "react-icons/tb";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { GrGithub } from "react-icons/gr";
import { RiWhatsappFill } from "react-icons/ri";
import {Link} from "react-router-dom"
import { IoMdHeart } from "react-icons/io";

const Footer = () => {
  return (
    <>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-12 my-5" style={{background:"#efefef"}}>
          <div className="row justify-content-center">
            <div className="col-12 col-sm-5 my-5">
              <span className="foot d-block">About Launch</span>
              <p className="fpara para5">Far far away, behind the word mountains, far from the <br />
              countries Vokalia and Consonantia, there live the blind <br />
              texts
              </p>
              <span className="connect mb-1 d-block">Connect</span><br />
              <Link><span className="bg-secondary icon2 rounded-circle p-2"><GrInstagram className="fs-5 bg-secondary text-light text-center"/></span></Link>
              <Link><span className="bg-secondary icon2 rounded-circle p-2 ms-2"><TbBrandTwitterFilled className="fs-5 text-light bg-secondary text-center"/></span></Link>
              <Link><span className="bg-secondary icon2 rounded-circle ms-2 p-2"><FaFacebookF className="fs-5 bg-secondary text-light text-center"/></span></Link>
              <Link><span className="bg-secondary icon2 rounded-circle ms-2 p-2"><FaLinkedinIn className="fs-5 bg-secondary text-light text-center"/></span></Link>
              <Link><span className="bg-secondary icon2 rounded-circle ms-2 p-2"><GrGithub className="fs-5 bg-secondary text-light text-center"/></span></Link>
              <Link><span className="bg-secondary icon2 rounded-circle ms-2 p-2"><RiWhatsappFill className="fs-5 bg-secondary text-light text-center"/></span></Link>
            </div>
            <div className="col-12 col-sm-7 my-5">
              <div className="row justify-content-center">
                <div className="col-12 col-sm-3">
                  <span className="foot foot d-block">Projects</span>
                  <span className="footer d-block para5">La Lega Stadium</span>
                  <span className="footer d-block para5">France Building</span>
                  <span className="footer d-block para5">22 New Homes</span>
                  <span className="footer d-block para5">Manage Center</span>
                  <span className="footer d-block para5 mb-5">Sports Hall</span>
                </div>
                <div className="col-12 col-sm-3">
                  <span className="foot foot d-block">Services</span>
                  <span className="footer d-block para5">Architect</span>
                  <span className="footer d-block para5">Interior Design</span>
                  <span className="footer d-block para5">Land Scape Design</span>
                  <span className="footer d-block para5 mb-5">Cousultancy</span>
                </div>
                <div className="col-12 col-sm-6">
                  <span className="foot foot d-block">Contact</span>
                  <span className="footer d-block para5">43 Raumouth Road. Balemeor, London 3910</span>
                  <span className="footer d-block para5">+(123)-456-7890</span>
                  <span className="footer d-block para5">+(123)-456-7890</span>
                  <span className="footer d-block para5">info@mydomain.com</span>
                </div>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-12 col-sm-6 mx-auto my-5 description">
              <span>Copyright ©2025 All rights reserved | This template is made with <IoMdHeart className="text-danger fs-5"/> by <span className="text-primary">Colorlib</span></span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
