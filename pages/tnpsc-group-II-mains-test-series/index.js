import Image from "next/image"
import styles from "./tnpsc-group-II-mains-test-series.module.css";
//import group2amaintest from "../../assets/images/Tnpsc/TNPSC-GrII-Mains-WebBanner.jpg";
//import Mobbanner from "../../assets/images/Tnpsc/TNPSC-GrII-Mains-MobBanner.jpg";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import dynamic from "next/dynamic";
const Interest = dynamic(()=>import("../../components/might-be-interest"));
import Head from "next/head";
import Link from "next/link";
const Tnpsc_Group2_2A_Mains_2022_New_Test_Series_Paper2 = () => {
   
    return (
        <>
        <Head>
            <meta charset="UTF-8" />
            <link rel="icon" href="/logo.png" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="robots" content="noodp,noydir" />
            <meta name="robots" content="index,follow" />
            <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
            <meta property="article:publisher" content="https://www.facebook.com/shankariasacademy" />
            <meta property="article:modified_time" content="2024-01-25T05:43:44+00:00" />
            <title> TNPSC Group II Mains Test Series 2024 | Shankar IAS Academy</title>
            <meta name="title" content="TNPSC Group II Mains Test Series 2024 | Shankar IAS Academy" />
            <meta name="description" content="Prepare for TNPSC Group II Mains Test Series 2024 with expert-curated mock exams and detailed solutions to boost your preparation and ace the exam." />
            <link rel="canonical" href="https://www.shankariasacademy.com/tnpsc-group-ii-mains-test-series/" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content="TNPSC Group II Mains Test Series 2024 | Shankar IAS Academy" />
            <meta property="og:description" content="Prepare for TNPSC Group II Mains Test Series 2024 with expert-curated mock exams and detailed solutions to boost your preparation and ace the exam." />
            <meta property="og:url" content="https://www.shankariasacademy.com/tnpsc-group-ii-mains-test-series/" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
        </Head>
        <Navbar title="tnpsc" />

        <div className="container">

            <div className="row">
                <div className="col pt-3 pt-md-5">
                    <h1 className={`${styles.pagemaintitle}`}>TNPSC Group II Mains Test Series 2024</h1>
                </div>
            </div>

           {/* <div className="row d-none d-md-block">
                <div className="col pt-2 mb-3">
                    <Image src={group2amaintest} alt="tnpsc-group-II-mains-test-series banner" title="TNPSC Group II/II-A Mains 2024 New Test Series" className="img-fluid w-100" />
                </div>
            </div>

            <div className="row  d-block d-md-none">
                <div className="col pt-2 mb-3">
                    <Image src={Mobbanner} alt="tnpsc-group-II-mains-test-series banner" title="TNPSC Group II/II-A Mains 2024 New Test Series" className="img-fluid w-100" />
                </div>
            </div> */}

            {/*<div className="row pt-2">
                <div className="col-md-9 col-12">
                    <h2 className={`${styles.sectiontitle} mb-0`}>TNPSC Group II Mains 2024 New Test Series Paper II</h2>
                </div>

                 <div className="col">
                <Link href="/tnpsc-mains-test-series" ><button className={`${styles.normalbutton1} mt-2 mt-md-0`} type="submit">TNPSC Group II/II-A Mains Paper I </button></Link>
                </div>
            </div>*/}

        </div>


       {/*Desktop table */}
       <div className="container d-none d-md-block d-lg-block">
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
                            <td className={`${styles.tablepara}`}>Batch III Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Offline / Online)</span></p></td>
                            <td className={`${styles.tablepara}`}>18th Dec 2024<br/><p className={`${styles.tablepara}`}> (Every Wednesday & Saturday)</p></td>
                            <td className={`${styles.tablepara}`}>26,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>29,000 (For Offline New Students)<br/><span style={{color:"#DB1B0D"}}>(INCLUDING COURIER CHARGES)</span><br/>29,000 (For Online Old Students)<br/>32,000 (For Online New Students) </p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/AnnaNagar/TNPSC-GrII-MainsTest-Series-Batch3-AnnaNagar.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Trichy<br/></td>
                            <td className={`${styles.tablepara}`}>Batch II Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Offline)</span></p></td>
                            <td className={`${styles.tablepara}`}>18th Dec 2024<br/><p className={`${styles.tablepara}`}> (Every Wednesday & Saturday)</p></td>
                            <td className={`${styles.tablepara}`}>26,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>29,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/Trichy/Tnpsc-GrII-MainsTest-Batch2-Trichy.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Thiruvarur<br/></td>
                            <td className={`${styles.tablepara}`}>Batch II Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Offline)</span></p></td>
                            <td className={`${styles.tablepara}`}>20th Dec 2024<br/><p className={`${styles.tablepara}`}> (Every Friday & Tuesday )</p></td>
                            <td className={`${styles.tablepara}`}>26,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>29,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/Thiruvarur/TNPSC-GII-Main-Test-Batch2-Thiruvarur.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Madurai<br/></td>
                            <td className={`${styles.tablepara}`}>Batch II Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Offline)</span></p></td>
                            <td className={`${styles.tablepara}`}>23rd Dec 2024<br/><p className={`${styles.tablepara}`}> (Every Monday & Thursday)</p></td>
                            <td className={`${styles.tablepara}`}>26,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>29,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/Madurai/Tnpsc-GrII-MainsTest-Batch2-Madurai.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Namakkal<br/></td>
                            <td className={`${styles.tablepara}`}>Batch II Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Offline)</span></p></td>
                            <td className={`${styles.tablepara}`}>23rd Dec 2024<br/><p className={`${styles.tablepara}`}> (Every Monday & Thursday)</p></td>
                            <td className={`${styles.tablepara}`}>26,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>29,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/Namakkal/Tnpsc-GrII-MainsTest-Batch2-Namakkal.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Salem<br/></td>
                            <td className={`${styles.tablepara}`}>Batch II Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Offline)</span></p></td>
                            <td className={`${styles.tablepara}`}>24th Dec 2024<br/><p className={`${styles.tablepara}`}> (Every Tuesday & Thursday)</p></td>
                            <td className={`${styles.tablepara}`}>26,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>29,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/Salem/TNPSC-GII-Main-TestSeries-Batch2-Salem.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        


                      {/*  <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Chennai - Anna Nagar<br/></td>
                            <td className={`${styles.tablepara}`}>Batch II Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Closed)</span></p></td>
                            <td className={`${styles.tablepara}`}>22nd Oct 2024<br/><p className={`${styles.tablepara}`}> (Every Tuesday & Friday)</p></td>
                            <td className={`${styles.tablepara}`}>27,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>30,000 (For Offline New Students)<br/><span style={{color:"#DB1B0D"}}>(INCLUDING COURIER CHARGES)</span><br/>30,000 (For Online Old Students)<br/><p className={`${styles.tablepara}`}>33,000 (For Online New Students) </p></p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/AnnaNagar/TNPSC-GrII-GrIIA-MainsTest-Series-Batch2-AnnaNagar.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>
                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Chennai - Anna Nagar<br/></td>
                            <td className={`${styles.tablepara}`}>Batch I Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Closed)</span></p></td>
                            <td className={`${styles.tablepara}`}>3rd Oct 2024<br/><p className={`${styles.tablepara}`}> (Every Thursday & Monday)</p></td>
                            <td className={`${styles.tablepara}`}>27,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>30,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/AnnaNagar/TNPSC-GrII-GrIIA-MainsTest-Series-Batch1-AnnaNagar.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Chennai - Adyar<br/></td>
                            <td className={`${styles.tablepara}`}>Batch I Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Closed)</span></p></td>
                            <td className={`${styles.tablepara}`}>10th Oct 2024<br/><p className={`${styles.tablepara}`}> (Every Thursday & Monday)</p></td>
                            <td className={`${styles.tablepara}`}>27,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>30,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/AnnaNagar/TNPSC-GII-Main-TestSeries-Batch1-Adyar.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Trichy<br/></td>
                            <td className={`${styles.tablepara}`}>Batch I Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Closed)</span></p></td>
                            <td className={`${styles.tablepara}`}>10th Oct 2024<br/><p className={`${styles.tablepara}`}> (Every Thursday & Monday)</p></td>
                            <td className={`${styles.tablepara}`}>27,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>30,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/Trichy/TNPSC-GII-Main-TestSeries-Batch1-Trichy.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                    

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Madurai<br/></td>
                            <td className={`${styles.tablepara}`}>Batch I Regular<br/><p className={`${styles.tablepara}`}><span style={{color:"#DB1B0D"}}>(Closed)</span></p></td>
                            <td className={`${styles.tablepara}`}>16th Oct 2024<br/><p className={`${styles.tablepara}`}> (Every Wednesday & Sunday)</p></td>
                            <td className={`${styles.tablepara}`}>27,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>30,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/Madurai/Tnpsc-GrII-MainsTest-Batch1-Madurai.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Thiruvarur<br/></td>
                            <td className={`${styles.tablepara}`}>Batch I Regular<br/><p className={`${styles.tablepara}`}></p></td>
                            <td className={`${styles.tablepara}`}>7th Oct 2024<br/><p className={`${styles.tablepara}`}> (Every Monday & Thursday )</p></td>
                            <td className={`${styles.tablepara}`}>27,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>30,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/Thiruvarur/TNPSC-GII-Main-Test-Batch1-Thiruvarur.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Salem<br/></td>
                            <td className={`${styles.tablepara}`}>Batch I Regular<br/><p className={`${styles.tablepara}`}></p></td>
                            <td className={`${styles.tablepara}`}>12th Oct 2024<br/><p className={`${styles.tablepara}`}> (Every Tuesday & Saturday)</p></td>
                            <td className={`${styles.tablepara}`}>27,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>30,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/Salem/TNPSC-GII-Main-TestSeries-Batch1-Salem.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr>

                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Namakkal<br/></td>
                            <td className={`${styles.tablepara}`}>Batch I Regular<br/><p className={`${styles.tablepara}`}></p></td>
                            <td className={`${styles.tablepara}`}>14th Oct 2024<br/><p className={`${styles.tablepara}`}> (Every Monday & Friday)</p></td>
                            <td className={`${styles.tablepara}`}>27,000 (For Offline Old Students)<br/><p className={`${styles.tablepara}`}>30,000 (For Offline New Students)</p></td>
                            <td><Link href="/pdf/Tnpsc-GII-Mains-2024/Namakkal/TNPSC-Group-II-MainTest-Series-Batch1-Namakkal.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td>
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                        </tr> */}

                       


                    </tbody>
              </table>
        </div>
        </div>
    </div>
</div>

{/*Mobile Table */}

<div className="container mt-2 mb-5 d-block d-lg-none">
    <div className="col-12 col-xl-12 ">   

                <div className="row border-bottom pt-3 ">
                            
                    <div class="col-6 pt-3"><b>Center</b></div>
                    <div class="col-6 pt-3 col-md-3">Chennai - Anna Nagar</div>
                            
                    <div class="col-6 pt-3"><b>Batch</b></div>
                    <div class="col-6 pt-3 col-md-3">Batch III - Offline /  Online</div>
                            
                    <div class="col-6 pt-3"><b>Starts On</b></div>
                    <div class="col-6 pt-3 col-md-3">18th Dec 2024 <br/>(Every Wednesday & Saturday)</div>
                            
                    <div class="col-6 pt-3"><b>Fees</b></div>
                    <div class="col-6 pt-3 col-md-3">26,000 (For Offline Old Students)<br/>₹29,000 (For Offline New students)<br/><br/>29,000 (For Online Old Students)<br/>32,000 (For Online New Students) </div>
                            
                    <div class="col-6 pt-3"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="/pdf/Tnpsc-GII-Mains-2024/AnnaNagar/TNPSC-GrII-MainsTest-Series-Batch3-AnnaNagar.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>

                    <div class="col-6 pt-3"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div> 
</div>

    <div className="col-12 col-xl-12 ">   

                <div className="row border-bottom ">
                            
                    <div class="col-6 "><b>Center</b></div>
                    <div class="col-6 col-md-3">Trichy</div>
                            
                    <div class="col-6 pt-3"><b>Batch</b></div>
                    <div class="col-6 pt-3 col-md-3">Batch II - Offline</div>
                            
                    <div class="col-6 pt-3"><b>Starts On</b></div>
                    <div class="col-6 pt-3 col-md-3">18th  Dec 2024<br/>(Wednesday & Saturday)</div>
                            
                    <div class="col-6 pt-3"><b>Fees</b></div>
                    <div class="col-6 pt-3 col-md-3">26,000 (For Offline Old Students)<br/>₹29,000 (For Offline New students)</div>
                            
                    <div class="col-6 pt-3"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="/pdf/Tnpsc-GII-Mains-2024/Trichy/Tnpsc-GrII-MainsTest-Batch2-Trichy.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>

                    <div class="col-6 pt-3"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div> 
</div>

    <div className="col-12 col-xl-12 ">   

                <div className="row border-bottom ">
                            
                    <div class="col-6 "><b>Center</b></div>
                    <div class="col-6 col-md-3">Thiruvarur</div>
                            
                    <div class="col-6 pt-3"><b>Batch</b></div>
                    <div class="col-6 pt-3 col-md-3">Batch II - Offline</div>
                            
                    <div class="col-6 pt-3"><b>Starts On</b></div>
                    <div class="col-6 pt-3 col-md-3">20th  Dec 2024<br/>(Every Friday & Tuesday )</div>
                            
                    <div class="col-6 pt-3"><b>Fees</b></div>
                    <div class="col-6 pt-3 col-md-3">26,000 (For Offline Old Students)<br/>₹29,000 (For Offline New students)</div>
                            
                    <div class="col-6 pt-3"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="/pdf/Tnpsc-GII-Mains-2024/Thiruvarur/TNPSC-GII-Main-Test-Batch2-Thiruvarur.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>

                    <div class="col-6 pt-3"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div> 
</div>

    <div className="col-12 col-xl-12 ">   

                <div className="row border-bottom ">
                            
                    <div class="col-6 "><b>Center</b></div>
                    <div class="col-6 col-md-3">Madurai</div>
                            
                    <div class="col-6 pt-3"><b>Batch</b></div>
                    <div class="col-6 pt-3 col-md-3">Batch II - Offline</div>
                            
                    <div class="col-6 pt-3"><b>Starts On</b></div>
                    <div class="col-6 pt-3 col-md-3">23rd  Dec 2024<br/>(Monday & Thursday)</div>
                            
                    <div class="col-6 pt-3"><b>Fees</b></div>
                    <div class="col-6 pt-3 col-md-3">26,000 (For Offline Old Students)<br/>₹29,000 (For Offline New students)</div>
                            
                    <div class="col-6 pt-3"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="/pdf/Tnpsc-GII-Mains-2024/Madurai/Tnpsc-GrII-MainsTest-Batch2-Madurai.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>

                    <div class="col-6 pt-3"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div> 
</div>

    <div className="col-12 col-xl-12 ">   

                <div className="row border-bottom ">
                            
                    <div class="col-6 "><b>Center</b></div>
                    <div class="col-6 col-md-3">Namakkal</div>
                            
                    <div class="col-6 pt-3"><b>Batch</b></div>
                    <div class="col-6 pt-3 col-md-3">Batch II - Offline</div>
                            
                    <div class="col-6 pt-3"><b>Starts On</b></div>
                    <div class="col-6 pt-3 col-md-3">23rd  Dec 2024<br/>(Monday & Thursday)</div>
                            
                    <div class="col-6 pt-3"><b>Fees</b></div>
                    <div class="col-6 pt-3 col-md-3">26,000 (For Offline Old Students)<br/>₹29,000 (For Offline New students)</div>
                            
                    <div class="col-6 pt-3"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="/pdf/Tnpsc-GII-Mains-2024/Namakkal/Tnpsc-GrII-MainsTest-Batch2-Namakkal.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>

                    <div class="col-6 pt-3"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div> 
</div>

    <div className="col-12 col-xl-12 ">   

                <div className="row border-bottom ">
                            
                    <div class="col-6 "><b>Center</b></div>
                    <div class="col-6 col-md-3">Salem</div>
                            
                    <div class="col-6 pt-3"><b>Batch</b></div>
                    <div class="col-6 pt-3 col-md-3">Batch II - Offline</div>
                            
                    <div class="col-6 pt-3"><b>Starts On</b></div>
                    <div class="col-6 pt-3 col-md-3">24th Dec 2024<br/>(Tuesday & Thursday)</div>
                            
                    <div class="col-6 pt-3"><b>Fees</b></div>
                    <div class="col-6 pt-3 col-md-3">26,000 (For Offline Old Students)<br/>₹29,000 (For Offline New students)</div>
                            
                    <div class="col-6 pt-3"><b>Schedule</b></div>
                    <div class="col-6 pt-3 col-md-3"><b><Link href="/pdf/Tnpsc-GII-Mains-2024/Salem/Tnpsc-GrII-MainsTest-Batch2-Salem.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>

                    <div class="col-6 pt-3"><b>Admission</b></div>
                    <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>

                </div> 
         
    </div>
</div>








<Interest />
<Footer />

        </>
    )
}

export default Tnpsc_Group2_2A_Mains_2022_New_Test_Series_Paper2
