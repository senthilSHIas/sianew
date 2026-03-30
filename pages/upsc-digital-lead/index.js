import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import SIALogo from "../../assets/images/header/SIA Logo.png";
import JoinToday from "../../assets/images/header/Press-ad1.png";
import Img1 from "../../assets/images/header/result.png";
import Img2 from "../../assets/images/header/Text.png";
import styles from "./digital.module.css";
import ReCAPTCHA from "react-google-recaptcha";
import { digitalLeads } from "../../components/Service/Digitalleadservice";

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useRouter } from "next/router";
const Otpverification = dynamic(()=>import("../../components/Modal/Otpverification"));


const upsc_environmentbook = () => {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url) => {
      console.log(`Navigated to ${url}`);
      router.reload(); // Refresh the page on route change
    };

    router.events.on("routeChangeComplete", handleRouteChange);

    // Cleanup on component unmount
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router]);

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
            <title>UPSC Admission Enquiry Form</title>
            <meta name="title" content="UPSC Admission Enquiry Form"/>
            <meta name="description" content="" />
            <link rel="canonical" href="https://www.shankariasacademy.com/upsc-digital-lead/" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content="UPSC Admission Enquiry Form" />
            <meta property="og:description" content="" />
            <meta property="og:url" content="https://www.shankariasacademy.com/upsc-digital-lead/" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
            <script>{`var s=document.createElement("script"); s.type="text/javascript"; s.async=true; s.src="https://widgets.in6.nopaperforms.com/emwgts.js"; document.body.appendChild(s); `}</script>
        </Head>
     



<section className={`${styles.bground}`}>
            <div className="container">
                <div className="row">
                   <div className="col-12 col-md-6 pt-4">
                        <div className="col-12 d-block d-md-none">
                            <Image loading="eager" placeholder="blur" src={SIALogo} className={`${styles.logoimg} img-fluid`} alt="shankar ias academy logo" title="Shankar IAS Academy"  width="100%" height="100%"/>
                        </div>
                        
                        <div className="col-12 ">
                                <Image loading="eager" placeholder="blur" src={JoinToday} className={`${styles.logoimg} img-fluid`} alt="shankar ias academy logo" title="Shankar IAS Academy"  width="100%" height="100%"/>
                                <Image loading="eager" placeholder="blur" src={Img1} className={`${styles.logoimg} img-fluid`} alt="shankar ias academy logo" title="Shankar IAS Academy" />
                                <div className="d-none d-md-block">  
                                <Image loading="eager" placeholder="blur" src={Img2} className={`${styles.logoimg} img-fluid`} alt="shankar ias academy logo" title="Shankar IAS Academy" />
                               </div>
                        </div>
                    </div> 

                    <div className="col-12 col-md-6 pt-4">

                        <div className="col-12 d-none d-md-block">
                        <Link href="https://www.shankariasacademy.com/" rel="noreferrer" target="_blank" ><Image loading="eager" placeholder="blur" src={SIALogo} className={`${styles.logoimg} img-fluid`} alt="shankar ias academy logo" title="Shankar IAS Academy"  width="100%" height="100%"/> </Link>
                        </div>    

                        <div className="col-12 pt-4">
                                                
                            <div className={`${styles.borderbox}`}>
                                <h2 className={`${styles.sectiontitle1} mb-0`}>Personal Info</h2>

                                
<div className={`${styles.coursesimg} mb-2`}>
  <div class="col-12 mt-4">
  
  <p className={`${styles.acheiverrank} text-center mb-0 `}>kindly fill out the form below. We will get in touch with you shortly.</p>
  <div class={`${styles.addmissionform} npf_wgts mt-2`} data-height="550px" data-w="3f4274baec4df825dd72c5ff92d085ff"> </div> 
  </div>
  </div>

                            </div>

                            <div className="d-block d-md-none">  
                                <Image loading="eager" placeholder="blur" src={Img2} className={`${styles.logoimg} img-fluid`} alt="shankar ias academy logo" title="Shankar IAS Academy" />
                            </div>

                        </div>
                    </div> 
                </div>
            </div>

</section>




    </>
  )
}

export default upsc_environmentbook
