import React from "react";
import style from "../Step1/step1.module.css";
import Image from "next/image";
import Link from "next/link";
import Paymentheader from "../Payment-Header/Header";
import failure from "../../../assets/images/payment/failure.svg"
const Failure = () => { 
    return(
        <>
        <Paymentheader />
                    <div className="container">
                        <div className="row">
                            <div className="col-10 col-md-6 col-lg-4 col-xl-3 mx-auto text-center pt-5">
                                <Image src={failure} className="img-fluid" alt="failure image" title="failure" />
                                <div className={`${style.formtitle} pt-3`}>Payment Failed</div>
                                <div className={`${style.formlabel} py-3`} style={{lineHeight:"21px"}}>Something went wrong. Please try again. For any issues, you can write an email to <br/> <Link href="mailto:admissions@shankarias.in" className={`${style.fontboldcontent}`}>admissions@shankarias.in</Link></div>
                                <Link href="/Prebboking-Forms/Step1/step1"><button className={`${style.normalbutton}`}>Try Again</button></Link><br />
                                <Link href="/home"><button className={`${style.normalbutton1} mt-3`}>Back to Home</button></Link>
                            </div>
                        </div>
                    </div>

                    
        </>
    )
}
export default Failure;