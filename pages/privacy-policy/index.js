import Head from "next/head"
import styles from "./privacy.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const Privacy_policy = () => {

    return (
        <>
        <Head>
            <meta charset="UTF-8" />
            
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="robots" content="noodp,noydir" />
            <meta name="robots" content="noindex" />
            <meta name="googlebot" content="noindex"/>
            
            <meta property="article:modified_time" content="2024-01-25T05:43:44+00:00" />
            <title>Privacy Policy</title>
            <meta name="title" content="" />
            <meta name="description" content="" />
            <link rel="canonical" href="" />
        </Head>

            <Navbar title="about" />

            <div className="container">
                <div className="row">
                    <div className="col pt-3 pt-md-5">
                        <h1 className={`${styles.pagemaintitle}`}>Privacy Policy</h1>
                    </div>
                </div>
                <div className="row py-3">
                    <div className="col-md-11 col-12">
                        <p className={`${styles.acheivername}`}>Privacy Policy - Shankar IAS Academy</p>
                        <p className={`${styles.acheiverrank} `}>The Shankar IAS Academy Website and Mobile application does not automatically capture any specific personal information from you without your consent, (like name, phone number or e-mail address), that allows us to identify you individually.</p>
                        <p className={`${styles.acheiverrank} pt-2`}>f the application requests you to provide personal information, for registration or other activities ,you will be informed for the particular purposes for which the information is gathered and adequate security measures will be taken to protect your personal information.</p>
                        <p className={`${styles.acheiverrank} pt-2`}> We do not sell or share any personally identifiable information volunteered on this Portal site to any third party (public/private). Any information provided to this Portal will be protected from loss, misuse, unauthorized access or disclosure, alteration, or destruction to the extent possible.</p>
                        <p className={`${styles.acheiverrank} pt-2`}>This portal gathers certain information about the User, such as Internet protocol (IP) addresses, domain name, browser type, operating system, the date and time of the visit and the pages visited. However, no attempt is made to link these addresses with the identity of individuals visiting this site unless an attempt to damage the site has been detected or the department wants such information for any specific queries.</p>
                    </div>
                </div>

                <div className="row py-2">
                    <div className="col-md-11 col-12">
                        <p className={`${styles.acheivername} mb-0`}>Hyper Linking Policy</p>
                        <p className={`${styles.acheivername1}`}>Links to external websites/portals</p>
                        <p className={`${styles.acheiverrank} pt-2`}>At places in this Portal, you shall find links to other websites/portals. These links have been placed after careful scrutiny. These links have been placed for users convenience. Organization is not responsible for the contents and reliability of the linked websites and does not necessarily endorse the views expressed in them.</p>
                        <p className={`${styles.acheiverrank} pt-2`}>Mere presence of the link or its listing on this Portal should not be assumed as endorsement of any kind. We cannot guarantee that these links will work all the time and we have no control over availability of linked pages. Links to this Portal by other websites</p>
                        <p className={`${styles.acheiverrank} pt-3`}>We do not object to you linking directly to the information that is hosted on this Portal and no prior permission is required for the same. However, we would like you to inform us about any links provided to this Portal so that you can be informed of any changes or updation that are carried on therein. Also, we do not permit our pages to be loaded into frames on any third party sites. The pages belonging to this Portal must load into a newly opened browser window of the User.</p>
                    </div>
                </div>


                <div className="row py-2">
                    <div className="col-md-11 col-12">
                        <p className={`${styles.acheivername} mb-0`}>User Information Collection & Communication Policy</p>
                        <p className={`${styles.acheiverrank} pt-2`}>When you voluntarily send us electronic mail / fillup the form, we will keep a record of this information so that we can respond to you. We only collect information from you when you register on our site or fill out a form. Also, when filling out a form on our site, you may be asked to enter your: name, e-mail address or phone number. You may, however, visit our site anonymously. In case you have submitted your personal information and contact details, we reserve the rights to Call, SMS, Email or WhatsApp about our products and offers, even if your number has DND activated on it.</p>
                        
                    </div>
                </div>

                <div className="row py-2">
                    <div className="col-md-11 col-12">
                        <p className={`${styles.acheivername}`}>Copyright Policy</p>
                        <p className={`${styles.acheiverrank} pt-2`}>The contents published in this portal are primarily owned by the Shankar IAS Academy. Material featured on this Portal shall not be reproduced free of charge without taking proper permission from the respective Shankar IAS Academy signing authority. Wherever the material is being published or issued to others, the source must be prominently acknowledged. However, the permission to reproduce this material shall not extend to any material which is identified as being copyright of a third party. Authorisation to reproduce such material must be obtained from the departments/copyright holders concerned.</p>
                        <p className={`${styles.acheiverrank} pt-3`}>Policy statements updated as on March  2025</p>
                    </div>
                </div>

            </div>

            <Footer />
        </>
    )
}

export default Privacy_policy