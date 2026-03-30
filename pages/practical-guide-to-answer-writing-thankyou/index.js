import Image from "next/image"
import styles from "../upsc-prestorming-prelims-test-series-thankyou/thankyou.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Link from "next/link";
import thankyou from "../../assets/images/upsc/thank you.png";

const PracticalGuideTo_AnswerWriting_Thankyou = () => {
   
    return (
        <>
        <Navbar title="career" />
            <div className="container-fluid " style={{backgroundColor:"#F4F6F8"}}>
                <div className="row">
                    <div className="col py-5 my-md-3">
                        <div className="container">
                            <div className="row">
                                <div className="col px-0 text-center py-5">
                                    <Image src={thankyou} className="img-fluid " alt="Thank you" title="Thank you"/>
                                    <p className={`${styles.thankspara} pt-3`}>Thank you for Registering for <br/> Shankar IAS Practical Guide to Answer Writing. </p>
                                    <p className={`${styles.thankssubpara} pt-3`}>This book is an attempt to kickstart your UPSC journey in the right direction if you are a beginner and with <br/> the required course corrections if you are not. To all of you who are beginners and those who need a <br/> course correction, feel free to reach out to Shankar IAS, we would be happy to help you.</p>
                                    <Link href="/pdf/Practical Guide To Answer Writing/Practical+Answer+Guide+2022.pdf" target="_blank"><button className={`${styles.normalbutton}`} >View book</button></Link>
                                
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

export default PracticalGuideTo_AnswerWriting_Thankyou