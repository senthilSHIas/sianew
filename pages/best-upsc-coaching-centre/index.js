import Head from "next/head";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Link from "next/link";
import Image from "next/image";
import SIALogo from "../../assets/images/header/SIA Logo.png";
import JoinToday from "../../assets/images/header/Press-ad1.png";
import Img1 from "../../assets/images/header/result.png";
import Img2 from "../../assets/images/header/Text.png";
import check from "../../assets/images/upsc/check.png";
import hand from "../../assets/images/upsc/modalnew.png";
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
            <title>UPSC Admission Enquiry Form | Shankar IAS Academy</title>
            <meta name="title" content="UPSC Admission Enquiry Form | Shankar IAS Academy"/>
            <meta name="description" content="Looking for the Best UPSC Coaching Centre? Choose Shankar IAS Academy for expert faculty, proven strategies, and history of success in UPSC exams." />
            <link rel="canonical" href="https://www.shankariasacademy.com/best-upsc-coaching-centre/" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content="UPSC Admission Enquiry Form | Shankar IAS Academy" />
            <meta property="og:description" content="Looking for the Best UPSC Coaching Centre? Choose Shankar IAS Academy for expert faculty, proven strategies, and history of success in UPSC exams." />
            <meta property="og:url" content="https://www.shankariasacademy.com/best-upsc-coaching-centre/" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
            <script>{`var s=document.createElement("script"); s.type="text/javascript"; s.async=true; s.src="https://widgets.in6.nopaperforms.com/emwgts.js"; document.body.appendChild(s); `}</script>
        </Head>
        
<Navbar title="sch-test"/>



<section className={`${styles.bground}`}>
            <div className="container">
                <div className="row">
                   <div className="col-12 col-md-6 pt-4">
                        <div className="col-12 d-block d-md-none">
                            <Image loading="eager" placeholder="blur" src={SIALogo} className={`${styles.logoimg} img-fluid`} alt="shankar ias academy logo" title="Shankar IAS Academy"  width="100%" height="100%"/>
                        </div>
                        
                        <div className="col-12 ">
                        <Link href="https://www.shankariasacademy.com/" rel="noreferrer" target="_blank" ><Image loading="eager" placeholder="blur" src={JoinToday} className={`${styles.logoimg} img-fluid`} alt="shankar ias academy logo" title="Shankar IAS Academy"  width="100%" height="100%"/></Link>
                        <Link href="https://www.shankariasacademy.com/" rel="noreferrer" target="_blank" ><Image loading="eager" placeholder="blur" src={Img1} className={`${styles.logoimg} img-fluid`} alt="shankar ias academy logo" title="Shankar IAS Academy" /></Link>
                                <div className="d-none d-md-block">  
                                    <div className="row">  
                                      <h2 className={`${styles.h2title} p-2 mb-0`}>Why to Choose Shankar IAS Academy?</h2>
                                    <div className="col-12 col-md-6 ">
                                    <p className={`${styles.acheivername2} pt-4`}><Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid `} /> Trusted by 7+ State <br/>Governments in India</p>
                                        <p className={`${styles.acheivername2}  `}><Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid `} /> 20 Years of <br/> Industry Leadership</p>
                                        <p className={`${styles.acheivername2} `}><Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid `} /> Dedicated website and <br/> YouTupe channel for Current <br/>Affairs(Shankar IAS Parliament)</p>
                                    </div>
                                    <div className="col-12 col-md-6 ">
                                        <p className={`${styles.acheivername2} pt-4`}> <Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid `} />900+ Hours of <br/>Classroom  teaching and <br/>100+ Hours of individual <br/> Mendoring</p>
                                        <p className={`${styles.acheivername2} pt-2`}> <Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid `} />Faculty and mentors with an <br/> result-oriented approach who<br/>have appeared in UPSC <br/>interviews</p>
                                    </div>
                                  </div>
                               </div>
                        </div>

                        <div className="col-12 ">
                               
                                <div className="d-none d-md-block pb-4">  
                                    <div className="row">  
                                      <p className={`${styles.h3title} p-2 mb-0`}>Clear the Civil Services Exam with the Best UPSC Coaching Centre from <br/>Shankar IAS Academy</p>
                                    <div className="col-12 col-md-12 ">
                                    <p className={`${styles.acheivername2} pt-4`}><Image src={hand} alt="check" className={`${styles.handicon} img-fluid `} />Are you dreaming of acing the UPSC exam? Choose Shankar IAS Academy for the best UPSC online and offline coaching experience! Our student-centric approach ensures you receive top-notch coaching, from UPSC current affairs to interview guidance, with expert mentorship and comprehensive study materials.
                                    </p>
                                        <p className={`${styles.acheivername2}  `}><Image src={hand} alt="check" className={`${styles.handicon} img-fluid `} /> Join Shankar IAS Academy to excel in UPSC preparation-the leading IAS academy dedicated to your success.
                                        </p>
                                        <p className={`${styles.acheivername2} `}><Image src={hand} alt="check" className={`${styles.handicon} img-fluid `} />Start your journey with us today and turn your IAS goals into reality!</p>
                                        <p className="text-center"> <Link href="https://www.shankariasacademy.com/upsc-admission-anna-nagar/" target="_blank" ><button className={`${styles.normalbutton} `} type="submit">Learn More</button></Link></p>
                                    </div>
                                   
                                  </div>
                               </div>
                        </div>

                    </div> 

                    <div className="col-12 col-md-6 md-pt-4">

                        <div className="col-12 d-none d-md-block">
                       {/* <Link href="https://www.shankariasacademy.com/" rel="noreferrer" target="_blank" ><Image loading="eager" placeholder="blur" src={SIALogo} className={`${styles.logoimg} img-fluid`} alt="shankar ias academy logo" title="Shankar IAS Academy"  width="100%" height="100%"/> </Link> */}
                        </div>    

                        <div className="col-12 pt-4">
                                                
                            <div className={`${styles.borderbox}`}>
                                <h2 className={`${styles.sectiontitle1} mb-0`}>Personal Info</h2>

                                <div className={`${styles.coursesimg} mb-2`}>
  <div class="col-12 mt-4">
  
  <p className={`${styles.acheiverrank} text-center mb-0 `}>kindly fill out the form below. We will get in touch with you shortly.</p>
  <div class={`${styles.addmissionform} npf_wgts mt-2`} data-height="570px" data-w="3f4274baec4df825dd72c5ff92d085ff"> </div> 
  </div>
  </div>
                            </div>

                            <div className="d-block d-md-none pt-4">  
                            <h2 className={`${styles.h2title} p-2 mb-0`}>Why to Choose Shankar IAS Academy?</h2>
                            <div className="row p-4">  
                                     
                                    <div className="col-6 col-md-6 ">
                                    <p className={`${styles.acheiverrank2} pt-2`}><Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid`} /> Trusted by 7+ State <br/>Governments in India</p>
                                        <p className={`${styles.acheiverrank2}  `}><Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid `} /> 20 Years of <br/> Industry Leadership</p>
                                        <p className={`${styles.acheiverrank2} `}><Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid `} /> Dedicated website and <br/> YouTupe channel for Current <br/>Affairs(Shankar IAS Parliament)</p>
                                    </div>
                                    <div className="col-6 col-md-6 ">
                                        <p className={`${styles.acheiverrank2} pt-2`}> <Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid `} />900+ Hours of <br/>Classroom  teaching and <br/>100+ Hours of individual <br/> Mendoring</p>
                                        <p className={`${styles.acheiverrank2} pt-2`}> <Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid `} />Faculty and mentors with an <br/> result-oriented approach who<br/>have appeared in UPSC <br/>interviews</p>
                                    </div>
                                  </div>
                            </div>

                            <div className="col-12 ">
                               
                                <div className="d-block d-md-none pb-4">  
                                    <div className="row p-4">  
                                      <p className={`${styles.h3title} p-2 mb-0`}>Clear the Civil Services Exam with the Best UPSC Coaching Centre from Shankar IAS Academy</p>
                                    <div className="col-12 col-md-12 ">
                                    <p className={`${styles.acheivername2} pt-4`}><Image src={hand} alt="check" className={`${styles.handicon} img-fluid `} />Are you dreaming of acing the UPSC exam? Choose Shankar IAS Academy for the best UPSC online and offline coaching experience! Our student-centric approach ensures you receive top-notch coaching, from UPSC current affairs to interview guidance, with expert mentorship and comprehensive study materials.
                                    </p>
                                        <p className={`${styles.acheivername2}  `}><Image src={hand} alt="check" className={`${styles.handicon} img-fluid `} /> Join Shankar IAS Academy to excel in UPSC preparation—the leading IAS academy dedicated to your success.
                                        </p>
                                        <p className={`${styles.acheivername2} `}><Image src={hand} alt="check" className={`${styles.handicon} img-fluid `} />Start your journey with us today and turn your IAS goals into reality!</p>
                                        <p className="text-center"><Link href="https://www.shankariasacademy.com/upsc-admission-anna-nagar/" target="_blank" ><button className={`${styles.normalbutton} `} type="submit">Learn More</button></Link></p>
                                    </div>
                                   
                                  </div>
                               </div>
                        </div>

                        </div>
                    </div> 
                </div>
            </div>

</section>

<Footer />


    </>
  )
}

export default upsc_environmentbook
