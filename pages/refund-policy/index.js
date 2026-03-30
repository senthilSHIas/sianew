import Head from "next/head"
import styles from "./refund.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const Refund_policy = () => {

    return (
        <>
        <Head>
            <meta charset="UTF-8" />
            
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="robots" content="noodp,noydir" />
            <meta name="robots" content="noindex" />
            <meta name="googlebot" content="noindex"/>
            
            <meta property="article:modified_time" content="2024-01-25T05:43:44+00:00" />
            <title>Shankar IAS Academy | Refund Policy</title>
            <meta name="title" content="Shankar IAS Academy | Refund Policy" />
            <meta name="description" content="" />
            <link rel="canonical" href="https://www.shankariasacademy.com/refund-policy/" />
        </Head>

            <Navbar title="about" />

            <div className="container">
                <div className="row">
                    <div className="col pt-3 pt-md-5">
                        <h1 className={`${styles.pagemaintitle}`}>Refund Policy</h1>
                    </div>
                </div>
                <div className="row py-3">
                    <div className="col-md-11 col-12">
                        <h2 className={`${styles.acheivername}`}>Refund process</h2>
                        <ul>
                            <li> The student Must be submit his / her Refund request letter with all necessary details (Receipt and ID) in person or mail to the respective center. </li>
                            <li> The Respective centers have to send all refund letters to the Refund process desk on or before 25th of every month </li>
                            <li> The 25th date of the Respective Month is the Closing date for all the Refund letters.   </li>
                            <li> The Refund sanction authority should check the refund request letter as prescribed in the Refund policy and should allow or reject the request. Further, He shall complete all the requests on or before the last working day of the Month. (30/ 31st day)  </li>
                            <li> The Refund payment will be disbursed to the student on 1st week of the week of the Month (The date will be fixed by the Finance dept). </li>
                        </ul>
                    </div>
                </div>

                <div className="row py-2">
                    <div className="col-md-11 col-12">
                        <p className={`${styles.acheivername} mb-0`}>Refund Policy and calculation </p>
                        <ul>
                            <li>  
                                The student can request the refund before the class commencement date on valid reason. In this case, the calculation is given below,
                                <ul>
                                    <li>
                                        Admission cost -  5% (As per the Course Fee Eg. UPSC / TNPSC
                                    </li>

                                    <li>
                                    	GST - 18% (Std) 
                                    </li>
                                </ul>
                            </li>

                            <li>  
                                  The student can request the refund within two weeks from the class commencement date on valid reason
                                <ul>
                                    <li>
                                    	Admission cost - 5 % (As per the Course Fee Eg. UPSC / TNPSC)
                                    </li>

                                    <li>
                                    	Class attendant -   5% (As per the Course Fee Eg. UPSC / TNPSC)
                                    </li>

                                    <li>
                                    	GST - 18% (std) 
                                    </li>
                                </ul>
                            </li>

                            <li> No Refund will be allowed after 15 days of class commencement.</li>

                            <li>
                               Exceptional Cases OR Circumstance   After 15 days: 

                                <ul>
                                    <li>
                                     	Admission cost -   5 % (As per the Course Fee Eg. UPSC / TNPSC)
                                    </li>

                                    <li>
                                     	GST  - 18% (std) 
                                    </li>

                                    <li>
                                     	Calculate the No of Month OF Attendance or 25 % which is Higher 
                                    </li>
                
                                </ul>
                            </li>
                            
                        </ul>

                    </div>
                </div>

                <div className="row py-2">
                    <div className="col-md-11 col-12">
                    <p className={`${styles.acheiver} mb-0`}>Note: </p>
                     <p>Kindly check With Finance dept for the Any cost Revision and call for clarification </p>

                        </div>
                    </div>

                

            </div>

            <Footer />
        </>
    )
}

export default Refund_policy