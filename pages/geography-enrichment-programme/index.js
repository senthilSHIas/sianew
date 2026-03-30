import Image from "next/image";
import styles from "./geography-enrichment-programme.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Interest from "../../components/might-be-interest";
//import Group1preliminary from "../../assets/images/upsc/Geography-optional-webbanner.jpg";
import Head from "next/head";
import Link from "next/link";
const Geography_enrichment_programme = () => {
    
   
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
                <title>Geography Enrichment Programme - Shankar IAS Academy</title>
                <meta name="title" content="Geography Enrichment Programme - Shankar IAS Academy" />
                <meta name="description" content="Geography Enrichment Programme - Shankar IAS Academy" />
                <link rel="canonical" href="https://www.shankariasacademy.com/geography-enrichment-programme/" />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Geography Enrichment Programme - Shankar IAS Academy" />
                <meta property="og:description" content="Geography Enrichment Programme - Shankar IAS Academy" />
                <meta property="og:url" content="https://www.shankariasacademy.com/geography-enrichment-programme/" />
                <meta property="og:site_name" content="Shankar IAS Academy" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@shankarias" />
              </Head> 
    
        <Navbar title="upsc" />
        
        <div className="container">

            <div className="row">
            <div className="col pt-3 pt-md-5">
                <h1 className={`${styles.pagemaintitle}`}>Geography Enrichment Programme</h1>
            </div>
            </div>

           {/* <div className="row">
            <div className="col pt-2 mb-3">
                <Image src={Group1preliminary} alt="Geography-optional-webbanner" title="Geography Enrichment Programme" className="img-fluid w-100"/>
            </div>
            </div> */}

            <div className="row pt-2">
            <div className="col-md-9 col-12">
                <h2 className={`${styles.sectiontitle} mb-0`}>Geography Enrichment Programme</h2>
                <p className={`${styles.sectionsubtitle} mb-0`}>Geography Optional</p>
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
                            <td className={`${styles.tableheading}`} id={styles.bgcolor}>Optional<br/></td>
                            <td className={`${styles.tableheading}`} id={styles.bgcolor}>Starts on<br/></td>
                            <td className={`${styles.tableheading}`} id={styles.bgcolor}>Fees<br/></td>
                            {/* <td className={`${styles.tableheading}`}>Schedule<br/></td> */}
                            <td className={`${styles.tableheading}`} id={styles.bgcolor}>Admission<br/></td>
                        </tr>
                 </thead>
                 <tbody>
                        <tr className="pt-2">
                            <td className={`${styles.tablepara}`}>Geography Foundation Programme - 2024<br/></td>
                            <td className={`${styles.tablepara} `}>20th January 2024 <br/>Weekend Classes -(09:00 am to 12:00 pm) and (02:00 am to 05:00 pm) </td>
                            <td className={`${styles.tablepara}`}>₹ 35,100 </td>
                            {/* <td><Link href="/pdf/Geography-Optional-Enrichment/Geography-Optional-Enrichment-with-Test-Series-2024_25-Final-Enrichment-Schedule-5.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></td> */}
                            <td><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></td>
                            
                        </tr>
                        
                       
                    </tbody>
              </table>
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

export default Geography_enrichment_programme
