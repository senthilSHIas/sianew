import React from 'react'
import Image from "next/image";
import Head from "next/head";
import styles from "../sch-test/delhi-prefit.module.css";
import Setuwebpanner from "../../assets/images/upsc/Setu-Schorarship-Webbanner.jpg";
import Setumobpanner from "../../assets/images/upsc/Setu-Schorarship-Mpbile-banner.jpg";
import redrightarrow from "../../assets/images/contact/redrightarrow.png";
import NewiconB from "../../assets/images/header/newanimation.gif";
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { useState,useEffect } from 'react';
import Form from "./scholarship-form";
// import Validationform from "../../components/validationform";
import {useRouter} from 'next/router';
import Link from "next/link";
import NewiconA from "../../assets/images/header/modalnew.png";


const pwdScholarshipExam = () => {

  return (
        <>

            <Head>
              
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="robots" content="noodp,noydir" />
                <meta name="robots" content="index,follow" />
                <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
                <meta property="article:publisher" content="https://www.facebook.com/shankariasacademy" />
                <meta property="article:modified_time" content="2024-01-25T05:43:44+00:00" />
                <title> UPSC SETU Scholarship Test 2025 </title>
                <meta name="title" content="UPSC SETU Scholarship Test 2025" />
                <meta name="description" content="" />
				<meta name="keywords" content="" />
                <link rel="canonical" href="https://www.shankariasacademy.com/upsc-setu-scholarship-test/" />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="UPSC SETU Scholarship Test 2025" />
                <meta property="og:description" content=" " />
                <meta property="og:url" content="https://www.shankariasacademy.com/upsc-setu-scholarship-test/" />
                <meta property="og:site_name" content="Shankar IAS Academy" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@shankarias" />
            </Head>

            <Navbar title="sch-test"/>

            <div className="container">
                <div className="row">
                    <div className="col pt-3 pt-md-5">
                        <h1 className={`${styles.pagemaintitle}`}>
                        UPSC SETU Scholarship Test 2025
                        </h1>
                    </div>
                </div>
            </div>

            <div className="container">
                  <div className="row d-none d-md-block">
                      <div className="col pt-2 mb-3">
                        <Image
                          src={Setuwebpanner}
                          alt="UPSC SETU Scholarship Test 2025"
                          title="UPSC SETU Scholarship Test 2025"
                          className="img-fluid w-100"
                        />
                      </div>
                      </div>
            
                      <div className="row d-block d-md-none">
                      <div className="col mb-3">
                          <Image
                            src={Setumobpanner}
                           alt="UPSC SETU Scholarship Test 2025"
                           title="UPSC SETU Scholarship Test 2025"
                           className="img-fluid w-100"
                          />
                        </div>
                      </div>
              </div>

            <Form /> 
          
            <Footer />


        </>
    )
}

export default pwdScholarshipExam;