import { useState } from 'react';
import Head from "next/head";
import Image from "next/image"
import { useRouter } from 'next/router';
import tnpscwebbanner from "../../assets/images/Tnpsc/TNPSC-Group-II-and-IIa-Mock-test-Web-Banner.jpg";
import tnpscmobbanner from "../../assets/images/Tnpsc/TNPSC-Group-II-and-IIa-Mock-test-Mobile-Banner.jpg";
import { NewStudentForm } from '../../components/Tnpsc-Paymentgateway/PaymentgatewayNewstd';
import { ExistingStudentForm } from '../../components/Tnpsc-Paymentgateway/PaymentgatewayOldstd';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import styles from "../sch-test/delhi-prefit.module.css";

export default function MobileCheck() {
  const [mobile, setMobile] = useState('');
  const [studentType, setStudentType] = useState('check');
  const router = useRouter(); 
  const [isloading, setLoading] = useState(false);
  const [existingData, setExistingData] = useState(null);



  // const checkStudent = async () => {
  //   if (!mobile || mobile.length !== 10) {
  //     alert('Please enter a valid 10-digit mobile number!');
  //     return;
  //   }

  // const token = "NDp4UVRybXJ6Zktvd3c=";
  //  //setLoading(true);

  //   try {
  //   const res = await fetch('https://www.shankariasacademy.com/blog/wp-json/cf7/v2/tnpscgrIIusercheck', {
  //       method: 'POST',
  //       headers: {
  //       'Content-Type': 'application/json',
  //       'Authorization': `Bearer ${token}`,
  //       },
  //       body: JSON.stringify({ RegMobile: mobile }),
  //   });

  //   const data = await res.json();
  //   console.log('Mobile:', mobile);
  //   console.log('API Response:', data);
    
  //   if (data.status === 'success') {
  //     const paresedData = data.value
  //     setExistingData(paresedData);
  //       console.log('Mobile found. Opening existing form.');
  //       setStudentType('existing');
  //   } else {
  //       console.log('Mobile not found. Opening new form.');
  //       setStudentType('new');
  //   }

  //   } catch (error) {
  //   console.error('API error:', error);
  //   setStudentType('new');
  //   } finally {
  //   setLoading(false);
  //   }
  //   };

   const prelimlist =[
   
    {list:" Registration Closing Date: 15th September 2025"},
    {list:" Date of downloading of Mock Test Hall-Ticket: 16th September 2025 at 5:00 PM"},
    {list:" Mode of Mock Test: Only Offline mode"},
    {list:" Mock Test Results: 22nd September 2025 at 6:00 PM"}, 
           
        
    ]

  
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
            <title> TNPSC Group II/IIA Prelims State Level Mock Test 2025</title>
            <meta name="title" content="TNPSC Group II/IIA Prelims State Level Mock Test 2025" />
            <meta name="description" content="Register for TNPSC Group II/IIA Prelims State Level Free Mock Test 2025. Get full syllabus coverage, state ranking, expert feedback & detailed analysis." />
		      	<meta name="keywords" content="TNPSC Group II/IIA Prelims State Level Mock Test 2025, TNPSC Group II/IIA Prelims State Level Mock Test, TNPSC Group II & IIA Prelims Mock Test 2025, TNPSC Group II & IIA Prelims Mock Test, TNPSC Group II Prelims Mock Test, TNPSC Group IIA Prelims Mock Test, Group II & IIA Prelims Mock Test, All India Prelims Mock Test 2025, All India Prelims Mock Test" />
            <link rel="canonical" href="https://www.shankariasacademy.com/tnpsc-group-II-IIA-prelims-mock-test/" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content=" TNPSC Group II/IIA Prelims State Level Mock Test 2025" />
            <meta property="og:description" content="Register for TNPSC Group II/IIA Prelims State Level Free Mock Test 2025. Get full syllabus coverage, state ranking, expert feedback & detailed analysis." />
            <meta property="og:url" content="https://www.shankariasacademy.com/tnpsc-group-II-IIA-prelims-mock-test/" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
        </Head>

      <Navbar title="sch-test" />
      
      <div className="container p-3">
          <h1 className={`${styles.contactheader} pt-2 `}>
              TNPSC Group II/IIA Prelims State Level Mock Test 2025
          </h1>
        <div className='row pt-2 d-none d-md-block'>
            <div className='col'>
                <Image src={tnpscwebbanner} className="img-fluid w-100" alt="Free All India Prelims Mock Test"/>
            </div>
        </div>
        <div className='row pt-2 d-block d-md-none'>
            <div className='col'>
              <Image src={tnpscmobbanner} className="img-fluid w-100" alt="Free All India Prelims Mock Test"  />
            </div>
        </div>
      </div>

      

      <NewStudentForm />

      {/* <div className="container" >
        <div className="row mb-4" style={{ background: "#e2f6ff 0% 0% no-repeat padding-box", opacity: "1" }}>
          {studentType === 'check' && (
            <>
              
              <div className="col-md-6">
                <h2 className={`${styles.contactheader1} pt-2 mb-4 text-center`}>
                <span  style={{color: '#DB1B0D'}}>Registration for </span><br />SIA TestSeries Students
              </h2>
              <div className="col-md-4 offset-md-4 mb-3">
                <div className="mb-3">
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter your mobile number *"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    pattern="[0-9]{10}"
                    required
                  />
                </div>
              </div>

              <div className="">
                <button className={`${styles.freebutton}`} onClick={checkStudent}>
                  Submit
                </button>
              </div>
            </div>

            <div className="col-md-6">
            
              <h2 className={`${styles.contactheader1} pt-2 mb-4 text-center`}>
                <span  style={{color: '#DB1B0D'}}>Registration for </span><br />Non TestSeries Students
              </h2>

              <div className="">
               <button className={`${styles.paybutton}`} onClick={() => setStudentType('new')}>
                  Next
                </button>
              </div>
            </div>
              
            </>
          )}
         {studentType === 'existing' && <ExistingStudentForm  data={existingData} />}
         {studentType === 'new' && <NewStudentForm />}
        </div>
      </div> */}

       <div className="container-fluid pt-4">
            <section className="pt-md-3 pt-lg-4" style={{background: "#F4F6F8 0% 0% no-repeat padding-box" , opacity: "1"}}>
                <div className="container"> 
                    <div className="row">
                    <h2 className={`${styles.Feature}  mb-0`} > Mock Test Details </h2>
                        <div className="col-12 col-xl-4 pt-2 ">
                        <div className={`${styles.facultyborder1}  h-100`}>
                            <div className="row pt-3 pb-3">
                                <div className="col-6 col-xl-6 offset-xl-2">
                                    <span >Date of Mock Test:</span><br />
                                    <span className={`${styles.dayValue}`}>21<sup>st</sup></span><br />
                                    <span>Sep 2025</span>
                                </div>
                                <div className="col-6 col-xl-4 pt-3 pt-xl-0">
                                    <Image src="/images/icon/Calender-01.png" alt="clendar" width={50} height={50} />
                                </div>
                            </div>
                        </div>
                    </div>

                        <div className="col-12 col-xl-4 pt-2">
                        <div className={`${styles.facultyborder1} h-100`}>
                            <div className="row pt-3 pb-3">
                            
                        
                            <div className="col-6 col-xl-6 offset-xl-2">
                                
                                <span>Timings:</span><br />
                                <span className={`${styles.dayValue}`}>09:30 am </span><br />
                                <span>12:30 pm</span>
                            
                            </div>
                            <div className="col-6 col-xl-4 pt-3 pt-xl-0">
                            <Image src="/images/icon/clock-01.png" alt="clendar" width={50} height={50} />
                            </div>
                            </div>
                        </div> 
                        </div>

                        <div className="col-12 col-xl-4 pt-2 ">
                        <div className={`${styles.facultyborder1}  h-100`}>
                            <div className="row pt-3 pb-3">
                                <div className="col-6 col-xl-6 offset-xl-2">
                                    <span >Closing Date:</span><br />
                                    <span className={`${styles.dayValue}`}>15<sup>th</sup></span><br />
                                    <span>Sep 2025</span>
                                </div>
                                <div className="col-6 col-xl-4 pt-3 pt-xl-0">
                                    <Image src="/images/icon/Calender-01.png" alt="clendar" width={50} height={50} />
                                </div>
                            </div>
                        </div>
                    </div>
                    

                    </div>
                    <div className="container">
                        <div className="row">
                        <div className="col-12 col-xl-6 pt-3">
                            
                                <ul className={`${styles.ulclass} ps-1 pt-2`}>
                                    {prelimlist.map((item,index)=>(
                                    <li
                                        className={`${styles.ulliclass} ${styles.acheiverrank}`}
                                        id={styles.acheiverrankspecial} key={index}
                                        >
                                        <div className="d-inline">
                                            <p className={`${styles.ullispan} d-inline`}>
                                            {item.list}
                                            </p>
                                        </div>
                                    </li>
                                    ))}
                                </ul>
                        </div>
                        </div>
                    </div>
                </div> 
            </section>
        </div>  

        <Footer />
    </>
  );
}




