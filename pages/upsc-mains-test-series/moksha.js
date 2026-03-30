import Image from "next/image";
import React from "react";
import styles from "./upsc-mains-test-series-2023.module.css";
import Link from "next/link";

import SATENDER from "../../assets/images/upsc/Toppers/AIR-318-SATYENDRA.png"; 
import SIVACHANDRAN from "../../assets/images/upsc/Toppers/AIR-23-SIVACHANDRAN.jpg"; 
import MONICA from "../../assets/images/upsc/Toppers/AIR-39-MONICA-R.jpg";
import PAVITHRA from "../../assets/images/upsc/Toppers/AIR-42-PAVITHRA.jpg";
import NANDANAA from "../../assets/images/upsc/Toppers/AIR-47-NANDANAA.jpg";
import MEGHNA from "../../assets/images/upsc/Toppers/AIR-79-MEGHNA-CHAKRAVORTY.jpg";
import ESHANI from "../../assets/images/upsc/Toppers/AIR-106-ESHANI-ANAND.jpg";
 import SARANYA from "../../assets/images/upsc/Toppers/AIR-125-SARANYA.jpg";
import KRISHNA from "../../assets/images/upsc/Toppers/AIR-139-Krishna.jpg";
import PRANAV from "../../assets/images/upsc/Toppers/AIR-150-PRANAV-JAIN.jpg";
import RAJATH from "../../assets/images/upsc/Toppers/AIR-169-RAJATH.jpg";
import APSARA from "../../assets/images/upsc/Toppers/AIR-192-APSARA-N.jpg";
import AKSHAY from "../../assets/images/upsc/Toppers/AIR-246-AKSHAY-DILEEP.jpg";
import DINESH from "../../assets/images/upsc/Toppers/AIR-265-VISHNOI-DINESH-HAPURAM.jpg";
import SANJAY from "../../assets/images/upsc/Toppers/AIR-268-SANJAY-SRINIVASAN.jpg";
import SAIKIRAN from "../../assets/images/upsc/Toppers/AIR-298-SAI-KIRAN.jpg";



const UPSC_Main_Test_Series_2023 = () => {

    return (
        <>

      {/*  <div className="container pt-3 pt-md-4">
            <div className="row">
            
            <div className="col-lg-8 col-12">
            <Link href="/upsc-mains-test-series/#gsttestseries"><button className={`${styles.normalbutton2} mt-2 mt-md-0`} type="submit">Mains Test Series centre @ Hyderabad</button></Link>
            </div>
            <div className="col-lg-4 text-lg-end col-12 pt-lg-0 pt-md-3">
            <Link href="https://www.youtube.com/watch?v=zb1NHnxZ-VI" target="_blank"><button className={`${styles.normalbutton2} mt-2 mt-md-0`} type="submit">Why aspirants Choose us </button></Link>
            </div>
                <div className="col pt-3">
                <h2 className={`${styles.sectiontitle1} mb-0 py-3`}>Why Moksha?</h2>
                    <div class="accordion" id="accordionExample">

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="headingOne">
                            <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                            <p className={`${styles.acheiverrank2} mb-0`}>Step-by-step Preparation</p>
                            </button>
                            </h2>
                            <div id="collapseOne" class="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                            <div class="accordion-body">
                                <p className={`${styles.acheiverrank}`}>Linear scheduling of tests ensure that you can plan and build your mains preparation effectively.</p>
                            </div>
                            </div>
                        </div>

                        <br/>

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="headingTwo">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                            <p className={`${styles.acheiverrank2} mb-0`}>Structure / Design</p>
                            </button>
                            </h2>
                            <div id="collapseTwo" class="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                            <div class="accordion-body">
                            <p className={`${styles.acheiverrank}`}>PRE and POST Test value additions ensure that you can improve your performance gradually.</p>
                            <div className="row">
                                <div className="col-xl-2 col-lg-3 col-md-4 col-12 py-xl-2 pt-3">
                                    <div className="p-4 h-100" style={{background: '#F4F6F8 0% 0% no-repeat padding-box', border: '1px solid #D9DFE6',opacity: '1'}}>
                                        <p className={`${styles.acheiverrank3} text-center mb-0`}>Orientation</p>
                                        <p className={`${styles.acheiverrank} text-center mb-0`}>WHAT to study? HOW to study? From WHERE to study?</p>
                                    </div>
                                </div>
                                <div className="col-xl-2 col-lg-3 col-md-4 col-12 py-xl-2 pt-3">
                                    <div className="p-4 h-100" style={{background: '#F4F6F8 0% 0% no-repeat padding-box', border: '1px solid #D9DFE6',opacity: '1'}}>
                                        <p className={`${styles.acheiverrank3} text-center mb-0`}>Test</p>
                                        <p className={`${styles.acheiverrank} text-center mb-0`}>Apply & test your preparation level</p>
                                    </div>
                                </div>
                                <div className="col-xl-2 col-lg-3 col-md-4 col-12 py-xl-2 pt-3">
                                    <div className="p-4 h-100" style={{background: '#F4F6F8 0% 0% no-repeat padding-box', border: '1px solid #D9DFE6',opacity: '1'}}>
                                        <p className={`${styles.acheiverrank3} text-center mb-0`}>Discussions</p>
                                        <p className={`${styles.acheiverrank} text-center mb-0`}>Understand the question paper & its expectations</p>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-3 col-md-4 col-12 py-xl-2 pt-3">
                                    <div className="p-4 h-100" style={{background: '#F4F6F8 0% 0% no-repeat padding-box', border: '1px solid #D9DFE6',opacity: '1'}}>
                                        <p className={`${styles.acheiverrank3} text-center mb-0`}>Analysis</p>
                                        <p className={`${styles.acheiverrank} text-center mb-0`}>WHAT you got right?<br/>WHAT went wrong?<br/>WHERE to improve?<br/>HOW much to improve?</p>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-3 col-md-4 col-12 py-xl-2 pt-3">
                                    <div className="p-4 h-100" style={{background: '#F4F6F8 0% 0% no-repeat padding-box', border: '1px solid #D9DFE6',opacity: '1'}}>
                                        <p className={`${styles.acheiverrank3} text-center mb-0`}>Feedback | Mentorship</p>
                                        <p className={`${styles.acheiverrank} text-center mb-0`}>(In-person | Online)<br/>HOW to improve?<br/>Evaluation 7 to 10 days</p>
                                    </div>
                                </div>
                            </div>
                            </div>
                            </div>
                        </div>

                        <br/>

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="headingThree">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                            <p className={`${styles.acheiverrank2} mb-0`}>Simulation</p>
                            </button>
                            </h2>
                            <div id="collapseThree" class="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                            <div class="accordion-body">
                            <p className={`${styles.acheiverrank}`}>Closest possible simulation of UPSC Mains question evaluation standards to help you get exam-like experience.</p>
                            </div>
                            </div>
                        </div>

                        <br/>

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="headingFour">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                            <p className={`${styles.acheiverrank2} mb-0`}>Pedagogy</p>
                            </button>
                            </h2>
                            <div id="collapseFour" class="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
                            <div class="accordion-body">
                            <p className={`${styles.acheiverrank}`}>One of the best Mains Test Series team in India to guide you !</p>
                            <div className="row">
                               <div className="col-xl-2 col-lg-3 col-md-4 col-12 py-xl-2 pt-3">
                                    <div className="p-4 h-100" style={{background: '#BAE5F8 0% 0% no-repeat padding-box', opacity: '1'}}>
                                        <p className={`${styles.acheiverrank2} text-center mb-0`}>Senior Faculty</p>
                                        <Link href="/faculty-list" className={`${styles.paybill} d-flex justify-content-center`}>Click Here</Link>
                                    </div>
                                </div>
                                <div className="col-xl-2 col-lg-3 col-md-4 col-12 py-xl-2 pt-3">
                                    <div className="p-4 h-100" style={{background: '#B4DED3 0% 0% no-repeat padding-box', opacity: '1'}}>
                                        <p className={`${styles.acheiverrank2} text-center mb-0`}>CSE Toppers</p>
                                        <Link href="/successful-candidates" className={`${styles.paybill} d-flex justify-content-center`}>Click Here</Link>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-3 col-md-4 col-12 py-xl-2 pt-3">
                                    <div className="p-4 h-100" style={{background: '#D6E8BC 0% 0% no-repeat padding-box', opacity: '1'}}>
                                        <p className={`${styles.acheiverrank2} text-center`}>Experienced Mentors</p>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-3 col-md-4 col-12 py-xl-2 pt-3">
                                    <div className="p-4 h-100" style={{background: '#FEEABD 0% 0% no-repeat padding-box', opacity: '1'}}>
                                        <p className={`${styles.acheiverrank2} text-center`}>Subject Matter Experts</p>
                                    </div>
                                </div>
                            </div>
                            </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
    </div> */}
       
        <div className="container pt-2 pt-lg-3 mb-4 mb-md-5">
            <div className="row" >
                    <h2 className={`${styles.sectiontitle1} mb-0 py-3`}>Our Mains Toppers 2024</h2>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={SIVACHANDRAN} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> B SIVACHANDRAN</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 23 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}>SIA Mains- Naan Mudhalvan</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={MONICA} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}>R MONICA</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 39 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}>SIA Mains- Naan Mudhalvan</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={PAVITHRA} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}>P PAVITHRA </p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 42 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> Moksha Freshers GSPCM</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={NANDANAA} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}>NANDANAA G P</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 47 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> Moksha AIMT</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={MEGHNA} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> MEGHNA CHAKRAVORTY</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 79 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> Moksha Veterans</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={ESHANI} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> ESHANI ANAND</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 106 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> Moksha GSPCM</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={SARANYA} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}>SARANYA S</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 125 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> SIA Mains- Naan Mudhalvan </p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={KRISHNA} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> KRISHNA C</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 139 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> Moksha Veterans</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={PRANAV} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}>PRANAV JAIN</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 150 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> Moksha AIMT</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={RAJATH} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> RAJATH R</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 169 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> Moksha Veterans</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={APSARA} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> APSARA N</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 192 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> SIA Mains- Naan Mudhalvan </p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={AKSHAY} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> AKSHAY DILEEP</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 246 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> Moksha Veterans</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={DINESH} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> VISHNOI DINESH HAPURAM</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 265 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> Moksha Veterans</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={SANJAY} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> SANJAY SRINIVASAN R</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 268 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> SIA Mains- Naan Mudhalvan </p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={SAIKIRAN} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> S SAIKIRAN</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 298 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}> Moksha Freshers GSPCM</p>  
                        </div>
                    </div>

                    <div className="col-12  col-md-3 text-center py-xl-2 pt-3 pt-md-3">
                        <div className="h-100 pt-3 pb-3 " style={{background: '#E8FEFE  0% 0% no-repeat padding-box', opacity: '1' }}>
                            <div className={`${ styles.toppersupsc}`}> 
                              <Image src={SATENDER} className="img-fluid" alt="Upsc_toppers" title="Upsc_toppers" />
                            </div>
                            <span1 className={`${ styles.medalicon}`}></span1>
                                <p className={`${styles.acheivername} text-center mb-0`}> SATENDER SINGH</p>
                                <p className={`${styles.acheiverrank} text-center mb-0`}>AIR - 318 (2024)</p>
                                <p className={`${styles.acheivername} text-center mb-0 `}>Moksha Veterans</p>  
                        </div>
                    </div>

                    <div className=""style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <a href="https://www.shankariasacademy.com/our-achievers/" target="_blank" className={`${styles.more}  `}>& more ...</a>
                    </div>



            </div>    
        </div>
    
        </>
    )
}
export default UPSC_Main_Test_Series_2023;
