import Image from "next/image"
import styles from "../upsc-prestorming-prelims-test-series-thankyou/thankyou.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Link from "next/link";
import Head from "next/head";
import thankyou from "../../assets/images/upsc/thank you.png";

const Career_Thankyou = () => {
   
    return (
        <>

         <Head>
            <meta charset="UTF-8" />
            <link rel="icon" href="./logo.png" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="robots" content="noodp,noydir" />
            <meta name="robots" content="noindex,nofollow" />
            <meta name="robots" content="noindex,nofollow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
            <meta property="article:publisher" content="https://www.facebook.com/shankariasacademy" />
            <meta property="article:modified_time" content="2024-01-25T05:43:44+00:00" />
            <title> TNPSC Group II/IIA Prelims State Level Mock Test Thankyou</title>
            <meta name="title" content="TNPSC Group II/IIA Prelims State Level Mock Test Thankyou" />
            <meta name="description" content="" />
		    <meta name="keywords" content="" />
            <link rel="canonical" href="" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content=" " />
            <meta property="og:description" content=" " />
            <meta property="og:url" content="" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
        </Head>


        <Navbar title="career" />
            <div className="container-fluid " style={{backgroundColor:"#F4F6F8"}}>
                <div className="row">
                    <div className="col py-5 my-md-3">
                        <div className="container">
                            <div className="row">
                                <div className="col px-0 text-center py-5">
                                    <Image src={thankyou} className="img-fluid " alt="Thank you" title="Thank you"/>
                                    
                                    <p className={`${styles.thankssubpara} pt-3`}>Congratulations! Your registration was completed successfully.</p>
                                    <Link href="/tnpsc-group-II-IIA-prelims-mock-test"><button className={`${styles.normalbutton}`} >Back</button></Link>
                                    
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
                

            
    <Footer />

        </>
    )
}

export default Career_Thankyou