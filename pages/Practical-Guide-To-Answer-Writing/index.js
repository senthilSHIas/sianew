import styles from "./practical.module.css";
import ReCAPTCHA from "react-google-recaptcha";
import { createUser } from "../../components/Service/Userservice";
import { useState } from "react";
import dynamic from 'next/dynamic';
const Otpverification = dynamic(()=>import("../../components/Modal/Otpverification"));
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import practical from "../../assets/images/upsc/Practical Guide.png";
import Image from "next/image";
import Head from "next/head";
const Practical = (props) => {

    const [verified, setverified] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [modalOtp, setModalOtp] = useState(false);
    const [modalOtpstatus, setmodalOtpstatus] = useState(null);
    const [captchaerror, setcaptchaerror] = useState(undefined);
    function onChange(value) {
        if (value == null) {
            setverified(false);
        }
        else {

            setverified(true);
        }
    }
    async function handleOnSubmit(e) {

        e.preventDefault();
        if (verified) {
            const formData = {};
            formData['formType'] = "PracticalGuideToAnswerWriting";
            formData['title'] = "Practical Guide To Answer Writing";
            formData['branch'] = props.branchname;
            Array.from(e.currentTarget.elements).forEach(field => {
                if (!field.name) return;
                formData[field.name] = field.value;
            });
            formData['countryCode'] = "+91";
            formData['phoneNo'] = formData['phoneNo'].substring(formData['phoneNo'].indexOf(' ') + 1).trim().replace(/[^0-9]/g, "");
            setIsLoading(true);

            createUser(formData)
                .then(response => {

                    setModalOtp(true);
                    setmodalOtpstatus(response.message);

                    window.grecaptcha.reset(setverified);
                    setverified(false);
                    setvaluephno(undefined);
                    document.getElementById("PracticalGuide").reset();
                    setIsLoading(false);
                })
                .catch(error => {
                    setModalOtp(true);
                    setmodalOtpstatus("failure");

                    window.grecaptcha.reset(setverified);
                    setverified(false);
                    setIsLoading(false);
                })

        }
        else {
            setcaptchaerror(true);
            setTimeout(() => {
                setcaptchaerror(false);
            }, 3000);

        }
    }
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
                <title>Practical Guide to Answer Writing - Shankar IAS Academy</title>
                <meta name="title" content="Practical Guide to Answer Writing - Shankar IAS Academy" />
                <meta name="description" content="Practical Guide to Answer - Shankar IAS UPSC Practical handbook on answer writing is our humble attempt to bring together some of the commonly accepted" />
                <link rel="canonical" href="https://www.shankariasacademy.com/practical-guide-to-answer-writing/" />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Practical Guide to Answer Writing - Shankar IAS Academy" />
                <meta property="og:description" content="Practical Guide to Answer - Shankar IAS UPSC Practical handbook on answer writing is our humble attempt to bring together some of the commonly accepted" />
                <meta property="og:url" content="https://www.shankariasacademy.com/practical-guide-to-answer-writing/" />
                <meta property="og:site_name" content="Shankar IAS Academy" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@shankarias" />
              </Head>

<Navbar title="Practical-Guide" />
            {isLoading &&
                <div class="APIPreLoader" id="APIPreLoader">
                    <div class="loader">Loading...</div>
                </div>
            }
            <Otpverification show={modalOtp} title={modalOtpstatus} frompage="PracticalGuideToAnswerWriting" onHide={() => setModalOtp(false)} />

            <div className="container"> 
  <div className="row">
  <div className="col pt-3 pt-md-5">
    <h1 className={`${styles.pagemaintitle}`}>Practical Guide To Answer Writing</h1>
  </div>
</div>

<div className="row">
  <div className="col pt-2 mb-3">
            <Image
              src={practical}
              className="img-fluid w-100"
              alt="Classroom and online coaching"
              title="Classroom and online coaching"
            />
  </div>
</div>
</div>
            <div className="">
                <div className="row mx-auto pt-3" style={{ background: "#FFF2F2 0% 0% no-repeat padding-box", opacity: "1" }}>

                    <div className="container pt-4">
                       
                        <div className="row">

                            <div className="col-md-8 col-12 mx-auto">
                                 <p className={`${styles.contactheader}`}>Practical Guide to Answer Writing - Shankar IAS Academy</p>
                                <form onSubmit={handleOnSubmit} id="PracticalGuide" autoComplete="off">

                                    <div className="row pt-4">

                                        <div className="col-12 col-lg-3">
                                            <div className="mb-4">
                                                <input type="text" className={`${styles.acheiverrank} form-control`} placeholder="Name" autoComplete="off" name="name" minLength="1" required />
                                            </div>
                                        </div>

                                        <div className="col-12 col-lg-3">
                                            <div className="mb-4">
                                                <input type="email" className={`${styles.acheiverrank} form-control`} placeholder="Email Address" autoComplete="off" name="emailAddress" pattern="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$" aria-describedby="emailHelp" required />
                                            </div>
                                        </div>

                                        <div className="col-12 col-lg-3">
                                            <div className="mb-4">
                                            <input type="number" className={`${styles.acheiverrank} form-control`} name="phoneNo" placeholder="Phone No*" pattern="[0-9]{10}" maxlength="10" required />
                                            </div>
                                        </div>

                                    </div>
                                    <div className="col-12">
                                        <div className="d-flex flex-wrap mb-3">
                                            <div className="me-3 mt-2">
                                                <ReCAPTCHA className={`${styles.captcha}`}
                                                    sitekey="6LcnfZ0lAAAAAJgHlHwqnKD926Gcgu6jlrHRgMQI"
                                                    onChange={onChange}

                                                />
                                                <div className="">
                                                    {captchaerror && <div className="text-danger text-center captachafont">Please verify the captcha!</div>}
                                                </div>
                                            </div>

                                            <div className="my-auto">
                                                <p className="mt-3"><button className={`${styles.normalbutton}`} type="submit">Send OTP</button></p>
                                            </div>
                                        </div>
                                    </div>


                                </form>

                            </div>

                        </div>

                    </div>

                </div>
            </div>

            <div className="container-fluid" style={{ background: "#F4F6F8 0% 0% no-repeat padding-box",opacity: "1" }}>
                <div className="container">
                    <div className="row pt-4">
                        <div className="col">
                              <p className={`${styles.contactheader}`}>ShankarIAS Practical Guide to Answer Writing</p>
                              <p className={`${styles.acheiverrank} `}>Shankar IAS Practical handbook on answer writing is our humble attempt to bring together some of the commonly accepted practices in answer writing along with our learnings on the same. The Mainstorming team has been guiding students over the last decade, helping over 1000 candidates secure ranks in civil service examination. We don’t claim this book to be a panacea for all your answer writing concerns, however it will give you a reasonable understanding. </p>
                              <p className={`${styles.acheiverrank} `}>When we sat down to compile this book our attempt was to provide practical solutions and best practices anyone can emulate. We have tried to use previous year CSE questions extensively to substantiate our point of view. We have also provided relevant screenshots and answer sheets of toppers to help you observe and apply the learnings in practice. The book has a limitation in sharing the journey of a topper, and the progress they achieved through practice. Observational learning requires observational skills and is person centric. While adapting and emulating them, it is important to know what best practices to choose , what techniques to learn and most importantly how to use them in an effective manner. However most students do not apply their learnings and practice or experiment with answer writing. Just reading the content will not be suffcient, you need to sharpen your weapons with practice before you enter the battle field.</p>
                              <p className={`${styles.acheiverrank} `}>We have put our heart and soul in compiling this book, we hope it helps you improve your answer writing skills. The hard-earned skills and techniques which we are sharing will continue to help a growing number of toppers over the coming years. We hope you will be one of them.</p>
                        </div>
                    </div>
                </div>
            </div>
<Footer />
        </>
    )
}
export default Practical;