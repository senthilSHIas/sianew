import Image from "next/image";
import Head from "next/head";
import styles from "./tnpsc-group-i-prelims-test.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import dynamic from "next/dynamic";
const Interest = dynamic(()=>import("../../components/might-be-interest"));
//import Group1preliminary from "../../assets/images/Tnpsc/Group1preliminary.png";
import Link from "next/link";

const Tnpsc_Group_One_Prelims_Test = () => {  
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
            <title>TNPSC Group Ⅰ Prelims Test - Shankar IAS Academy</title>
            <meta name="title" content="TNPSC Group Ⅰ Prelims Test - Shankar IAS Academy" />
            <meta name="description" content="We are conducting TNPSC Group Ⅰ Prelims Test for TNPSC - Practice for TNPSC Prelims Revision and taking mock tests in an Exam - Shankar IAS Academy" />
            <link rel="canonical" href="https://www.shankariasacademy.com/tnpsc-group-i-prelims-test/" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content="TNPSC Group Ⅰ Prelims Test - Shankar IAS Academy" />
            <meta property="og:description" content="We are conducting TNPSC Group Ⅰ Prelims Test for TNPSC - Practice for TNPSC Prelims Revision and taking mock tests in an Exam - Shankar IAS Academy" />
            <meta property="og:url" content="https://www.shankariasacademy.com/tnpsc-group-i-prelims-test/" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
        </Head>
         
        <Navbar title="tnpsc" />
        
        <div className="container">
            <div className="row">
            <div className="col pt-3 pt-md-5">
                <h1 className={`${styles.pagemaintitle}`}>TNPSC Group I Prelims Test</h1>
            </div>
            </div>

        {/*    <div className="row">
            <div className="col pt-2 mb-3">
                <Image src={Group1preliminary} alt="tnpsc-group-i-prelims-test banner" title="TNPSC Group I Prelims Test" className="img-fluid w-100"/>
            </div>
            </div> */}

            <div className="row pt-2">
            <div className="col-md-9 col-12">
                <h2 className={`${styles.sectiontitle} mb-0`}>TNPSC Group I Prelims Test Batch 2023</h2>
            </div>
            </div>
        </div>

    {/* table */}
        <div className="container">
            <div className="row pt-3 prelimstable">
                <div className="col">
                    <div className={`${styles.tablescroll}`}>
                        <table class="table">
                            <thead class="table" style={{backgroundColor:"#818C98"}}>
                                <tr>
                                    <td className={`${styles.tableheading}`}>Center<br/></td>
                                    <td className={`${styles.tableheading}`}>Batch<br/></td>
                                    <td className={`${styles.tableheading}`}>Starts on<br/></td>
                                    <td className={`${styles.tableheading}`}>Fee<br/></td>
                                    <td className={`${styles.tableheading}`}>Schedule<br/></td>
                                    <td className={`${styles.tableheading}`}>Payment<br/></td>
                                </tr>
                        </thead>
                        <tbody>
                                <tr className="pt-2">
                                    <td className={`${styles.tablepara}`}>Chennai - Anna Nagar<br/></td>
                                    <td className={`${styles.tablepara}`}>Batch I Regular(Offline)<br/>
                                    <p className={`${styles.tablepara}`}>-(Admission Closed)</p>
                                    </td>
                                    <td className={`${styles.tablepara} `}>28th August 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="/pdf/tnpsc-group-1-prelims/anna-nagar/Group-I-Prelims-Batch-1_annanagar.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                </tr>
                            
                                <tr>
                                    <td className={`${styles.tablepara}`}><br/></td>
                                    <td className={`${styles.tablepara}`}>Batch II Regular(Online/Offline)<br/>
                                    <p className={`${styles.tablepara}`}> -(Admission Closed)</p>
                                    </td>
                                    <td className={`${styles.tablepara} `}>12th September 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="/pdf/tnpsc-group-1-prelims/anna-nagar/Group-I-Prelims-Batch-2_annanagar.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td></td>
                                </tr>

                                <tr>
                                    <td className={`${styles.tablepara}`}><br/></td>
                                    <td className={`${styles.tablepara}`}> Batch III Regular(Offline)<br/><p className={`${styles.tablepara}`}></p></td>
                                    <td className={`${styles.tablepara} `}>27th September 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="/pdf/tnpsc-group-1-prelims/anna-nagar/2023-Group-I-Prelims-Regular-Batch-3-Offline.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="#" ></Link></td>
                                </tr>

                                <tr>
                                    <td className={`${styles.tablepara}`}><br/></td>
                                    <td className={`${styles.tablepara}`}>Batch III Regular(Online)<br/><p className={`${styles.tablepara}`}></p></td>
                                    <td className={`${styles.tablepara} `}>27th September 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="/pdf/tnpsc-group-1-prelims/anna-nagar/2023-Group-I-Prelims-Regular-Batch-3-Online.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="#" ></Link></td>
                                </tr>

                                <tr>
                                    <td className={`${styles.tablepara}`}>Adyar<br/></td>
                                    <td className={`${styles.tablepara}`}>Regular(Offline)<br/><p className={`${styles.tablepara}`}></p></td>
                                    <td className={`${styles.tablepara} `}>28th August 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="/pdf/tnpsc-group-1-prelims/adyar/Group-I-Prelims-Batch-ADYAR.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                </tr>

                                <tr>
                                    <td className={`${styles.tablepara}`}>Coimbatore<br/></td>
                                    <td className={`${styles.tablepara}`}>Regular(Offline)<br/><p className={`${styles.tablepara}`}></p></td>
                                    <td className={`${styles.tablepara} `}>4th September 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="/pdf/tnpsc-group-1-prelims/coimbatore/Group-I-Prelims-Batch-1_coimbatore.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                </tr>
                                
                                <tr>
                                    <td className={`${styles.tablepara}`}>Coimbatore<br/></td>
                                    <td className={`${styles.tablepara}`}>Weekend (Offline)<br/><p className={`${styles.tablepara}`}></p></td>
                                    <td className={`${styles.tablepara} `}>9th September 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="https://www.shankariasacademy.com/wp-content/uploads/2023/08/2023-Group-I-Prelims-week-end-batch-cbe-schedule.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                </tr>

                                <tr>
                                    <td className={`${styles.tablepara}`}>Madurai<br/></td>
                                    <td className={`${styles.tablepara}`}>Regular(Offline)<br/><p className={`${styles.tablepara}`}></p></td>
                                    <td className={`${styles.tablepara} `}>4th September 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="/pdf/tnpsc-group-1-prelims/madurai/GROUP-I-PRELIMS-TEST-BATCH_madurai.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                </tr>

                                <tr>
                                    <td className={`${styles.tablepara}`}>Salem<br/></td>
                                    <td className={`${styles.tablepara}`}>Regular(Offline)<br/><p className={`${styles.tablepara}`}></p></td>
                                    <td className={`${styles.tablepara} `}>31st August 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="/pdf/tnpsc-group-1-prelims/salem/Group-I-Prelims-Batch-Salem-PDF.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                </tr>

                                <tr>
                                    <td className={`${styles.tablepara}`}>Trichy<br/></td>
                                    <td className={`${styles.tablepara}`}> Regular(Offline)<br/><p className={`${styles.tablepara}`}></p></td>
                                    <td className={`${styles.tablepara} `}>1st September 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="/pdf/tnpsc-group-1-prelims/trichy/Trichy-Group-I-Prelims-Test-Batch-Schedule.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                </tr>

                                <tr>
                                    <td className={`${styles.tablepara}`}>Thiruvarur<br/></td>
                                    <td className={`${styles.tablepara}`}>Regular(Offline)<br/><p className={`${styles.tablepara}`}></p></td>
                                    <td className={`${styles.tablepara} `}>1st September 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="/pdf/tnpsc-group-1-prelims/thiruvarur/Group-I-Prelims-Batch-1_thiruvarur.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                </tr>

                                <tr>
                                    <td className={`${styles.tablepara}`}>Namakkal<br/></td>
                                    <td className={`${styles.tablepara}`}>Regular(Offline)<br/><p className={`${styles.tablepara}`}></p></td>
                                    <td className={`${styles.tablepara} `}>5th September 2023</td>
                                    <td className={`${styles.tablepara}`}>₹6500 (For new students)<br/><p className={`${styles.tablepara}`}>₹6000 (For Old students)</p></td>
                                    <td><Link href="https://www.shankariasacademy.com/wp-content/uploads/2023/08/2023-Group-I-Prelims-Regular-Batch-Final-Namakkal.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                                    <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                                </tr>
                            
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>         
        <Interest />
        <Footer />                      
        </>
    )
}
export default Tnpsc_Group_One_Prelims_Test;
