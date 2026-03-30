import Head from "next/head"
import styles from "../privacy-policy/privacy.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const Terms_and_conditions = () => {

    const termscontent =[
        {heading:"Acceptance of Terms", content:"By accessing and using the website https://www.shankariasacademy.com/ ('the Website'), you agree to comply with and be bound by these Terms and Conditions. If you do not agree with any part of these terms, please refrain from using the Website."},
        {heading:"Age Restriction", content:"By utilizing this website, you affirm that you have reached the age of majority in your state or province of residence. Alternatively, if you are the age of majority in your state or province of residence, you confirm that you have provided consent for any of your minor dependents to use this site."},
        {heading:"Changes to Terms", content:"Shankar IAS Academy reserves the right to update or modify these Terms and Conditions at any time without prior notice. Continued use of the Website after changes implies acceptance of the modified terms."},
        {heading:"Use of the Website", content:"You agree to use the Website only for lawful purposes and in accordance with these Terms and Conditions. Any unauthorized use or access may result in termination of your access to the Website."},
        {heading:"Intellectual Property", content:"All content on the Website, including text, graphics, logos, images, audio clips, and software, is the property of Shankar IAS Academy and is protected by copyright and other intellectual property laws. Unauthorized use of any content may violate copyright, trademark, and other laws."},
        {heading:"User Account", content:"If the Website requires you to create an account, you are responsible for maintaining the confidentiality of your account information and password. You agree to accept responsibility for all activities that occur under your account."},
        {heading:"Card Details", content:"We do not collect Credit/Debit card or Net banking details directly on our website. When you click the 'Pay Now' option, you will be directed to a Secure Payment Gateway or the Bank’s Net Banking website to finalize the transaction. At this point, you will need to input your relevant card details or net banking information on the provided page to complete the transaction.", content1:"Once the transaction is successfully completed, you will be redirected back to our website, where your order details and order number will be displayed. It's important to highlight that we do not retain any Bank-related information in our records, and none of our staff members will have access to or be exposed to this information."},
        {heading:"Third-Party Links", content:"The Website may contain links to third-party websites. Shankar IAS Academy is not responsible for the content, accuracy, or opinions expressed on such websites, and inclusion of any link does not imply endorsement."},
        {heading:"Disclaimers", content:"The content on the Website is provided for general informational purposes only. Shankar IAS Academy makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the Website or the information, products, services, or related graphics contained on the Website."},
        {heading:"Limitation of Liability", content:"Shankar IAS Academy shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising out of your access to or use of the Website."},
        {heading:"Indemnification", content:"You agree to indemnify and hold Shankar IAS Academy, its affiliates, officers, employees, and agents harmless from any claims, liabilities, damages, costs, and expenses, including attorneys' fees, arising out of your use of the Website or violation of these Terms and Conditions."}
    ]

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
            <title></title>
            <meta name="title" content="" />
            <meta name="description" content="" />
            <link rel="canonical" href="" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content="" />
            <meta property="og:description" content="" />
            <meta property="og:url" content="" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
        </Head>

            <Navbar title="about" />

            <div className="container">
                <div className="row">
                    <div className="col pt-3 pt-md-5">
                        <h1 className={`${styles.pagemaintitle}`}>Shankar IAS Academy - Terms and Conditions</h1>
                    </div>
                </div>
                {termscontent.map((item,index)=>(
                <div className="row py-3" key={index}>
                    <div className="col-xl-10 col-lg-11 col-12">
                        <p className={`${styles.acheivername}`}>{item.heading}</p>
                        <p className={`${styles.acheiverrank} `}>{item.content}</p>
                        <p className={`${styles.acheiverrank} `}>{item.content1}</p>
                    </div>
                </div>
                ))}
            </div>

            <Footer />
        </>
    )
}

export default Terms_and_conditions