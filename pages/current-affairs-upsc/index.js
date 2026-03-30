import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./chakra.module.css";
import Head from "next/head";
import Image from 'next/image';
import NewiconA from "../../assets/images/header/pdf-download1.png";
//import Upsdelhibanner from "../../assets/images/upsc/Chakra-web-banner.jpg";
//import MobUpscdelhibanner from "../../assets/images/upsc/Chakra-Mob-banner.jpg";
import Currentaffairs_form from "./currentaffairs.form";


export default function index() {
  const chakra =[
    {list:" Mode: Online/Offline."},  
    {list:" 50+ Current affairs Sessions (34-Prelims and 16-Mains)"},
    {list:" 8 Total tests (6 monthly CA Tests +2 Mock Tests) "},
    
  ]
  return (
    <>
    <Head>
   
                <meta charset="UTF-8" />
                
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="robots" content="noodp,noydir" />
                <meta name="robots" content="noindex,nofollow" />
                <meta name="robots" content="noindex,nofollow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
                <meta property="article:publisher" content="https://www.facebook.com/shankariasacademy" />
                <meta property="article:modified_time" content="2024-01-25T05:43:44+00:00" />
                <title>Chakra UPSC Current Affairs | Shankar IAS Academy</title>
                <meta name="title" content="Chakra UPSC Current Affairs | Shankar IAS Academy" />
                <meta name="description" content=" Chakra UPSC Current Affairs Prelims and Mains: Daily insights, analysis, and key updates to help you excel in both Prelims and Mains exam preparation." />
                <link rel="canonical" href="https://www.shankariasacademy.com/current-affairs-upsc/" />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Chakra UPSC Current Affairs | Shankar IAS Academy" />
                <meta property="og:description" content=" Chakra UPSC Current Affairs Prelims and Mains: Daily insights, analysis, and key updates to help you excel in both Prelims and Mains exam preparation." />
                <meta property="og:url" content="https://www.shankariasacademy.com/current-affairs-upsc/" />
                <meta property="og:site_name" content="Shankar IAS Academy" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@shankarias" />
    </Head>
    <Navbar />
    <div className="container pt-3 ">
       <div className="rows pt-3 pb-3">
          <h1 className={`${styles.sectiontitle}`}>Chakra Current Affairs Program 2024</h1>
      </div>
    </div>

  {/*  <div className="container">
        <div className="row d-none d-md-block">
            <div className="col mb-3">
              <Image
               src={Upsdelhibanner}  
                alt=""
                title="UPSC orientation Test Series 2024"
                className="img-fluid w-100"
              />
            </div>
          </div>

          <div className="row d-block d-md-none">
          <div className="col mb-3">
              <Image
                src={MobUpscdelhibanner}
                alt=""
                title="UPSC orientation"
                className="img-fluid w-100"
              />
            </div>
          </div>
    </div> */}

    <Currentaffairs_form/>

<div className="container pt-3 pb-2 ">
       <div className="rows pt-3 pb-3">
          <h2 className={`${styles.sectiontitlesub}`}><b>Current affairs Holistic Approach towards Knowledge Refreshment and Augmentation</b></h2>
      </div>

 <section className="pt-md-3 pt-lg-4" style={{background: "#F4F6F8 0% 0% no-repeat padding-box" , opacity: "1"}}>
    <div className="container"> 
       <div className="row">
          <div className="col-12 col-xl-4 pt-2 ">
                <div className={`${styles.facultyborder1}  h-100`}>
                    <div className="row pt-3 pb-3">
                        <div className="col-7 col-xl-6 offset-xl-2">
                            <span className={`${styles.from}`}>Start from:</span><br />
                            <span className={`${styles.dateValue}`}>12<sup>th</sup></span><br />
                            <span className={`${styles.monValue}`}>Nov 2024</span>
                        </div>
                        <div className="col-5 col-xl-4 pt-3 pt-xl-0">
                          <Image src="/images/icon/Calender-01.png" alt="clendar" width={50} height={50} />
                        </div>
                    </div>
                </div>
          </div>

          <div className="col-12 col-xl-4 pt-2">
          <div className={`${styles.facultyborder1} h-100`}>
              <div className="row pt-3 pb-3">
                <div className="col-7 col-xl-6 offset-xl-2">
                    <span className={`${styles.from}`}>Timings:</span><br />
                    <span className={`${styles.timeValue} `}>02:30 pm - 05:00 pm</span><br />
                    
                </div>
                <div className="col-5 col-xl-4 pt-3 pt-xl-0">
                  <Image src="/images/icon/clock-01.png" alt="clendar" width={50} height={50} />
                </div>
              </div>
            </div> 
          </div>

          <div className="col-12 col-xl-4 pt-2">
              <div className={`${styles.facultyborder1} h-100`}>    
                <div className="row pt-3 pb-3">
                    <div className="col-7 col-xl-6  offset-xl-2">   
                        <span className={`${styles.from}`}>Fees:</span><br />
                        <span className={`${styles.dayValue}`}>Rs:7500<span className={`${styles.StdValue}`}>(New student)</span></span> <br />
                        <span className={`${styles.dayValue}`}>Rs:6500<span className={`${styles.OldStValue}`}> (Old student)</span></span><br />
                    </div>
                    <div className="col-5 col-xl-4 pt-3 pt-xl-0">
                        <span><a target="_blank" href="https://admissionsv1.shankariasacademy.com/"><button class={`${styles.normalbutton}`} type="submit">Pay Here</button></a></span>
                      </div>
                </div>
              </div>
            </div>
    </div>

    <div className="container">
        <div className="row">
           <div className="col-12 col-xl-6">
              <h2 className={`${styles.Feature} pt-3 mb-0`} >Features</h2>
                <ul className={`${styles.ulclass} ps-1 pt-2`}>
                     {chakra.map((item,index)=>(
                    <li
                           className={`${styles.ulliclass} ${styles.acheiverrank}`}
                           id={styles.acheiverrankspecial} key={index}
                          >
                        <div className="d-inline">
                            <p className={`${styles.ullispan} d-inline`}>
                             {item.list}
                            </p>
                        </div>
                    </li>
                    ))}
                </ul>
          </div>
           <div className="col-12 col-xl-6 text-center pt-5"><a style={{color:"#000",fontSize:"18px"}} href="/pdf/Chakra/Chakra-CurrentAffairs-Brochure-2024.pdf" target="_blank"><Image src={NewiconA} alt="download icon"  className={`${styles.downloadicon}`}/><br />Click Here Schedule</a></div>
        </div>
    </div>
  </div> 
</section>

</div>



{/* <section className="pt-md-3 pt-lg-4" style={{background: "#F4F6F8 0% 0% no-repeat padding-box" , opacity: "1"}}>
    <div className="container mt-5 mb-5">
        <div className="col-12 col-xl-8 offset-xl-2">   
        <div className="row">
     
        <div class=" col-12 col-xl-12 " style={{backgroundColor:"#f4f6f8"}}>
          <div class="py-2" style={{backgroundColor: "#001e62"}}><h2 className={`${styles.tabletitle}`}>Schedule from 1st April 2024 to 26th April 2024</h2></div>
                    <div class="row border-bottom">
								<div class={`${styles.tableheading} col-12 col-md-4 d-none d-md-block`}>Days</div>
								<div class={`${styles.tableheading} col-12 col-md-4 d-none d-md-block`}>Timing</div>
								<div class={`${styles.tableheading} col-12 col-md-4 d-none d-md-block`}>Subject</div>			
					</div>
                 
                <div className="row border-bottom pt-3 pb-3">
                    <div class="col-6 pt-3 d-block d-md-none">Days</div>
                    <div class="col-6 pt-3 col-md-4"><b>Monday</b></div>
                    <div class="col-6 pt-3 d-block d-md-none">Timing</div>
                    <div class="col-6 pt-3 col-md-4">10 am - 01 pm</div>
                    <div class="col-6 pt-3 d-block d-md-none">Subject</div>			
                    <div class="col-6 pt-3 col-md-4">Indian Economy</div> 
                </div> 
                <div class="row border-bottom pt-3 pb-3">
                    <div class="col-6 d-block d-md-none">Days</div>
                    <div class="col-6 col-md-4 pt-3 pb-3"><b>Tuesday</b></div>
                    <div class="col-6 d-block d-md-none">Timing</div>
                    <div class="col-6 col-md-4 pt-3 pb-3">10 am - 01 pm</div>
                    <div class="col-6 d-block d-md-none">Subject</div>			
                    <div class="col-6 col-md-4  pt-3 pb-3">Science & Tech</div> 
                </div>  

                <div class="row border-bottom">
                    <div class="col-6 d-block d-md-none">Days</div>
                    <div class="col-6 col-md-4 pt-3 pb-3"><b>Wednesday</b></div>
                    <div class="col-6 d-block d-md-none">Timing</div>
                    <div class="col-6 col-md-4 pt-3 pb-3">10 am - 01 pm</div>
                    <div class="col-6 d-block d-md-none">Subject</div>			
                    <div class="col-12 col-md-4  pt-3 pb-3">Geography & Places In News</div> 
                </div> 

                <div class="row border-bottom">
                    <div class="col-6 d-block d-md-none">Days</div>
                    <div class="col-6 col-md-4 pt-3 pb-3"><b>Thursday</b></div>
                    <div class="col-6 d-block d-md-none">Timing</div>
                    <div class="col-6 col-md-4 pt-3 pb-3">10 am - 01 pm</div>
                    <div class="col-6 d-block d-md-none">Subject</div>			
                    <div class="col-6 col-md-4  pt-3 pb-3">Indian Polity</div> 
                </div>

                <div class="row border-bottom">
                    <div class="col-6 d-block d-md-none">Days</div>
                    <div class="col-6 col-md-4 pt-3 pb-3"><b>Friday</b></div>
                    <div class="col-6 d-block d-md-none">Timing</div>
                    <div class="col-6 col-md-4 pt-3 pb-3">10 am - 01 pm</div>
                    <div class="col-6 d-block d-md-none">Subject</div>			
                    <div class="col-6 col-md-4  pt-3 pb-3">Environment</div> 
                </div>

                <div class="row border-bottom">
                    <div class="col-6 d-block d-md-none">Days</div>
                    <div class="col-6 col-md-4 pt-3 pb-3"><b>Saturday</b></div>
                    <div class="col-6 d-block d-md-none">Timing</div>
                    <div class="col-6 col-md-8 pt-3 pb-3">50 Question Test On The Discussed Topics</div>
                    <div class="col-6 d-block d-md-none">Subject</div>			
                    
                </div>
                                  
	    </div>
        </div>
        </div>
        </div>
</section> */}


    <Footer />
    </>
  )
}
