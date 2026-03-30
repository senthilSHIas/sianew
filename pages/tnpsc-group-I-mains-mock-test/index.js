import { useState } from 'react';
import Head from "next/head";
import Image from "next/image"
import { useRouter } from 'next/router';
//import tnpscwebbanner from "../../assets/images/Tnpsc/TNPSC-Group-II-and-IIa-Mock-test-Web-Banner.jpg";
//import tnpscmobbanner from "../../assets/images/Tnpsc/TNPSC-Group-II-and-IIa-Mock-test-Mobile-Banner.jpg";
import { NewStudentForm } from '../../components/Tnpsc-Paymentgateway/TnpscgroupImainsstd';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import styles from "../sch-test/delhi-prefit.module.css";

export default function MobileCheck() {
  const [mobile, setMobile] = useState('');
  const [studentType, setStudentType] = useState('check');
  const router = useRouter(); 
  const [isloading, setLoading] = useState(false);
  const [existingData, setExistingData] = useState(null);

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
            <title> TNPSC Group I Mains State Level Mock Test 2025</title>
            <meta name="title" content="TNPSC Group I Mains State Level Mock Test 2025" />
            <meta name="description" content="Register for TNPSC Group I Mains State Level Mock Test 2025. Get full syllabus coverage, state ranking, expert feedback & detailed analysis." />
            <meta name="keywords" content="TNPSC Group I Mains State Level Mock Test 2025, TNPSC Group I Mains State Level Mock Test, free test" />
            <link rel="canonical" href="https://www.shankariasacademy.com/tnpsc-group-I-mains-mock-test/" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content="TNPSC Group I Mains State Level Mock Test 2025" />
            <meta property="og:description" content="Register for TNPSC Group I Mains State Level Mock Test 2025. Get full syllabus coverage, state ranking, expert feedback & detailed analysis." />
            <meta property="og:url" content="https://www.shankariasacademy.com/tnpsc-group-I-mains-mock-test/" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
        </Head>

      <Navbar title="sch-test" />
      
      <div className="container p-3">
          <h1 className={`${styles.contactheader} pt-2 `}>
              TNPSC Group I Mains State Level Mock Test 2025
          </h1>
        {/* <div className='row pt-2 d-none d-md-block'>
            <div className='col'>
                <Image src={tnpscwebbanner} className="img-fluid w-100" alt="Free All India Prelims Mock Test"/>
            </div>
        </div>
        <div className='row pt-2 d-block d-md-none'>
            <div className='col'>
              <Image src={tnpscmobbanner} className="img-fluid w-100" alt="Free All India Prelims Mock Test"  />
            </div>
        </div> */}
      </div>

    <NewStudentForm />

    <div className="container-fluid py-5" style={{ background: "#F4F6F8" }}>
        <div className="container">
            <h2 className={`${styles.contactheader} text-center`}>TNPSC Group I Mains State Level Mock Test – Schedule</h2>
            
            <p className="text-center text-muted mb-5">Detailed Schedule for Evaluation & Practice Papers</p>

            <div className="row g-4 justify-content-center">
                {[
                    {
                    date: "20th November 2025",
                    paper: "General Studies – Paper 2",
                    reporttime: "Reporting Time : 8:30 AM",
                    time: "9:30 AM – 12:30 PM",
                    icon: "/images/icon/Calender-01.png",
                    },
                    {
                    date: "21st November 2025",
                    paper: "General Studies - Paper 3",
                    reporttime: "Reporting Time : 8:30 AM",
                    time: "9:30 AM – 12:30 PM",
                    icon: "/images/icon/Calender-01.png",
                    },
                    {
                    date: "22nd November 2025",
                    paper: "General Studies – Paper 4 and Paper 1",
                    reporttime: "Reporting Time : 8:30 AM",
                    time: "9:30 AM – 12:30 PM",
                    icon: "/images/icon/Calender-01.png",
                    },
                    
                ].map((item, i) => (
                    <div key={i} className="col-12 col-md-6 col-xl-4">
                    <div
                        className="card h-100 border-0 rounded-4 shadow-lg hover-shadow  transition-all"
                        style={{
                        background: "linear-gradient(180deg, #ffffff, #f9f9ff)",
                        padding: "25px 20px",
                        }}
                    >
                        <div className="card-body text-center d-flex flex-column justify-content-between">
                        <div>
                            <div className="mb-4">
                            <Image
                                src={item.icon}
                                alt="calendar"
                                width={70}
                                height={70}
                                className="img-fluid"
                            />
                            </div>
                            <h5 className="fw-bold text-dark mb-2">{item.date}</h5>
                            <p
                            className="fw-semibold text-secondary mb-2"
                            style={{ fontSize: "0.95rem", lineHeight: "1.4" }}
                            >
                            {item.paper}
                            </p>
                            <p
                            className="fw-semibold mb-3"
                            style={{ color: "#d9534f", fontSize: "0.95rem" }}
                            >
                            {item.reporttime}
                            </p>
                        </div>

                        <div>
                            <span
                            className="badge text-white px-4 py-3 rounded-pill"
                            style={{
                                background:
                                "linear-gradient(90deg, #007bff, #004aad)",
                                fontSize: "1rem",
                                letterSpacing: "0.6px",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                            }}
                            >
                            {item.time}
                            </span>
                        </div>
                        </div>
                    </div>
                    </div>
                ))}
            </div>

        </div>
    </div>

    <div className="container-fluid p-0" style={{ background: "#F9FAFB" }}>

    {/* MODE SECTION */}

        <section className="py-2">
            <div className="container">
            <h2 className={`${styles.contactheader} text-center `}>Mode of Examination</h2>
            <div className="row justify-content-center ">
                <div className="col-10 col-md-6">
                <div className="p-4 rounded-4 shadow-sm bg-white">
                    <h4 className=" text-center">Both <span className="text-success">Offline</span> and <span className="text-success">Online</span></h4>
                    <p className="text-muted mt-2 mb-0">Choose your preferred mode and experience the real TNPSC Mains environment.</p>
                </div>
                </div>
            </div>
            </div>
        </section>

    {/* IMPORTANT DATES SECTION */}
        <section className="py-5" style={{ background: "#F9FAFB" }}>
        <div className="container">
            <h2 className={`${styles.contactheader} text-center mb-4`}>Important Dates</h2>

            <div className="row g-4 justify-content-center">
            {[
                { title: "Registration Opening Date", date: "24th October 2025", icon: "bi-calendar-check" },
                { title: "Registration Closing Date", date: "15th November 2025", icon: "bi-calendar-x" },
                { title: "Hall Ticket Download", date: "18th November 2025 at 5:00 PM", icon: "bi-ticket-perforated" },
                { title: "Result Publication (Tentative)", date: "24th November 2025 at 6:00 PM", icon: "bi-megaphone" },
            ].map((item, index) => (
                <div key={index} className="col-12 col-md-6 col-lg-5">
                <div className="card border-0 shadow-sm rounded-4 h-100 p-3" style={{ background: "#fff" }}>
                    <div className="d-flex align-items-center mb-2">
                    <i className={`bi ${item.icon} text-primary fs-3 me-3`}></i>
                    <h5 className="fw-bold text-dark mb-0">{item.title}</h5>
                    </div>
                    <p className="text-muted fs-6 ps-5">{item.date}</p>
                </div>
                </div>
            ))}
            </div>
        </div>
        </section>

    {/* FEATURES SECTION */}
        <section className="py-5" style={{ background: "#E9EEF3" }}>
            <div className="container">
            <h2 className={`${styles.contactheader}  mb-2`}>Features of the Mock Test</h2>
            <div className="row ">
                <div className="col-12 col-md-10 col-lg-8">
                <ul className="list-group list-group-flush bg-transparent">
                    {[
                    "Real Simulation of TNPSC Group I mains Written Examination conducted by TNPSC",
                    "Reflection making Mock Test",
                    "Release of Rank list",
                   
                    ].map((text, i) => (
                    <li key={i} className="list-group-item bg-transparent border-0 fs-5 py-2">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>{text}
                    </li>
                    ))}
                </ul>
                </div>
            </div>
            <div className="alert alert-warning mt-4" role="alert">
                <h5 className="fw-bold text-dark mb-2">Note<sup className= {`${styles.dot}`}>*</sup></h5>
                <p className="mb-0">
                     Written Answer Scripts will not be given/shared to students for any reason after evaluation and our evaluation is final.
                </p>
            </div>
            </div>
            
        </section>

  {/* NOTE SECTION */}
        <section className="py-5">
            <div className="container">
            
            </div>
        </section>

    </div>

    <Footer />

    </>
  );
}




