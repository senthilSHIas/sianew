import React from 'react'
import styles from "../tnpsc-admissions/tnpsc-admissions.module.css";

const About_TNPSC = () => {
  
      
  return (
    <>      <section id="examcriteria">
                <div className="container">
                        <div className="row pt-4">
                            <div className="col">
                            <p className={`${styles.pagemaintitles}`}>About the Exam</p>
                            <p className={`${styles.aboutheading2}`}>(Group wise Eligibility, Exam Pattern and Syllabus.)</p>
                            </div>
                        </div>
                    </div>

                    <div className="container">

                        {/*General Stidies Section*/}
                        <div className="row pt-3 pt-lg-5">
                            <div className="col-md-6 col-12 mb-3">
                            <h2 className={`${styles.sectiontitle} mb-2 mb-md-0`}>Group I</h2>
                            <p className={`${styles.aboutheading2} pt-2`}>DC, DSP, Others</p>
                                <div className="p-3" style={{border: "1px solid #D9DFE6"}}>
                                    <p className={`${styles.sectionsubtitle}`}>Eligibility</p>

                                        <div className="row">
                                            <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Minimum Age</p>
                                            </div>
                                            <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>21 Years</p>
                                            </div>
                                        </div>

                                        <div className="row">
                                            <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Maximum Age (OC)</p>
                                            </div>
                                            <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>32 years , 33 years (Law Degree)</p>
                                            </div>
                                        </div>

                                        <div className="row">
                                            <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Maximum Age (Others)</p>
                                            </div>
                                            <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>37 years, 38 years (Law Degree)</p>
                                            </div>
                                        </div>

                                        <div className="row">
                                            <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Qualification</p>
                                            </div>
                                            <div className="col-8">
                                                <p className={`${styles.aboutnumber} mb-0`}>UG in any Degree</p>
                                            </div>
                                        </div>
                                </div>
                            </div>




               
                            <div className="col-md-6 col-12 mb-3">
                                <h2 className={`${styles.sectiontitle} mb-2 mb-md-0`}>Group II/IIA</h2>
                                <p className={`${styles.aboutheading2} pt-2`}>Deputy State Tax Officer</p>
                                <div className="p-3" style={{border: "1px solid #D9DFE6"}}>
                                    <p className={`${styles.sectionsubtitle}`}>Eligibility</p>
                                    <div className="row">
                                            <div className="col-4">
                                            <p className={`${styles.acheiverrank}`}>Minimum Age</p>
                                            </div>
                                            <div className="col-8">
                                            <p className={`${styles.aboutnumber}`}>18/20 Years</p>
                                            </div>
                                    </div>
                                    <div className="row">
                                            <div className="col-4">
                                            <p className={`${styles.acheiverrank}`}>Maximum Age (OC)</p>
                                            </div>
                                            <div className="col-8">
                                            <p className={`${styles.aboutnumber}`}>30 Years</p>
                                            </div>
                                    </div>
                                    <div className="row">
                                            <div className="col-4">
                                            <p className={`${styles.acheiverrank}`}>Maximum Age (Others)</p>
                                            </div>
                                            <div className="col-8">
                                            <p className={`${styles.aboutnumber}`}>No maximum age limit</p>
                                            </div>
                                    </div>
                                    <div className="row">
                                            <div className="col-4">
                                            <p className={`${styles.acheiverrank}`}>Qualification</p>
                                            </div>
                                            <div className="col-8">
                                            <p className={`${styles.aboutnumber}`}>UG in any Degree</p>
                                            </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                  



                    <div className="container pt-5">
                            {/*General Stidies Section*/}
                            <div className="row">
                                <div className="col-md-6 col-12 mb-3 pt-3">
                                    <div className="p-3 " style={{border: "1px solid #D9DFE6"}}>
                                        <p className={`${styles.aboutheading1} mb-0`}>Exam Pattern</p>
                                        <p className={`${styles.aboutheading2} pt-2 mb-0`}>Stage I : (Preliminary – Objective Type)</p>

                                            <div className="row pt-3">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>General Studies(175)+Mental Ability(25)</p>
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Questions</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>200</p>
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>300 (3 hours)</p>
                                                </div>
                                            </div>
                                            <hr></hr>

                                            <p className={`${styles.aboutheading2} mb-0`}>Stage II (Mains - Descriptive)</p>
                                            <div className="row pt-3">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>Paper I (Tamil Eligibility Test)</p>
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>100</p>
                                                </div>
                                            </div>
                                            
                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Time</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>3 hours (each)</p>
                                                </div>
                                            </div>
                                            <hr></hr>

                                           
                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>Paper II,III,IV</p>
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>750 (each 250)</p>
                                                </div>
                                            </div>
                                            
                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Time</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>3 hours(each)</p>
                                                </div>
                                            </div>
                                            <hr></hr>

                                            <p className={`${styles.aboutheading2} pt-3`}>Stage III (Interview)</p>
                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>Interview and Records</p>
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>100</p>
                                                </div>
                                            </div>
                                        
                                    </div>
                                </div>


                                <div className="col-md-6 col-12 mb-3 pt-3">
                                    <div className="p-3 h-100" style={{border: "1px solid #D9DFE6"}}>
                                        <p className={`${styles.aboutheading1} mb-0`}>Exam Pattern</p>
                                        <p className={`${styles.aboutheading2} pt-2 mb-0`}>Stage I : (Preliminary – Objective Type)</p>
                                        <div className="row pt-3">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>General Studies(175)+Mental Ability(25)</p>
                                                </div>
                                        </div>
                                        <div className="row">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Questions</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>200</p>
                                                </div>
                                        </div>
                                        <div className="row">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>300 (3 hours)</p>
                                                </div>
                                        </div>
                                        <hr></hr>


                                        <p className={`${styles.aboutheading2} mb-0`}>Stage II (Mains - Descriptive)</p>
                                        <div className="row pt-3">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>Paper I</p>
                                                </div>
                                        </div>
                                        <div className="row">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>300</p>
                                                </div>
                                        </div>
                                        <div className="row">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Time</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>3 hours</p>
                                                </div>
                                        </div>
                                        <hr></hr>


                                        <p className={`${styles.aboutheading2} mb-0`}>Stage III (Interview)</p>
                                        <div className="row pt-3">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>Oral Test</p>
                                                </div>
                                        </div>
                                        <div className="row">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Questions</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>40</p>
                                                </div>
                                        </div>
                                        
                                        
                                    </div>
                                </div>

                            </div>
                    </div>





                    <div className="container">

                        {/*General Studies Section*/}
                        <div className="row">
                            


                            <div className='col-md-6 col-12 pt-3 mb-3' style={{display : "table"}}>
                                <div style={{display : "table-header-group"}}>
                                    <h2 className={`${styles.sectiontitle} mb-2 mb-md-0`}>Group II/II A</h2>
                                    <p className={`${styles.aboutheading2} pt-2`} id={styles.siahead}>Sub Registrar, PO, JEO and all Other Posts</p>
                                </div>
                                    <div style={{display : "table-cell" , border : "1px solid #D9DFE6"}}>
                                        <div className="p-3 h-100" style={{}}>
                                            <p className={`${styles.aboutheading2}`}>Eligibility</p>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Minimum Age</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>21 Years</p>
                                                </div>
                                            </div>


                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Maximum Age (Others)</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>No maximum age limit</p>
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Qualification</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>UG in any Degree</p>
                                                </div>
                                            </div>
                                        </div>
                                </div>
                                
                               
                            </div>
                            


                            <div className="col-md-6 col-12 pt-3 mb-3" style={{display : "table"}}>
                                <div style={{display : "table-header-group"}}>
                                    <h2 className={`${styles.sectiontitle} mb-2 mb-md-0`}>Group II A</h2>
                                    <p className={`${styles.aboutheading2} pt-2`} id={styles.siahead}>Asst. Personal Clerks in various departments</p>
                                </div>
                               
                                    <div style={{display : "table-cell" , border : "1px solid #D9DFE6"}}>
                                        <div className="p-3 h-100" style={{}}>
                                            <p className={`${styles.aboutheading2}`}>Eligibility</p>
                                                <div className="row">
                                                    <div className="col-4">
                                                        <p className={`${styles.acheiverrank}`}>Minimum Age</p>
                                                     </div>
                                                    <div className="col-8">
                                                        <p className={`${styles.aboutnumber}`}>18/20 Years</p>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-4">
                                                        <p className={`${styles.acheiverrank}`}>Maximum Age (OC)</p>
                                                    </div>
                                                    <div className="col-8">
                                                        <p className={`${styles.aboutnumber}`}>30 Years</p>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-4">
                                                        <p className={`${styles.acheiverrank}`}>Maximum Age (Others)</p>
                                                    </div>
                                                    <div className="col-8">
                                                        <p className={`${styles.aboutnumber}`}>No maximum age limit</p>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-4">
                                                        <p className={`${styles.acheiverrank}`}>Qualification</p>
                                                    </div>
                                                    <div className="col-8">
                                                        <p className={`${styles.aboutnumber}`}>UG in any Degree</p>
                                                    </div>
                                                </div>
                                         </div>
                                    </div>
                               
                            </div>

                        </div>
                    </div>



                    <div className="container pt-2 pt-md-3">
                            {/*General Stidies Section*/}
                            <div className="row">
                                <div className="col-md-6 col-12 mb-3 pt-3">
                                    <div className="p-3" style={{border: "1px solid #D9DFE6"}}>
                                        <p className={`${styles.aboutheading1} mb-0`}>Exam Pattern</p>
                                        <p className={`${styles.aboutheading2} pt-2 mb-0`}>Stage I : (Preliminary – Objective Type)</p>

                                            <div className="row pt-3">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>General Studies(175)+ General Tamil / English</p>
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Questions</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>200</p>
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>300 (3 hours)</p>
                                                </div>
                                            </div>
                                            <hr></hr>

                                            <p className={`${styles.aboutheading2} mb-0`}>Stage II (Mains - Descriptive)</p>
                                            <div className="row pt-3">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>Paper I</p>
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>300</p>
                                                </div>
                                            </div>
                                            
                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Time</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>3 hours</p>
                                                </div>
                                            </div>
                                            <hr></hr>


                                            <p className={`${styles.aboutheading2} mb-0`}>Stage III (Interview)</p>
                                            <div className="row pt-3">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>Oral-Personal Interview</p>
                                                </div>
                                            </div>

                                            <div className="row">
                                                <div className="col-4">
                                                    <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                    <p className={`${styles.aboutnumber}`}>40</p>
                                                </div>
                                            </div>



                                    </div>
                                </div>





                                <div className="col-md-6 col-12 mb-3 pt-3">
                                    <div className="p-3 h-100" style={{border: "1px solid #D9DFE6"}}>
                                        <p className={`${styles.aboutheading1} mb-0`}>Exam Pattern</p>
                                        <p className={`${styles.aboutheading2} pt-2 mb-0`}>Stage I : (Preliminary – Objective Type)</p>
                                        <div className="row pt-3">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>General Studies(175)+ Mental Ability(25)</p>
                                                </div>
                                        </div>
                                        <div className="row">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Questions</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>200</p>
                                                </div>
                                        </div>
                                        <div className="row">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>300 (3 hours)</p>
                                                </div>
                                        </div>
                                        <hr></hr>


                                        <p className={`${styles.aboutheading2} mb-0`}>Stage II (Mains - Descriptive)</p>
                                        <div className="row pt-3">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Subject</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>Paper I</p>
                                                </div>
                                        </div>
                                        <div className="row">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Marks</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>300</p>
                                                </div>
                                        </div>
                                        <div className="row">
                                                <div className="col-4">
                                                <p className={`${styles.acheiverrank}`}>Time</p>
                                                </div>
                                                <div className="col-8">
                                                <p className={`${styles.aboutnumber}`}>3 hours</p>
                                                </div>
                                        </div>
                                        <hr></hr>


                                        <p className={`${styles.aboutheading2} mb-0`}>(no Interview)</p>
                                        <div className="row pt-3">
                                                <div className="col-4">
                                                {/* <p className={`${styles.acheiverrank}`}>Subject</p> */}
                                                </div>
                                                <div className="col-8">
                                                {/* <p className={`${styles.aboutnumber}`}>Oral Test</p> */}
                                                </div>
                                        </div>

                                        <div className="row">
                                                <div className="col-4">
                                                {/* <p className={`${styles.acheiverrank}`}>Marks</p> */}
                                                </div>
                                                <div className="col-8">
                                                {/* <p className={`${styles.aboutnumber}`}>40</p> */}
                                                </div>
                                        </div>
                                        
                                        
                                    </div>
                                </div>

                            </div>
                        </div>
            </section>
</>
  )
}

export default About_TNPSC;