import Image from "next/image";
import Head from "next/head";
import styles from "./two-year-upsc-program.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Sadhana_Form from "./two-year-upsc-program-form";
//import Interest from "../../components/might-be-interest";
import sadhanaimg from "../../assets/images/upsc/sadhana/Sadhana-webbanner.jpg";
import sadhanahead from "../../assets/images/upsc/sadhana/sadhana-header.jpg"
import Link from "next/link";

const Two_Year_Classroom_Programme = () => {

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
            <title>Two Year Classroom Programme - Shankar IAS Academy</title>
            <meta name="title" content="Two Year Classroom Programme - Shankar IAS Academy" />
            <meta name="description" content="" />
            <link rel="canonical" href="https://www.shankariasacademy.com/two-year-upsc-program/" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content="Two Year Classroom Programme - Shankar IAS Academy" />
            <meta property="og:description" content="" />
            <meta property="og:url" content="https://www.shankariasacademy.com/two-year-upsc-program/" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
        </Head>

        <Navbar title="upsc" />
        
        <div className="container">

            <div className="row">
            <div className="col pt-3 pt-md-4">
                <h1 className={`${styles.pagemaintitle}`}>Two Year Classroom Programme</h1>
            </div>
            </div>

            <div className="row">
            <div className="col pt-2 mb-3">
                <Image src={sadhanaimg} alt="Sadhana UPSC CSE 2025 two year classroom programme banner" title="Sadhana UPSC CSE 2027 two year classroom programme" className="img-fluid w-100"/>
            </div>
            </div>

        </div>
        
        <Sadhana_Form/>

        {/* table */}
            <div className="container">
                <div className="row pt-3 prelimstable">
                    <div className="col">
                    <div className={`${styles.tablescroll}`}>
                    <Image src={sadhanahead} alt="Sadhana table head" title="Sadhana UPSC CSE 2027 two year classroom programme" className="img-fluid h-100"/>
                            
                            <div className="d-none d-lg-block d-md-block">
                                <table class="table">
                            
                                <thead class="table" style={{backgroundColor:"#818C98"}}>
                                    <tr>
                                        <td className={`${styles.tableheading}`}>Center<br/></td>
                                        <td className={`${styles.tableheading}`}>Starts on<br/></td>
                                        <td className={`${styles.tableheading}`}>Timing<br/></td>
                                        <td className={`${styles.tableheading}`}>Schedule<br/></td>
                                        <td className={`${styles.tableheading}`}>Admission<br/></td>
                                    </tr>
                            </thead>
                            <tbody>

                                <tr className="pt-2">
                                        <td className={`${styles.tablepara}`}>Chennai<br/>(Weekend )</td>
                                        <td className={`${styles.tablepara}`}>From 9th Aug  2025</td>  
                                        <td className={`${styles.tablepara}`}>02-00 pm to 07-30 pm </td>
                                        <td><Link href="#" target="_blank" className={`${styles.paybill}`}>Update Soon</Link> </td>   {/*<br/><br/><Link href="#" target="_blank" className={`${styles.paybill}`}>Update Soon</Link>*/}
                                        <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                    </tr>
                                    
                                    {/* <tr className="pt-2">
                                        <td className={`${styles.tablepara}`}>Chennai<br/>(Regular)</td>
                                        <td className={`${styles.tablepara}`}>From 30th Dec  2024</td>  
                                        <td className={`${styles.tablepara}`}>08-00 am to 10-30 am </td>
                                        <td><Link href="https://www.shankariasacademy.com/pdf/upsc_sadhana/Sadhana-Brochure.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link> </td>   <br/><br/><Link href="#" target="_blank" className={`${styles.paybill}`}>Update Soon</Link>
                                        <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                    </tr>
                                   
                        
                                    <tr className="pt-2">
                                        <td className={`${styles.tablepara}`}>Chennai<br/>(Regular)</td>
                                        <td className={`${styles.tablepara}`}>From 15th Nov  2024</td>  
                                        <td className={`${styles.tablepara}`}>08-00 am to 10-30 am </td>
                                        <td><Link href="https://www.shankariasacademy.com/pdf/upsc_sadhana/Sadhana-Brochure.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link> </td>  <br/><br/><Link href="#" target="_blank" className={`${styles.paybill}`}>Update Soon</Link>
                                        <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                    </tr>
                        

                                    <tr className="pt-2">
                                        <td className={`${styles.tablepara}`}>Chennai<br/>(Regular)</td>
                                        <td className={`${styles.tablepara}`}>From 12th Oct  2024</td>  
                                        <td className={`${styles.tablepara}`}>05-30 pm to 08-00 pm </td>
                                        <td><Link href="https://www.shankariasacademy.com/pdf/upsc_sadhana/Sadhana-Brochure.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link> </td>   <br/><br/><Link href="#" target="_blank" className={`${styles.paybill}`}>Update Soon</Link>
                                        <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                    </tr> */}

                                     

                                  {/*  <tr className="pt-2">
                                        <td className={`${styles.tablepara}`}>Coimbatore<br/>(Weekend)</td>
                                        <td className={`${styles.tablepara}`}>From 15th Aug  2024</td>
                                        <td className={`${styles.tablepara}`}>Update Soon</td>
                                        <td><Link href="#   " target="_blank" className={`${styles.paybill}`}>Update Soon</Link></td>
                                        <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                    </tr>

                                     <tr className="pt-2">
                                        <td className={`${styles.tablepara}`}>CSAT Batch</td>
                                        <td className={`${styles.tablepara}`}>January 2025 - After Pongal </td>
                                        <td className={`${styles.tablepara}`}></td>
                                        <td><Link href="#" target="_blank" className={`${styles.paybill}`}></Link></td>
                                        <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ></Link></td>
                                    </tr> */}
                                    
                                
                                </tbody>
                        </table>
                        </div>

                        {/* mobile view table*/}
    <div className="container d-lg-none">
        <div className="col-12 col-xl-12 ">   
           <div className="row">
              <div class=" col-12  col-xl-12 d-block d-md-none">

                <div className="row border-bottom pt-3 ">
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Center</b></div>
                    <div class="col-6 pt-3 col-md-3">Chennai <br/>(Weekend )</div>
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Starts on</b></div>
                    <div class="col-6 pt-3 col-md-3">From 9th Aug 2025</div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Timing</b></div>
                    <div class="col-6 pt-3 col-md-3">02-00 pm to 07-30 pm</div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="#" target="_blank" className={`${styles.paybill}`}>Update Soon</Link></b></div>

                    <div class="col-6 pt-3  d-block d-md-none"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/"target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div> 

              {/* <div className="row border-bottom pt-3 ">
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Center</b></div>
                    <div class="col-6 pt-3 col-md-3">Chennai <br/>(Regular)</div>
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Starts on</b></div>
                    <div class="col-6 pt-3 col-md-3">From 30th Dec 2024</div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Timing</b></div>
                    <div class="col-6 pt-3 col-md-3"> 08-00 am to 10-30 am </div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="#" target="_blank" className={`${styles.paybill}`}>Update Soon</Link></b></div>

                    <div class="col-6 pt-3  d-block d-md-none"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/"target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div> 

              <div className="row border-bottom pt-3 ">
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Center</b></div>
                    <div class="col-6 pt-3 col-md-3">Chennai <br/>(Regular)</div>
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Starts on</b></div>
                    <div class="col-6 pt-3 col-md-3">From 15th Nov 2024</div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Timing</b></div>
                    <div class="col-6 pt-3 col-md-3"> 08-00 am to 10-30 am </div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="https://www.shankariasacademy.com/pdf/upsc_sadhana/Sadhana-Brochure-Nov-AnnaNagar.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>

                    <div class="col-6 pt-3  d-block d-md-none"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/"target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div>  */}
{/* 
                <div className="row border-bottom pt-3 ">
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Center</b></div>
                    <div class="col-6 pt-3 col-md-3">Chennai <br/>(Regular)</div>
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Starts on</b></div>
                    <div class="col-6 pt-3 col-md-3">From  12th Oct 2024  </div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Timing</b></div>
                    <div class="col-6 pt-3 col-md-3"> 05-30 pm to 08-00 pm </div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="https://www.shankariasacademy.com/pdf/upsc_sadhana/Sadhana-Brochure-Oct-2026.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>

                    <div class="col-6 pt-3  d-block d-md-none"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/"target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div> 


                


                
                <div className="row border-bottom pt-3 ">
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Center</b></div>
                    <div class="col-6 pt-3 col-md-3">Delhi <br/>(Regular)</div>
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Starts on</b></div>
                    <div class="col-6 pt-3 col-md-3">From  21st  Oct 2024</div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Timing</b></div>
                    <div class="col-6 pt-3 col-md-3"> 	05-00 pm to 07-30 pm </div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="https://www.shankariasacademy.com/pdf/upsc_sadhana/Sadhana-Brochure-Oct-2026.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>

                    <div class="col-6 pt-3  d-block d-md-none"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/"target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div> 


                <div className="row border-bottom pt-3 ">
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Center</b></div>
                    <div class="col-6 pt-3 col-md-3">Coimbatore <br/>(Weekend)</div>
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Starts on</b></div>
                    <div class="col-6 pt-3 col-md-3">From 15th Aug 2024</div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="#" target="_blank" className={`${styles.paybill}`}>Update Soon</Link></b></div>

                    <div class="col-6 pt-3  d-block d-md-none"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/"target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div>  */}

                {/* <div className="row border-bottom pt-3 ">
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Center</b></div>
                    <div class="col-6 pt-3 col-md-3">CSAT Batch</div>
                    
                    <div class="col-6 pt-3 d-block d-md-none"><b>Starts on</b></div>
                    <div class="col-6 pt-3 col-md-3">January 2025 - After Pongal</div>

                    <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="#" target="_blank" className={`${styles.paybill}`}>Update Soon</Link></b></div>

                </div>  */}




           </div>
        </div>
       </div>
    </div>

                    </div>
                    </div>
                </div>
            </div> 


        <br/>
        <br/>
        <br/>
        {/* <Interest /> */}
        <Footer />                      
        </>
    )
}
export default Two_Year_Classroom_Programme
