import React from 'react'
import Image from "next/image";
import Head from "next/head";
import styles from "../sch-test/delhi-prefit.module.css";
//import csatWebBanner from "../../assets/images/slider/Perlims-mock-test-web-banner22.webp";
//import csatMobBanner from "../../assets/images/slider/mob-banner/Prelims-Web-mobile22.webp";
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { useState,useEffect } from 'react';
import Form from "./form";
import {useRouter} from 'next/router';

const allIndiaPrelimsMockTestSeries = () => {

    const feestructure = [
        { date: "Essay", cont: "06.09.2024", cont1: "09:00 am to 12:00 pm" },
        { date: "GS Paper I", cont: "08.09.2024", cont1: "09:00 am to 12:00 pm" },
        { date: "GS Paper II", cont: "08.09.2024", cont1: "02:00 pm to 05:00 pm" }
      ]
    
      const feestructure2 = [
        { date: "GS Paper III", cont: "09.09.2024", cont1: "09:00 am to 12:00 pm" },
        { date: "GS Paper IV", cont: "09.09.2024", cont1:  "02:00 pm to 05:00 pm" }
      ]
    
      const feestructure3 = [
        { date: "Compulsory English", cont1: "11.09.2024", cont2: "09:00 am to 12:00 pm" },
        { date: "Regional language", cont1: "11.09.2024", cont2: "02:00 pm to 05:00 pm" }
      ]

      const feestructure4 = [
        { date: "Optional paper 1", cont1: "12.09.2024", cont2: "09:00 am to 12:00 pm" },
        { date: "Optional paper 2", cont1: "12.09.2024", cont2: "02:00 pm to 05:00 pm" }
      ]

      const jsonLd ={
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "SIA All India Prelims Mock Test: Your Gateway to Success",
        "url": "https://www.shankariasacademy.com/sia-all-india-prelims-mock-test/",
        "Image":
        "https://www.shankariasacademy.com/_next/static/media/Perlims-mock-test-web-banner.b13fa9c8.jpg",
        "description": "Excel in SIA All India Prelims Mock Test. Practice efficiently, master strategies, and face the exam confidently. Your success starts here!"
      }
      //const [linkType, setLinkType] = useState(null);

      //const router = useRouter();
     // const { query } = router;
      //const parameter1 = query.MobileNo;

//   useEffect(() => {
//     const checkVisibility = () => {
//       const now = new Date();
//       const options = { timeZone: 'Asia/Kolkata', hour12: false, hour: 'numeric', minute: 'numeric', weekday: 'short' };
//       const formatter = new Intl.DateTimeFormat('en-US', options);
//       const parts = formatter.formatToParts(now);
//       const day = parts.find(part => part.type === 'weekday').value;
//       const hours = parseInt(parts.find(part => part.type === 'hour').value, 10);
//       const minutes = parseInt(parts.find(part => part.type === 'minute').value, 10);
//       const isSunday = day === 'Sun';
//       const afterStart = hours > 8 || (hours === 8 && minutes >= 15);
//       const beforeNoon = hours < 17;
//       //const afterNoon = hours >= 13 && hours < 17;
//       const afterEvening = hours >= 17;
//       const isMondayToSaturday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri','Sat'].includes(day);

//       if (isSunday && afterStart && beforeNoon) {
//         setLinkType('morning');
//       } else if (isSunday && afterEvening) {
//         setLinkType('evening');
//       }
//       else if (isMondayToSaturday || (isSunday && hours >= 17)) {
//         setLinkType('evening');
//       } 
//       else {
//         setLinkType(null);
//       }
//     };

//     // Check immediately and then every minute
//     checkVisibility();
//     const interval = setInterval(checkVisibility, 60000);

//     // Cleanup interval on component unmount
//     return () => clearInterval(interval);
//   }, []);
  return (
        <>

            <Head>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd,null, "\t") .replaceAll("],\n\t\"", "],\n\n\t\"") }} />
                <meta charset="UTF-8" />
                
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="robots" content="noodp,noydir" />
                <meta name="robots" content="index,follow" />
                <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
                <meta property="article:publisher" content="https://www.facebook.com/shankariasacademy" />
                <meta property="article:modified_time" content="2024-01-25T05:43:44+00:00" />
                <title>SIA All India Mains Mock Test: Your Gateway to Success</title>
                <meta name="title" content="SIA All India Mains Mock Test: Your Gateway to Success" />
                <meta name="description" content="Excel in SIA All India Mains Mock Test. Practice efficiently, master strategies, and face the exam confidently. Your success starts here!" />
				<meta name="keywords" content="Free All India Mains Mock Test , All India Mains Mock Test, UPSC All India Mains Mock Test ,All India Open Mock Test ,UPSC Mock Test ,Mains Mock Test ,Mock Test for UPSC Free, Free Mock Test for UPSC Mains, UPSC Mains Mock Test Free" />
                <link rel="canonical" href="https://www.shankariasacademy.com/sia-all-india-mains-mock-test/" />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="SIA All India Mains Mock Test: Your Gateway to Success" />
                <meta property="og:description" content="Excel in SIA All India Prelims Mock Test. Practice efficiently, master strategies, and face the exam confidently. Your success starts here!" />
                <meta property="og:url" content="https://www.shankariasacademy.com/sia-all-india-mains-mock-test/" />
                <meta property="og:site_name" content="Shankar IAS Academy" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@shankarias" />
            </Head>

            <Navbar title="sch-test"/>

            <div className="container">
                <div className='row'>
                    <div className='col'>
                       <h1 className={`${styles.pagemaintitle}`}>SIA  All  India Mains Mock Test 2024</h1>
                    </div>
                </div>
              {/*  <div className='row pt-4 d-none d-md-block'>
                    <div className='col'>
                        <Image src={csatWebBanner} className="img-fluid w-100" alt="Free All India Mains Mock Test" title="Free All India Mains Mock Test" />
                    </div>
                </div>
                <div className='row pt-4 d-block d-md-none'>
                    <div className='col'>
                        <Image src={csatMobBanner} className="img-fluid w-100" alt="Free All India Mains Mock Test" title="Free All India Mains Mock Test" />
                    </div>
                </div> */}
            </div>

            

           <Form /> 
   <div className="container-fluid" style={{background: '#F4F6F8'}}>
       {/*  <div className="container">
           
        {
    <div className="col-12 text-center pt-4 pb-4 ">
      <h3>UPSC 2024- All India Mock Test III - Result (Included Meghalaya)</h3>
      <span className="d-block pt-3"><i class="bi bi-arrow-right-circle-fill" style={{color:"rgb(219, 27, 13)",fontSize:"24px"}}></i> <a  className='text-danger' target='_blank' href="https://www.shankariasacademy.com/pdf/upsc-mock-test/All%20in%20India%20Mock%20Test%203%20-%20GS%20ALL_compressed.pdf">SIA - ALL INDIA MOCK TEST III - GS - I - Result</a><br /></span>
      <span className="d-block pt-2 "><i class="bi bi-arrow-right-circle-fill" style={{color:" rgb(219, 27, 13)",fontSize:"24px"}}></i> <a className='text-danger' target='_blank' href="https://www.shankariasacademy.com/pdf/upsc-mock-test/All%20in%20India%20Mock%20Test%203%20-%20CSAT%20ALL_compressed.pdf"> SIA - ALL INDIA MOCK TEST III - GS - II - Result</a></span>
   </div>
   
   }
 
   {
    <div className="col-12 text-center pt-4 pb-4 ">
      <h3>UPSC 2024- All India Mock Test III - Answer key</h3>
      <span className="d-block pt-3"><i class="bi bi-arrow-right-circle-fill" style={{color:"rgb(219, 27, 13)",fontSize:"24px"}}></i> <a  className='text-danger' target='_blank' href="https://shankariasacademy.in-maa-1.linodeobjects.com/upsc/SIA-GS-ALL-INDIA-MOCK-TEST%20III-EXPLANATION.pdf">SIA - ALL INDIA MOCK TEST III - GS - I - ANSWER KEY</a><br /></span>
      <span className="d-block pt-2 "><i class="bi bi-arrow-right-circle-fill" style={{color:" rgb(219, 27, 13)",fontSize:"24px"}}></i> <a className='text-danger' target='_blank' href="https://shankariasacademy.in-maa-1.linodeobjects.com/upsc/CSAT-AL-%20INDIA-MOCK-TEST3%20%20EXPLANATION.pdf"> SIA - ALL INDIA MOCK TEST III - GS - II - ANSWER KEY</a></span>
   </div>
   
   }   
     
            </div>*/}
            <div className="container">
         
               {/* <div className='text-center mt-2 mb-2 text-danger h3'>Registration Closed</div> */}
                <div className="py-2">
                <div className="row">
                    <h2 className={`${styles.sectiontitle} pt-3`}>Schedule Details</h2>
                    <div className="col-xl-3 col-lg-6 mb-3 mb-md-4 col-12">
                    <div className={`${styles.facultyborder4} p-3`}>
                        <p className={`${styles.sectionsubtitle} mb-2 mx-3`}>Mock Test 1</p>
                    </div>

                    <div className="pt-3">
                        <div className="row mx-auto">
                        <div className="col ps-0">
                        <div className="table-responsive text-nowrap">
                            <table className="table">
                            <tbody>
                                {feestructure.map((item, index) => (
                                <tr key={index}>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.date}</td>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.cont}</td>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.cont1}</td>
                                </tr>
                                ))}
                            </tbody>
                            </table>
                        </div>
                        </div>
                        </div>
                    </div>



                    </div>

                    <div className="col-xl-3 col-lg-6 mb-3 mb-md-4 col-12">
                    <div className={`${styles.facultyborder4} p-3`}>
                        <p className={`${styles.sectionsubtitle} mb-2 mx-3`}>Mock Test 2</p>
                    </div>

                    <div className="pt-3">
                        <div className="row mx-auto">
                        <div className="col ps-0">
                        <div className="table-responsive text-nowrap">
                            <table className="table">
                            <tbody>
                                {feestructure2.map((item, index) => (
                                <tr key={index}>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.date}</td>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.cont}</td>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.cont1}</td>
                                </tr>
                                ))}
                            </tbody>
                            </table>
                        </div>
                        </div>
                        </div>
                    </div>

                    </div>

                    <div className="col-xl-3 col-lg-6 mb-3 mb-md-4 col-12">
                    <div className={`${styles.facultyborder4}`}>
                        <div className="p-3">
                        <p className={`${styles.sectionsubtitle} mb-2 mx-3`}>Mock Test 3</p>
                        </div>
                    </div>

                    <div className="pt-3">
                        <div className="row mx-auto">
                        <div className="col ps-0 ps-xl-0 p-xl-0">
                            <div className="table-responsive text-nowrap">
                            <table className="table">
                                <tbody>
                                {feestructure3.map((item, index) => (
                                    <tr key={index}>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.date}</td>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.cont1}</td>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.cont2}</td>
                                    </tr>
                                ))}
                                <tr>
                                </tr>
                                </tbody>
                            </table>
                            </div>
                        </div>
                        </div>
                    </div>

                    </div>

                    <div className="col-xl-3 col-lg-6 mb-3 mb-md-4 col-12">
                    <div className={`${styles.facultyborder4}`}>
                        <div className="p-3">
                        <p className={`${styles.sectionsubtitle} mb-2 mx-3`}>Mock Test 4</p>
                        </div>
                    </div>

                    <div className="pt-3">
                        <div className="row mx-auto">
                        <div className="col ps-0 ps-xl-0 p-xl-0">
                            <div className="table-responsive text-nowrap">
                            <table className="table">
                                <tbody>
                                {feestructure4.map((item, index) => (
                                    <tr key={index}>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.date}</td>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.cont1}</td>
                                    <td className={`${styles.classacheiverrank} mb-0`}>{item.cont2}</td>
                                    </tr>
                                ))}
                                <tr>
                                </tr>
                                </tbody>
                            </table>
                            </div>
                        </div>
                        </div>
                    </div>

                    </div>
                </div>

                </div>
            </div>
        </div>

   {/*BranchAddress */} 

     {/*   <section className="pt-md-3 pt-lg-4" style={{ background: '#E2F6FF 0% 0% no-repeat padding-box' }}>
        <div className="container"> 
      
            <div className={`${styles.head}  pt-2 pb-2`}>
        <h3>All India Mock Test - Venue</h3>
      </div>
     
        <div className="row">
          <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox} h-100 `}>
               <div className="row pt-3 pb-3">
                    <div className= {`${styles.addbox} px-4 pt-2`}>
                     <span>CHENNAI - ANNA NAGAR</span>
                      <p >Door No 18, Old plot No 109, New plot No 259, AL Block, 4th Avenue, Shanthi Colony, Anna Nagar, Chennai-600040. <br/>76677 66266</p>
                  </div>

                  <div className={`${styles.addbox} px-4 pt-2`} >
                  <span>SHRI KRISHNASWAMY COLLEGE FOR WOMEN</span>
                      <p>48, 4th Street, AC Block, Anna Nagar, Chennai–600040</p>
                  </div>
              </div>
         </div>
     </div>

     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox}  `}>
               <div className="row pt-3 pb-3">
                  <div className={`${styles.addbox} px-4 pt-2`} >
                  <span>CHENNAI - ADYAR </span>
                      <p >No-2/23, 3rd Cross Street, Padmanabhanagar, Adyar, Chennai-600 020. <br/>90252 78278</p>
                  </div>

              </div>
         </div>
     </div>

     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox} h-100 `}>
               <div className="row pt-3 pb-3">
                    <div className= {`${styles.addbox} px-4 pt-2`}>
                     <span>BENGALURU</span>
                      <p >No-34, 2nd stage, Basaveshwara HBCS layout, Chandra layout bus stand road, Bengaluru, Karnataka-560040.<br/>Landmark : Opposite to Karur Vysya Bank <br/>72593 23266</p>
                  </div>

                  <div className={`${styles.addbox} px-4 pt-2`} >
                  <span>St. Antony's Church School</span>
                      <p >12th Cross Chandra Layout, St. Anthony's Church Compound Gangagondanahalli, Attiguppe, Bengaluru, <br/>Karnataka 560039 <br/>72593 23266</p>
                  </div>
              </div>
         </div>
     </div>

     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox}  h-90  `}>
               <div className="row pt-3 pb-3">
                  <div className={`${styles.addbox} px-4 pt-2`}>
                  <span>DELHI  </span>
                      <p >Upper Ground Floor, 25, Pusa Road,<br/>Delhi-110060. <br/>88991 80180</p>
                  </div>
                 
                  <div className={`${styles.addbox} px-4 pt-2`} >
                  <span>JVSD GIRLS SR SECONDARY SCHOOL </span>
                      <p >D2 Link Road Karol Bagh NEW DELHI -110005.</p>
                  </div>

              </div>
         </div>
     </div>

    

     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox}  h-100 `}>
               <div className="row pt-3 pb-3">
                  <div className={`${styles.addbox} px-4 pt-2`} >
                  <span>THIRUVANANTHAPURAM</span>
                      <p >2nd floor, Condor Plaza, TC 2/2421, Pattom Palace P.O., Thiruvananthapuram. <br/>Kerala-695 004.<br/>79949 36555</p>
                  </div>

              </div>
         </div>
     </div>

     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox} h-100 `}>
               <div className="row pt-3 pb-3">
                  <div className={`${styles.addbox} px-4 pt-2`} >
                  <span>HYDERABAD</span>
                      <p >4th floor, Pasham Amrutha Ram Residency, Municipal No :1-2-234/13/46/4, Near bake zone bakery, Domalguda, Arvind nagar, Himayathnagar, Hyderabad <br/>Telangana – 500029<br/>83091 25825</p>
                  </div>

              </div>
         </div>
     </div>

     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox} h-100 `}>
               <div className="row pt-3 pb-3">
                  <div className={`${styles.addbox} px-4 pt-2`} >
                  <span>AHEMEDABAD </span>
                      <p >Aarya IAS Academy Target with Bhavik Maru 407 - 403 Aeon Complex, Nr. Vijay Char rasta Opp. ADC Bank, Memnagar, Navrangpura,<br/>Ahmedabad, Gujarat 380009<br/>8225929292</p>
                  </div>

              </div>
         </div>
     </div>
    
     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox} h-100 `}>
               <div className="row pt-3 pb-3">
                    <div className= {`${styles.addbox} px-4 pt-2`}>
                     <span>Kolkata</span>
                      <p >Satyendranath Tagore Civil Services Study Centre (SNTCSSC),Netaji Subhas Administrative Training Institute<br/>(NSATI),Government of West Bengal,FC-Block, Salt Lake City,Sector-3,<br/>Kolkata-700106, West Bengal.</p>
                  </div>

              </div>
         </div>
     </div> 

     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox} h-100 `}>
               <div className="row pt-3 pb-3">
                    <div className= {`${styles.addbox} px-4 pt-2`}>
                     <span>Madurai</span>
                     <p>340 MIG Colony, GSP Plaza, Bata show room, 5th floor, Anna Nagar, Sathamangalam, <br/>Madurai-625020.<br/> 97896 22555</p>
                      
                  </div>

              </div>
         </div>
     </div> 


     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox} h-100 `}>
               <div className="row pt-3 pb-3">
                    <div className= {`${styles.addbox} px-4 pt-2`}>
                     <span>Salem</span>
                     <p>No.207/5 United Arcade, Kauveri Avenue, State Bank Colony, Junction Main Road,  <br/>Salem-636 004.<br/> 89400 80039</p>
                      
                  </div>

              </div>
         </div>
     </div>

     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox} h-100 `}>
               <div className="row pt-3 pb-3">
                    <div className= {`${styles.addbox} px-4 pt-2`}>
                     <span>Trichy</span>
                     <p>N.R.Towers, A9 (N), Salai Road, Thillai Nagar, Trichy-620 018. <br/>Landmark: LIC -Rock Fort Branch Building<br/>97896 64555</p>
                      
                  </div>

              </div>
         </div>
     </div>

     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox} h-100 `}>
               <div className="row pt-3 pb-3">
                    <div className= {`${styles.addbox} px-4 pt-2`}>
                     <span>Coimbatore</span>
                     <p>No.790, 2nd Floor, Cross Cut Road, Gandhipuram (Next to Josco Jewellers),  <br/>Coimbatore-641 009.<br/>99945 51898</p>
                      
                  </div>

              </div>
         </div>
     </div>

     
     <div className="col-md-6 col-lg-4 col-12 mb-3">
            <div className={`${styles.contactbox} h-100 `}>
               <div className="row pt-3 pb-3">
                    <div className= {`${styles.addbox} px-4 pt-2`}>
                     <span>MEGHALAYA </span>
                     <p>Will be update through mail</p>
                      
                  </div>

              </div>
         </div>
     </div>

    </div>
        </div>
        <br/>

            </section> */} 
            <Footer />
        </>
    )
}

export default allIndiaPrelimsMockTestSeries;