import React from "react";
import style from "../Step1/step1.module.css";
import Image from "next/image";
import Link from "next/link";
import Paymentheader from "../Payment-Header/Header";
import success from "../../../assets/images/payment/success.svg";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { useState } from "react";
const Success = () => { 
    const routes = useRouter()
    const [idtsx, setidtsx] = useState("");
    useEffect(() => {

        if (sessionStorage.getItem("transactionId")) {
            setidtsx(sessionStorage.getItem("transactionId"));
        }
        else {

            routes.push("/")

        }

    }, [])
    return(
        <>
        <Paymentheader />
                    <div className="container">
                        <div className="row">
                            <div className="col-10 col-md-6 col-lg-4 col-xl-3 mx-auto text-center pt-5">
                                <Image src={success} className="img-fluid" alt="success image" title="success" />
                                <div className={`${style.formtitle} pt-3`}>Payment Successful</div>
                                <div className={`${style.formlabel} pt-2`}>Transaction ID : {idtsx ? idtsx : ""}</div>
                                <div className={`${style.formlabel} py-3`} style={{lineHeight:"21px"}}>Invoice of your payment is downloaded automatically for your reference.</div>
                                <Link href="/home"><button className={`${style.normalbutton}`}>Back to Home</button></Link>
                            </div>
                        </div>
                    </div>

                    
        </>
    )
}
export default Success;