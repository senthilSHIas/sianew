import Image from "next/image";
import Head from "next/head";
import styles from "../tnpsc-group-i-prelims-test/tnpsc-group-i-prelims-test.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import dynamic from "next/dynamic";
const Interest = dynamic(() => import("../../components/might-be-interest"));
import Banner from "../../assets/images/Tnpsc/TNPSC-GRP1-Prelims-Test-series-Web.jpg";
import MobBanner from "../../assets/images/Tnpsc/TNPSC-GRP1-relims-Testseries-Mobile.jpg";
import Link from "next/link";

const Tnpsc_Group_One_Prelims_Test_series = () => {

const feestructure3 =[

        {center:"AnnaNagar",mode:"Batch VII Weekend (Offline/Online)",start:"29th March 2025", 
            fee: ( <> <div>₹4,500 (New students )</div>  <div>₹4,000 ( Old Students)</div> <div>₹4,500 ( Online For All Students)</div></>), 
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/anna-nagar/Tnpsc-Gr1-PrelimsTest-Annanagar-B7-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},

        {center:"AnnaNagar",mode:"Batch VI Regular (Offline/Online)",start:"24th March 2025", 
            fee: ( <> <div>₹4,500 (New students )</div>  <div>₹4,000 ( Old Students)</div> <div>₹4,500 ( Online For All Students)</div></>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/anna-nagar/Tnpsc-Gr1-PrelimsTest-Annanagar-B6-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},
        
        {center:"AnnaNagar",mode:"Batch V Regular (Offline/Online)",start:"25th Feb 2025", 
            fee: ( <> <div>₹7,500 (New students )</div>  <div>₹7,000 ( Old Students)</div> <div>₹7,500 ( Online For All Students)</div></>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/anna-nagar/Tnpsc-Gr1-PrelimsTest-Annanagar-B5-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},
          
        {center:"Adyar",mode:( <> <div>Batch II Weekend  <br/>(Offline Only )</div> </>),start:"5th Apr 2025", 
            fee: ( <> <div>₹4,500 (For New students )</div>  <div>₹4,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Adyar/Tnpsc-Gr1-PrelimsTest-Adyar-B2-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
      
        {center:"Thiruvarur",mode:( <> <div>Batch III Regular <br/>(Offline Only)</div> </>),start:"2nd Apr 2025", 
            fee: ( <> <div>₹4,500 (For New students )</div>  <div>₹4,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Thiruvarur/TNPSC-GroupI-Prelims-Test-Thiruvarur-B3.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
        
        {center:"Trichy",mode:( <> <div>Batch III Regular <br/>(Offline Only)</div> </>),start:"2nd Apr 2025", 
            fee: ( <> <div>₹4,500 (For New students )</div>  <div>₹4,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Trichy/TNPSC-GroupI-Prelims-B2-2025-Trichy.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  

        {center:"Madurai",mode:( <> <div>Batch III Regular <br/>(Offline Only)</div> </>),start:"8th Apr 2025", 
            fee: ( <> <div>₹4,500 (For New students )</div>  <div>₹4,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Madurai/TNPSC-GRP1-Prelims-B3-Madurai.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
        
        {center:"Salem",mode:( <> <div>Batch III Regular <br/>(Offline Only)</div> </>),start:"10th Apr 2025", 
            fee: ( <> <div>₹4,500 (For New students )</div>  <div>₹4,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Salem/TNPSC-GroupI-Prelims-B3-2025-Salem.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
        
        {center:"Coimbatore",mode:( <> <div>Morning Batch III Regular(Offline Only)</div></>),start:"09th Apr 2025", 
            fee: ( <> <div>₹4,500 (For New students )</div>  <div>₹4,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Coimbatore/TNPSC-GroupI-Prelims-Mornig-Batch3-2025-Coimbatore.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  

        {center:"Coimbatore",mode:( <> <div>Afternoon Batch III Regular(Offline Only)</div></>),start:"09th Apr 2025", 
            fee: ( <> <div>₹4,500 (For New students )</div>  <div>₹4,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Coimbatore/TNPSC-GroupI-Prelims-Afternoon-Batch3-2025-Coimbatore.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  

        {center:"Namakkal",mode:( <> <div>Batch II Regular <br/>(Offline Only)</div> </>),start:"09th Apr 2025", 
            fee: ( <> <div>₹4,500 (For New students )</div>  <div>₹4,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Namakkal/TNPSC-GroupI-Prelims-B2-2025-Namakkal.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
       
        {center:"Madurai",mode:( <> <div>Batch II Weekend <br/>(Offline Only)</div> </>),start:"8th Mar 2025", 
            fee: ( <> <div>₹7,500 (For New students )</div>  <div>₹7,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Madurai/TNPSC-GRP1-Prelims-B2-Madurai.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
       
       
        {center:"Thiruvarur",mode:( <> <div>Batch II Regular<br/>(Offline Only)</div> </>),start:"12th Feb 2025", 
            fee: ( <> <div>₹7,500 (For New students )</div>  <div>₹7,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Thiruvarur/TNPSC-GroupI-Prelims-Test-Thiruvarur-B2.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
       
        {center:"Salem",mode:( <> <div>Batch II Regular<br/>(Offline Only) </div> </>),start:"25th Feb 2025", 
            fee: ( <> <div>₹7,500 (For New students )</div>  <div>₹7,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Salem/TNPSC-GroupI-Prelims-B2-2025-Salem.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
          
        {center:"Coimbatore",mode:( <> <div> Batch II Weekend <br/>(Offline Only)</div></>),start:"21st Mar 2025", 
            fee: ( <> <div>₹7,500 (For New students )</div>  <div>₹7,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Coimbatore/TNPSC-GroupI-Prelims-B2-2025-Coimbatore.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
       

        {center:"Coimbatore",mode:( <> <div> Batch I Weekend <br/>(Offline Only)</div></>),start:"05th Jan 2025", 
            fee: ( <> <div>₹7,500 (For New students )</div>  <div>₹7,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Coimbatore/SIA-2025-TNPSC-GRP-I-PRELIMS-PEELAMEDU-WEEKEND-SCHEDULE.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
       
        {center:"Namakkal",mode:( <> <div>Batch I Regular <br/>(Offline Only)</div> </>),start:"3rd Jan 2025", 
            fee: ( <> <div>₹7,500 (For New students )</div>  <div>₹7,000 (For Old Students)</div> </>),  
          cont3:<Link href="/pdf/Tnpsc-GroupI-PrelimsTest-2025/Namakkal/TNPSC-GroupI-Prelims-TS-2025-Namakkal.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},  
       
        ]  
        

    return (
        <>

            <Head>
                <meta charset="UTF-8" />
                
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="robots" content="noodp,noydir" />
                <meta name="robots" content="noindex,nofollow" />
                <meta name="robots" content="noindex, nofollow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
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
                    <div className="col pt-md-4">
                    <h1 className={`${styles.pagemaintitle}`} style={{color:"#7f0801"}}>TNPSC Group I Prelims Test Series 2025</h1>
                </div>
                </div>
                <div className="row d-none d-md-block">
                    <div className="col pt-3 pt-md-2">
                        <Image src={Banner} alt="tnpsc-group-i-prelims-test banner" title="TNPSC Group I Prelims Test" className="img-fluid w-100"/>
                    </div>
                </div>

                <div className="row d-block d-md-none">
                    <div className="col pt-3 pt-md-5">
                        <Image src={MobBanner} alt="tnpsc-group-i-prelims-test banner" title="TNPSC Group I Prelims Test" className="img-fluid w-100"/>
                    </div>
                </div> 
            </div>


       {/* table */}
          <section  id="courseandfees">
                <div className="container pt-xl-4" >
                    <div className="row">
                        <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#7f0801" }}>Center</div>
                        <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#7f0801" }}>Mode</div>
                        <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#7f0801" }}>Starts on</div>
                        <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#7f0801" }}>Fee</div>
                        <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#7f0801" }}>Schedule</div>
                        <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#7f0801" }}>Payment</div>
                        <hr/>
                    </div>
                    
                    {feestructure3.map((item,index)=>(
                        <div className={`${styles.facultyborder3} row`}>
                        <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2`}>Center</div>
                            <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-0 text-center pt-2 pt-md-0`}>{item.center}</div>
                        <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2`}>Mode</div>
                            <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-0 text-center pt-2 pt-md-0  pb-md-3`}>{item.mode}</div>
                        <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2`}>Starts on</div>
                            <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-0 text-center pt-2 pt-md-0`}>{item.start}</div>
                        <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2`}>Fee</div>
                            <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-0 text-center pt-2 pt-md-0`}>{item.fee}</div>
                        <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2`}>Schedule</div>
                            <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-0 text-center pt-2 pt-md-0`}>{item.cont3}</div>
                        <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2 `}>Payment</div>
                        <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-2 text-center pt-2 pt-md-0`}>
                        <a href="https://admissionsv1.shankariasacademy.com/" target="_blank"> <button className={`${styles.normalbutton1} btn btn-danger`}> Pay Now</button></a>
                        </div>
                        <hr/>

                        </div>
                    ))} 
                    
                </div>
	       </section> 

            <Interest />
            <Footer />
        </>
    )
}
export default Tnpsc_Group_One_Prelims_Test_series;
