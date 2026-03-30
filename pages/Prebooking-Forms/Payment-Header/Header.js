import React from "react";
import style from "./header.module.css";
import Image from "next/image";
import Link from "next/link";
import logo from "../../../assets/images/payment/logo.png";
import close from "../../../assets/images/payment/close.svg";
const Header = () => {
    return(
        <>
        <div className="container-fluid">
            <div className="row">
                <div className={`${style.sectionbg} col px-0`}>
                    <div className="container">
                        <div className="row">
                            <div className="col py-3">
                                <div className="row">
                                    <div className="col-md-4 col-3">
                                        <Image src={logo} alt="Shankar IAS Academy" title="Shankar IAS Academy" className="img-fluid" />
                                    </div>
                                    <div className="col-md-4 col-7 align-self-center">
                                        <div className={`${style.headertitle} text-center`}>Shankar IAS Academy</div>
                                        <div className={`${style.headertitle} text-center`}>Pre Booking Form</div>
                                    </div>
                                    <div className="col-md-4 col-2 align-self-center text-end">
                                        <div className="d-md-flex justify-content-end text-md-end"><span><Link href="/home"><Image src={close} className="img-fluid" alt="Shankar IAS Academy close" title="Close" /></Link></span><span className={`${style.closesection} d-md-block d-none`}>Close this Application</span></div>
                                    </div>
                                </div>
                                
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        </>
    )
}
export default Header;