import React from "react";
import Image from "next/image";
import styles from "./upsc-mains-test-series-2023.module.css";
import Link from "next/link";
import NewiconA from "../../assets/images/header/pdf-download1.png";
import redrightarrow from "../../assets/images/contact/redrightarrow.png";
import check from "../../assets/images/upsc/check.png";

const UPSC_Main_Test_Series_2023 = () => {

    return (
        <>

{/*<div className="container pt-4 pb-4"  style={{background: '#F4F6F8'}}>
  <div className="col-12 text-center pt-4  pb-4 ">
     <h3 className={`${styles.acheivertitle} text-center pb-4 mb-0`}>Moksha detailed test schedule will be available on 25th May 2025.</h3>
     <span className="d-block pt-2 ">  <a className='text-danger' target='_blank' href="https://www.shankariasacademy.com/pdf/moksha-mains/moksha-2025/Moksha-2025-26-Pamphlet.pdf">Moksha Brochure 2025</a> <Image src={NewiconA} alt="download icon"  className={`${styles.downloadicon}`}/> </span>
  </div>
</div> */}
            

 <div className="container-fluid py-3 py-md-4 pt-xl-5" id="gsttestseries">
    <div style={{background: '', opacity: '1'}}>
     <div className="row">
        <div className="col">
            <div className="container d-none d-md-block d-lg-block">
                <div className="row">
                        <div className= {`${styles.tablebg} col-12 border col-md-4 text-center d-none d-md-block`}>
                            <h6 className="pb-3 mt-3"style={{fontWeight:"500"}} >Choose Your Best Fit</h6>
                        </div>
                        <div className={`${styles.tablebg} col-12 border col-md-4 text-center d-none d-md-block`}>
                            <h6 className="pb-3 mt-3"style={{fontWeight:"500"}}>Detailed Schedule</h6>
                        </div>
                        <div className={`${styles.tablebg} col-12 border col-md-4 text-center d-none d-md-block`}>
                            <h6 className="pb-3 mt-3"style={{fontWeight:"500"}} >Admission</h6>
                        </div>
                </div>
                <div className="row border ">
                        <div className={`${styles.bodred} pt-3 col-12 col-md-4  text-center d-none d-md-block`}>
                            <span className=""style={{color:"red"}}>Moksha Freshers :</span><br/> Suits aspirants who have no prior writing/ Mains experience. (Daily supplement of questions and answers will be provided)
                        </div> 
                        <div className={`${styles.bodred} pt-3 col-12 col-md-4 col-xl-4 text-center d-none d-md-block`}>
                            <Image src={NewiconA} alt="download icon"  className={`${styles.downloadicon}`}/> <span className=""><a href="https://www.shankariasacademy.com/pdf/Moksha-Mains-2026/MOKSHA-FRESHERS-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</a></span>
                        </div>
                        <div className="col-12 pt-3 col-md-4 col-xl-4 text-center d-none d-md-block" >
                            <span> <Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton} me-3`} type="submit">Pay Now</button></Link>
                        </span>
                        </div>   
                </div>
                <div className="row border ">

                        <div className={`${styles.bodred} pt-3 col-12 col-md-4  text-center d-none d-md-block`}>
                            <span className=""style={{color:"red"}}>Moksha Veterans :</span> <br/> Suits aspirants who have  prior writing/ Mains experience. (Daily supplement of questions and answers will be provided)
                        </div> 

                        <div className={`${styles.bodred} pt-3 col-12 col-md-4 col-xl-4 text-center d-none d-md-block`}>
                            <Image src={NewiconA} alt="download icon"  className={`${styles.downloadicon}`}/> <span className=""><a href="https://www.shankariasacademy.com/pdf/Moksha-Mains-2026/MOKSHA-VETERANS-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</a></span>
                        </div>

                        <div className="col-12 pt-3 col-md-4 col-xl-4 text-center d-none d-md-block" >
                            <span> <Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton} me-3`} type="submit">Pay Now</button></Link>
                        </span>
                        </div>
                        
                </div>
                <div className="row border ">
                        <div className={`${styles.bodred} pt-3 col-12 col-md-4  text-center d-none d-md-block`}>
                                <span className=""style={{color:"red"}}> Mains Only :</span>  <br/> Suits aspirants preparing for Mains 2026
                                (Daily supplement of questions and answers will be provided in the 2nd phase)
                        </div> 

                        <div className={`${styles.bodred} pt-3 col-12 col-md-4 col-xl-4 text-center d-none d-md-block`}>
                            <Image src={NewiconA} alt="download icon"  className={`${styles.downloadicon}`}/> <span className=""><a href="https://www.shankariasacademy.com/pdf/Moksha-Mains-2026/MOKSHA-MAINS-ONLY-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</a></span>
                        </div>

                        <div className="col-12 pt-3 col-md-4 col-xl-4 text-center d-none d-md-block" >
                            <span> <Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton} me-3`} type="submit">Pay Now</button></Link>
                            </span>
                        </div>     
                </div> 
                <div className="row border ">
                        <div className={`${styles.bodred} pt-3 col-12 col-md-4  text-center d-none d-md-block`}>
                            <span className=""style={{color:"red"}}> MCP (Mains Cum Pelims) :</span>  <br/> Suits aspirants seeking integrated preparation for Prelims and Mains 2026 (Daily supplement of questions and answers will be provided in the 2nd phase)
                        </div> 

                       <div className={`${styles.bodred} pt-3 col-12 col-md-4 col-xl-4 text-center d-none d-md-block`}>
                            <Image src={NewiconA} alt="download icon"  className={`${styles.downloadicon}`}/> <span className=""><a href="https://www.shankariasacademy.com/pdf/Moksha-Mains-2026/MOKSHA-MCP-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</a></span>
                        </div>

                        <div className="col-12 pt-3 col-md-4 col-xl-4 text-center d-none d-md-block" >
                            <span> <Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton} me-3`} type="submit">Pay Now</button></Link></span>
                        </div>   
                </div> 
            </div>
        </div>
     </div>
    </div>
</div> 

{/*Mobile View table */}

    <div className="container mt-2 mb-5 d-lg-none">
        <div className="col-12 col-xl-12 ">   
            <div className="row">
                <div class=" col-12 col-xl-12 d-block d-md-none">
                    <div className="row border-bottom pt-3 ">  
                        <div class="col-6 pt-3 d-block d-md-none"><b>Choose Your Best Fit</b></div>
                        <div class="col-6 pt-3 col-md-3"> <span className=""style={{color:"red"}}> Moksha Freshers : </span> <br/> Suits aspirants who have no prior writing/ Mains experience. (Daily supplement of questions and answers will be provided)</div>               
                        <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                        <div class="col-6 pt-3 col-md-3"><Image src={NewiconA} alt="download icon"  className={`${styles.downloadicon}`}/> <b><Link href="/pdf/Moksha-Mains-2026/MOKSHA-FRESHERS-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>
                        <div class="col-6 pt-3  d-block d-md-none"><b>Admission</b></div>
                        <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>
                    </div> 

                    <div className="row border-bottom pt-3 ">
                        <div class="col-6 pt-3 d-block d-md-none"><b>Choose Your Best Fit</b></div>
                        <div class="col-6 pt-3 col-md-3"> <span className=""style={{color:"red"}}> Moksha Veterans :  </span> <br/> Suits aspirants who have  prior writing/ Mains experience. (Daily supplement of questions and answers will be provided)</div>        
                        <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                        <div class="col-6 pt-3 col-md-3"><Image src={NewiconA} alt="download icon"  className={`${styles.downloadicon}`}/> <b><Link href="/pdf/Moksha-Mains-2026/MOKSHA-VETERANS-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>
                        <div class="col-6 pt-3  d-block d-md-none"><b>Admission</b></div>
                        <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>
                    </div> 

                    <div className="row border-bottom pt-3 "> 
                        <div class="col-6 pt-3 d-block d-md-none"><b>Choose Your Best Fit</b></div>
                        <div class="col-6 pt-3 col-md-3"> <span className=""style={{color:"red"}}> Mains Only : </span><br/>Suits aspirants preparing for Mains 2026 (Daily supplement of questions and answers will be provided in the 2nd phase)</div>
                        <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                        <div class="col-6 pt-3 col-md-3"><Image src={NewiconA} alt="download icon"  className={`${styles.downloadicon}`}/> <b><Link href="/pdf/Moksha-Mains-2026/MOKSHA-MAINS-ONLY-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>
                        <div class="col-6 pt-3  d-block d-md-none"><b>Admission</b></div>
                        <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>
                    </div> 

                    <div className="row border-bottom pt-3 ">      
                        <div class="col-6 pt-3 d-block d-md-none"><b>Choose Your Best Fit</b></div>
                        <div class="col-6 pt-3 col-md-3"> <span className=""style={{color:"red"}}> MCP (Mains Cum Pelims) : </span><br/>Suits aspirants preparing for Mains 2026 (Daily supplement of questions and answers will be provided in the 2nd phase)</div>
                        <div class="col-6 pt-3 d-block d-md-none"><b>Schedule</b></div>
                        <div class="col-6 pt-3 col-md-3"><Image src={NewiconA} alt="download icon"  className={`${styles.downloadicon}`}/> <b><Link href="/pdf/Moksha-Mains-2026/MOKSHA-MCP-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link></b></div>
                        <div class="col-6 pt-3  d-block d-md-none"><b>Admission</b></div>
                        <div class="col-6 pt-3 pb-3 col-md-3"><b><Link href="https://admissionsv1.shankariasacademy.com/" target="_blank" ><button className={`${styles.normalbutton}`} type="submit">Pay Here</button></Link></b></div>
                    </div> 
                </div>
            </div>
        </div>
    </div> 


    <div className="container pt-3">
        <h3 className={`${styles.sectiontitle1} mb-0 py-3 `}>Features of moksha</h3>
    </div>          
    
    <div className="container ">
        <div className="row" id="optionaltest">
            <div className="col-xl-3 col-md-3 col-12 py-xl-3 pt-3">
                <div className="h-100" style={{background: '#FFF3D3 0% 0% no-repeat padding-box', opacity: '1'}}>
                    <p className={`${styles.sectiontitle2} p-2`}><Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid pe-2`} />FlexiLearn -integrated  online /offline test and discussion</p>
                </div>
            </div>
            <div className="col-xl-3 col-md-3 col-12 py-xl-3 pt-3">
                <div className="h-100" style={{background: '#FFF3D3 0% 0% no-repeat padding-box', opacity: '1'}}>
                    <p className={`${styles.sectiontitle2} p-2`}><Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid pe-2`} />Custom tailored one on one feedback for each test</p>
                </div>
            </div>
            <div className="col-xl-3 col-md-3 col-12 py-xl-3 pt-3">
                <div className="h-100" style={{background: '#FFF3D3 0% 0% no-repeat padding-box', opacity: '1'}}>
                    <p className={`${styles.sectiontitle2} p-2`}><Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid pe-2`} />Structurized completion of syllabus with MAP( Moksha Answer Practice)</p>
                </div>
            </div>
            <div className="col-xl-3 col-md-3 col-12 py-xl-3 pt-3">
                <div className="h-100" style={{background: '#FFF3D3 0% 0% no-repeat padding-box', opacity: '1'}}>
                    <p className={`${styles.sectiontitle2} p-2`}><Image src={check} alt="check" className={`${styles.phoneiconcss} img-fluid pe-2`} />Exclusive material for mains (static & current affairs )</p>
                </div>
            </div>
        </div>
    </div>
   
        </>
    )
}
export default UPSC_Main_Test_Series_2023;
