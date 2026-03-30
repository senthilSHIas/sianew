import Image from "next/image"
import styles from "./current-affairs.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import icon1 from "../../assets/images/current-affairs/news.png"
import icon2 from "../../assets/images/current-affairs/daily quiz.png"
import icon3 from "../../assets/images/current-affairs/answer.png"
import icon4 from "../../assets/images/current-affairs/civils.png"
import icon5 from "../../assets/images/current-affairs/general studies.png"
import icon6 from "../../assets/images/current-affairs/downloads.png"
import icon7 from "../../assets/images/current-affairs/job notifications.png"
import icon8 from "../../assets/images/current-affairs/online test series.png"
import icon9 from "../../assets/images/current-affairs/toppers corner.png"
import Link from "next/link";
import Head from "next/head";

const CurrentAffair = () => {
const data = [
    {image:icon1, alt:"Daily News", cont:"Daily News", link:"https://www.shankariasparliament.com/current-affairs"},
    {image:icon2, alt:"Daily Current Affairs Quiz", cont:"Daily Current Affairs Quiz", link:"https://www.shankariasparliament.com/upsc-prelims-free-mock-test"},
    {image:icon3, alt:"Daily Answer Writing", cont:"Daily Answer Writing", link:"https://www.shankariasparliament.com/mainstorming"},
    {image:icon4, alt:"Civispedia", cont:"Civispedia", link:"https://www.shankariasparliament.com/upsc-current-affairs-videos"},
    {image:icon5, alt:"General Studies", cont:"General Studies", link:"https://www.shankariasparliament.com/beginners-column"},
    {image:icon6, alt:"Downloads", cont:"Downloads", link:"https://www.shankariasparliament.com/downloads"},
    {image:icon7, alt:"Job Notifications", cont:"Job Notifications", link:"https://www.shankariasparliament.com/job-notifications"},
    {image:icon8, alt:"Online Test Series", cont:"Online Test Series", link:"/upsc-optional-test-series"},
    {image:icon9, alt:"Toppers Corner", cont:"Toppers Corner", link:"https://www.shankariasparliament.com/upsc-toppers-list/2024"},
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
                <title>Current Affairs | Shankar IAS Academy</title>
                <meta name="title" content="Current Affairs | Shankar IAS Academy" />
                <meta name="description" content="Master Current Affairs with Shankar IAS Academy. Access timely updates, comprehensive analysis, and expert commentary for UPSC success." />
                <link rel="canonical" href="https://www.shankariasacademy.com/current-affairs/" />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Current Affairs | Shankar IAS Academy" />
                <meta property="og:description" content="Master Current Affairs with Shankar IAS Academy. Access timely updates, comprehensive analysis, and expert commentary for UPSC success." />
                <meta property="og:url" content="https://www.shankariasacademy.com/current-affairs/" />
                <meta property="og:site_name" content="Shankar IAS Academy" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@shankarias" />
              </Head>
        <Navbar title="upsc" />
        <div className="container">
            <div className="row">
            <div className="col pt-3 pt-md-5">
                <h1 className={`${styles.pagemaintitle}`}>Current Affairs</h1>
            </div>
            </div>
      </div>

        <div className="container">
        <div className="row">
        {data.map((items,i) =>(
          <div key={i} className="col-xl-4 col-md-6 col-lg-6 mb-3 mb-md-4 col-12">
              <Link target="_blank" href={items.link} rel="noopener noreferrer">
                <div className={`${styles.box} p-3 p-md-4 h-100 border`}>
                <Image src={items.image} width={64} height={64} alt={items.alt} className="img-fluid" />
                    <span className={`${styles.content} mx-3`}>
                      {items.cont}
                    </span>
                </div>
              </Link>
              </div>
            ))}
        </div>
      </div> 
      <div className={`${styles.bg} container-fluid py-5 mt-4 mt-md-5`}>
        <div className="container">
          <h2 className={`${styles.sectiontitle} `}>An Introduction to IAS Parliament</h2>
          <p className={`${styles.acheiverrank}`}>In 2016, Shankar IAS Academy launched the <span className={`${styles.redtext}`}>‘IAS Parliament’</span> initiative with the goal of assisting UPSC aspirants with their daily current affairs preparation for all UPSC CSE stages. It is specially designed to help beginners by explaining every part of the news properly and concisely. </p>
          <p className={`${styles.acheiverrank}`}>With the help of our <span className={`${styles.redtext}`}>‘Current Affairs’</span> section, we intend to comprehensively cover every day's current events relevant for the UPSC CSE Prelims and Mains exams from various sources, such as PIB, The Hindu, The Business Line, The Indian Express, Business Standard, Livemint, etc. </p>
          <p className={`${styles.acheiverrank}`}>The <span className={`${styles.redtext}`}>‘Prelim Bits’</span> section places a strong emphasis on news stories that are crucial for the UPSC CSE Prelims. The structure of the article makes it easier for the candidates to manage the dynamic nature of prelims questions.</p>
          <p className={`${styles.acheiverrank}`}>In our <span className={`${styles.redtext}`}>‘Daily News’</span> section, we provide daily news articles by deconstructing complexly worded news items, rearranging them logically, and adding missing facts and numbers that are vital for the UPSC CSE Mains. </p>
          <p className={`${styles.acheiverrank}`}>Each section of our <span className={`${styles.redtext}`}>‘Daily Tests’</span> unit has practice questions that are primarily intended to raise your Prelims score and give you writing practice for the Mains.</p>
          <p className={`${styles.acheiverrank}`}>Our biggest area of expertise is the <span className={`${styles.redtext}`}>‘Downloads’</span> section, where students can access a wide range of compilations to revise and enhance their preparation. We offer <span className={`${styles.redtext}`}>Monthly Current Affairs Magazine</span> as well as yearly subject-specific collections <span className={`${styles.redtext}`}>(Target 2022 and Mainstorming 2022)</span> that are designed exclusively to ace Prelims and Mains exams. </p>
          <p className={`${styles.acheiverrank}`}>Our compilations of the <span className={`${styles.redtext}`}>‘Budget and Economic Survey’</span> are shown as infographics that emphasise and summarise the key points in the publication.</p>
          <button className={`${styles.normalbutton2} mb-3`}>
            <Link href="#" className={`${styles.btntext}`}>Download</Link>
          </button>
          <p className={`${styles.acheiverrank}`}>Additionally, in order to aid candidates in their interview preparation, we also offer the <span className={`${styles.redtext}`}>‘Gist of other Journals’</span>, including Yojana, Kurukshetra, Science Monthly, IDSA, and EPW that provide clear perspectives on every problem. </p>
          <p className={`${styles.acheiverrank}`}>Toppers from CSE 2020 and 2021's model answer scripts are posted in the <span className={`${styles.redtext}`}>‘Toppers Corner’</span> to present an outline on answer structuring, content enrichment and paper presentation. </p>
          <p className={`${styles.acheiverrank}`}>Thus, IAS Parliament, with the motto <span className={`${styles.redtext}`}>"Information is Empowering"</span>, has adapted dynamically to the new UPSC CSE pattern to assist students in enhancing their knowledge and realising their dream of joining the civil service.</p>
        </div>
      </div>

        <Footer />

        </>
    )
}
export default CurrentAffair;