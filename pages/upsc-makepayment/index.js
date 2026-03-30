import React, { useState } from "react";
import Image from "next/image";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "../upsc-environment-book/upsc-environment-book.module.css";
//import QRCode from "qrcode.react";
//import qrscan from "../../assets/images/upsc/984093163771_QRCode-2/984093163771_QRCode-2.png";

const makepayment = () => {

  const [upiUrl, setUpiUrl] = useState("");
  const [showQR, setShowQR] = useState(false);

  const generateUPI = () => {
    const baseUrl ="upi://pay?pa=MSSHANKARIASACADEMYBOOKPUBLICATIONS.eazypay@icici&pn=M/S.SHANKAR IAS ACADEMY BOOK PUBLICATIONS&cu=INR&am=750&mc=NULL";
    
    // Generate unique transaction ID
    const transactionId = "EZYS" + Date.now();

    // Construct final UPI URL
    const fullUrl = `${baseUrl}&tr=${transactionId}`;
    setUpiUrl(fullUrl);
    setShowQR(true);
  };

  const handleUPIClick = () => {
    // Opens UPI link in user's app (mobile) or QR displayed for desktop
    window.location.href = upiUrl;
  };
 
  return (  
      <>
  <title>UPSC Environment Book</title>
  <Navbar title="upsc" />

  <div className="container">
      <div className="row">
        <div className="col pt-3 pt-md-4">
          <h1 className={`${styles.pagemaintitle}`}>UPSC Environment Book</h1>
        </div>
      </div>
  </div>

  <div className="container">
    <div className="row py-3">
        <div className="col-lg-8 offset-lg-2 col-12 pt-1">
           <div className="col-lg-8 offset-lg-2 col-12 pt-1">
      <div className="container-fluid gx-0">
        <div className="row">
          <div className={`${styles.section1bgbox} col p-5 text-center`}>
            <div className={`${styles.sectionsubtitle}`}>
              Make Payment to buy UPSC Environment Book
            </div>
            <div className={`${styles.acheiverrank} pt-2`}>
              If you are accessing from mobile, click the 'Buy Now' button below to redirect to UPI payment app
            </div>

            {/* BUY NOW BUTTON */}
            <div className="my-auto text-center">
              <p className="mt-3">
                <button
                  className={`${styles.normalbutton}`}
                  type="button"
                  onClick={generateUPI}
                >
                  Buy Now ₹750
                </button>
              </p>
            </div>

            {/* QR CODE SECTION */}
            {showQR && (
              <div className="text-center mt-4">
                <div className={`${styles.acheivername} mb-2`}>
                  Scan the QR code below to make payment
                </div>
                <QRCode
                  value={upiUrl}
                  size={180}
                  includeMargin={true}
                  className="mx-auto d-block"
                />
                <p className={`${styles.acheiverrank} mt-3`}>
                  <a
                    href={upiUrl}
                    className={`${styles.normalbutton}`}
                    onClick={handleUPIClick}
                  >
                    Open UPI App
                  </a>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
        </div>

         {/*<div className="col-lg-5 col-12 pt-1">
              <div className="container-fluid">
                  <div className="row">
                      <div className="col pt-lg-0 pt-sm-3">
                          <div className={`${styles.sectionsubtitle}`}>Thank you!</div>
                          <div className={`${styles.acheiverrank} pt-2`}>We received your delivery details.</div>
                          <div className={`${styles.acheiverrank}`}>Kindly Share Payment Details to the following number on WhatsApp or Write to the given mail ID</div>
                          <div className={`${styles.acheiverrank} pt-2`}>Mobile No: 9087237000 <br/> Email Id: siadistributions@shankarias.in</div>
                                    {/* <div className={`${styles.sectionsubtitle} pt-4 pb-2`}>Delivery Details</div>
                                    <div className={`${styles.acheiverrank} `}>Name : John Doe <br/> Phone No : 98765 43210 <br/>Email Address : john@gmail.com <br/>Address : 12, New Street, Chennai 600 002</div> 
                      </div>
                  </div>
              </div> 
        </div>*/}
    </div>
  </div>

  <Footer />
    </>
  )
}

export default makepayment