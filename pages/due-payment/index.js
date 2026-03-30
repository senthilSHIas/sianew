import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./payment.module.css";
import UPSC_environment_book_Form from "./payment-form";
import qrscan from "../../assets/images/upsc/DuePayment/QRDuePay.png";

const upsc_environmentbook = () => {

  const jsonLd ={
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "",
    "description": "",
   
    "image":
    "",
    "author": {
    "@type": "",
    "name": ""
    },
    "datePublished": "January 2024",
    "publisher": {
    "@type": "EducationalOrganization",
    "name": "Shankar IAS Academy"
    }
}
 
    return (  
      <>

        <Head>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd,null, "\t") .replaceAll("],\n\t\"", "],\n\n\t\"") }} />
            <meta charset="UTF-8" />
            
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="robots" content="noodp,noydir" />
            <meta name="robots" content="noindex,nofollow" />
            <meta name="robots" content="noindex, nofollow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
            <title>Due Payment | Shankar IAS Academy</title>
            
           
        </Head>

  <Navbar title="upsc" />

  <div className="container">
   <div className="row">
    <div className="col pt-3 pt-md-4">
      <h1 className={`${styles.pagemaintitle}`}>Due Payment</h1>
    </div>
  </div>
  </div>


  <div className="container">
        <div className="row py-5">

           
            <div className="col-lg-6 col-12 pt-1">
                <div className="container-fluid gx-0">
                    <div className="row">
                        <div className={`${styles.section1bgbox} col p-5`}>
                            <div className={`${styles.sectionsubtitle} pt-2`}>Make your due payment.</div>
                           {/* <div className={`${styles.acheiverrank} pt-2`}>If you are accessing from mobile, click the 'Pay Now' button below to redirect to UPI payment app</div>
                            <div className="my-3">
                             <Link href="upi://pay?pa=MSSHANKARIASACADEMYBOOKPUBLICATIONS.eazypay@icici&pn=M/S.SHANKAR IAS ACADEMY BOOK&cu=INR"><button className={`${styles.normalbutton}`} type="submit" > Pay Now</button></Link>
                            </div> */}
                     
                     <div className={`${styles .acheivername}pt-2`}>Scan the QR code below to make payment</div>
                    <div className="col-12 col-md-6 pt-2">
                     <Image
                src={qrscan}
                className="img-fluid pt-3"
                alt="DuepayamentQrscan"
                title="Duepayament QR Scan"
                />
                </div>
                        </div>
                    </div>
                </div>
                </div>

                <div className="col-lg-5 col-12 pt-1">
             <div className={`${styles.bground}`}>
                <div className="container-fluid">
                    <div className="row">
                        <div className="col pt-lg-0 pt-sm-3">
                          <UPSC_environment_book_Form />
                        </div>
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

export default upsc_environmentbook
