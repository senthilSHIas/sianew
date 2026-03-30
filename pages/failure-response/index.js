import Image from "next/image"
import styles from "./thankyou.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Link from "next/link";
import wrong from "../../assets/images/upsc/wrong.png";

const FailureResponse = () => {
    return (
        <>
        <Navbar title="upsc" />
            <div className="container-fluid" style={{backgroundColor:"#F4F6F8"}}>
                <div className="row">
                    <div className="col">
                        <div className="container py-5">
                            <div className="row py-md-5">
                                <div className="col text-center py-5">
                                    <Image src={wrong} className="img-fluid" alt="Wrong" title="Wrong" />
                                    <p className={`${styles.wrongpara} pt-4 mb-0`}>Something went wrong!</p>
                                    <p className={`${styles.thankssubpara} mb-4`}>The page you are looking for is not found.</p>
                                    <Link href="/home"><button className={`${styles.normalbutton}`}>Back to Home</button></Link>                                   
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
export default FailureResponse;