import React from 'react'
import styles from "../tnpsc-admissions/tnpsc-admissions.module.css";
import Head from "next/head";
const About_TNPSC = () => {
    const addJsonLd = () => {
        return {
          __html: `
           {"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://www.shankariasacademy.com/tnpsc-admissions/","url":"https://www.shankariasacademy.com/tnpsc-admissions/","name":"TNPSC Syllabus 2023 | Examination Pattern and Syllabus | Shankar IAS Academy","isPartOf":{"@id":"https://www.shankariasacademy.com/#website"},"datePublished":"2021-12-28T06:07:28+00:00","dateModified":"2023-02-22T09:23:17+00:00","description":"IAS TNPSC Syllabus | About TNPSC - IAS Civil Services Exam is conducted by TNPSC. Know Syllabus, Subjects, Book List, Optional Subject and Mock Test Series about TNPSC","breadcrumb":{"@id":"https://www.shankariasacademy.com/tnpsc-admissions/#breadcrumb"},"inLanguage":"en-US","potentialAction":[{"@type":"ReadAction","target":["https://www.shankariasacademy.com/tnpsc-admissions/"]}]},{"@type":"BreadcrumbList","@id":"https://www.shankariasacademy.com/tnpsc-admissions/#breadcrumb","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.shankariasacademy.com/"},{"@type":"ListItem","position":2,"name":"Admission TNPSC About"}]},{"@type":"WebSite","@id":"https://www.shankariasacademy.com/#website","url":"https://www.shankariasacademy.com/","name":"Shankar IAS Academy","description":"Best IAS Coaching in India","publisher":{"@id":"https://www.shankariasacademy.com/#organization"},"potentialAction":[{"@type":"SearchAction","target":{"@type":"EntryPoint","urlTemplate":"https://www.shankariasacademy.com/?s={search_term_string}"},"query-input":"required name=search_term_string"}],"inLanguage":"en-US"},{"@type":"Organization","@id":"https://www.shankariasacademy.com/#organization","name":"Shankar IAS Academy","url":"https://www.shankariasacademy.com/","logo":{"@type":"ImageObject","inLanguage":"en-US","@id":"https://www.shankariasacademy.com/#/schema/logo/image/","url":"https://www.shankariasacademy.com/wp-content/uploads/2022/07/shankariasacademy.jpg","contentUrl":"https://www.shankariasacademy.com/wp-content/uploads/2022/07/shankariasacademy.jpg","width":361,"height":79,"caption":"Shankar IAS Academy"},"image":{"@id":"https://www.shankariasacademy.com/#/schema/logo/image/"},"sameAs":["https://www.youtube.com/c/ShankarIASAcademyVideos","https://www.instagram.com/shankariasacademy/","https://www.facebook.com/shankariasacademy","https://twitter.com/shankarias"]}]}
          `
        }
      }
      const tnpsclist =[
        {contlist:"All the tests will be conducted for 250 marks."},
        {contlist:"Question Paper cum Answer booklet will be provided only in Printed format."},
        {contlist:"Question papers based on the dynamics of TNPSC."},
        {contlist:"Our test series is a real simulation of the TNPSC Group I Main exam."},
        {contlist:"Explanatory Materials for Unit Tests in Bilingual (Soft Copy)."},
        {contlist:"Printed answer-booklets of SIA’s 2022 cleared candidates (Issued for both offline & online students in book format)"},
        {contlist:"Recorded Orientation/Discussion Videos.(For further reference)"},
        {contlist:"8*7 Individual Mentoring by Expert Team (Only at SIA Branches)"},
        {contlist:"Z+ Series – Group I Mains Current Affairs Material (Zero Current Affairs for Mains)"},
        {contlist:"Z+ Series – Crash Course for Main Current Affairs (For both offline and online students)"},
        {contlist:"“Skill Up Junction” - Motivational Session (By SIA’s Cleared Candidates periodically)"},
        {contlist:"Mentoring Carnival for Online and SIA Branch Students"},
        {contlist:"We will conduct a Doubt Clearing Session."},
        {contlist:"Value Addition Lecture Series (Only for Test Batch Students – on most important topics)"}
    ]

      const tnpsclist1 =[
        {contlist:"All the tests will be conducted for 300 marks"},
        {contlist:"Question Paper cum Answer booklet will be provided only in Printed format"},
        {contlist:"Question papers based on the dynamics of TNPSC."},
        {contlist:"Our test series is a real simulation of the TNPSC Group II/IIA Main exam."},
        {contlist:"Our test series covers the syllabus holistically."},
        {contlist:"Provides platform for State Level Analysis of performance and improve your competency."},
        {contlist:"Flexible for working candidates to take the test as per their availability."},
        {contlist:"Special Focus will be given for Unit II, III, IV and V."},
        {contlist:"Explanatory notes for all Tests (Except Mock Tests) will be provided in bilingual mode. Shankar IAS Academy is the only institute that provides such facility."}
      ]

      const tnpsclist2 =[
        {contlist:"Our test series is a real simulation of the TNPSC Group I Prelims exam."},
        {contlist:"Our test series covers the syllabus holistically."},
        {contlist:"Our test series is based on the dynamism of TNPSC"},
        {contlist:"All the tests will be conducted for 200 questions only"},
        {contlist:"We do post test discussion analysis on the perspective of difficulty level, conceptual level, Current Event level, etc.,"},
        {contlist:"Recorded post test discussion analysis will be provided for further reference."},
        {contlist:"Provides a platform for State Level Analysis of performance and improves your competency."},
        {contlist:"Flexible for working candidates to take the test as per their availability."}
      ]

      const tnpsclist3 =[
        {contlist:"Free Interview classes."},
        {contlist:"Individual attention."},
        {contlist:"Mock Interview by serving bureaucrats and others."},
        {contlist:"Mock Interview will be recorded and analysis will be shared for further enhancement."}
      ]
  return (
    <>
    

      <div className="tab-content">

        <div className="tab-pane" id="centre-2">
                {/* Exam Structure Start */}
        
                <div className="container">
                    <div className="row pt-3">
                        <div className="col">
                        <h2 className={`${styles.sectiontitle}`}>TNPSC Group I Main Test Series</h2>
                        {tnpsclist.map((item,index)=>(
                            <ul className={`${styles.ulclass} ps-1 pt-2 mb-0`} key={index}>
                                <li className={`${styles.ulliclass} ${styles.acheiverrank}`} id={styles.acheiverrankspecial}>
                                    <div className="d-inline">
                                        <p className={`${styles.ullispan} d-inline`}>
                                       {item.contlist}
                                        </p>
                                    </div>
                                </li>
                            </ul>
                        ))}

                       
                       </div>
                    </div>
                </div>

                <div className="container">
                    <div className="row pt-4">
                        <div className="col">
                          <h2 className={`${styles.sectiontitle}`}>TNPSC Group II/IIA Main Test Series</h2>
                            {tnpsclist1.map((item,index)=>(
                                <ul className={`${styles.ulclass} ps-1 pt-2 mb-0`} key={index}>
                                    <li className={`${styles.ulliclass} ${styles.acheiverrank}`} id={styles.acheiverrankspecial}>
                                        <div className="d-inline">
                                            <p className={`${styles.ullispan} d-inline`}>
                                              {item.contlist}
                                            </p>
                                        </div>
                                    </li>
                                </ul>
                            ))}

                       </div>
                    </div>
                </div>

                <div className="container">
                    <div className="row pt-4">
                        <div className="col">
                          <h2 className={`${styles.sectiontitle}`}>Prelims Test Series</h2>
                          {tnpsclist2.map((item,index)=>(
                            <ul className={`${styles.ulclass} ps-1 pt-2 mb-0`} key={index}>
                                    <li className={`${styles.ulliclass} ${styles.acheiverrank}`} id={styles.acheiverrankspecial}>
                                        <div className="d-inline">
                                            <p className={`${styles.ullispan} d-inline`}>
                                            {item.contlist}
                                            </p>
                                        </div>
                                    </li>
                            </ul>
                          ))}

                       </div>
                    </div>
                </div>
                       
                <div className="container">
                    <div className="row pt-4">
                        <div className="col">
                          <h2 className={`${styles.sectiontitle}`}>Interview Guidance</h2>
                          {tnpsclist3.map((item,index)=>(
                            <ul className={`${styles.ulclass} ps-1 pt-2 mb-0`} key={index}>
                                <li className={`${styles.ulliclass} ${styles.acheiverrank}`} id={styles.acheiverrankspecial}>
                                    <div className="d-inline">
                                        <p className={`${styles.ullispan} d-inline`}>
                                        {item.contlist}
                                        </p>
                                    </div>
                                </li>
                            </ul>
                          ))}
                       
                       </div>
                    </div>
                </div>
                            
        </div>
        {/*Exam structure end */}       
</div>
    
    </>
  )
}

export default About_TNPSC;