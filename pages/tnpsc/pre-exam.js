import React from 'react'
import styles from "../tnpsc-admissions/tnpsc-admissions.module.css";

const About_TNPSC = () => {

    const tnpsclist = [
        { cont: "Most Experienced faculty Team form the Tnpsc and UPSC background, Qualified and professionals experts like Retired IAS, IPS,Central Government officers, State Government officers, etc., guides the aspirants step-by-step in a fun and precise way to make their dream come true." },
        { cont: "Shankar IAS Academy has received plenty of accolades and awards for outstanding performance in the industry since 2014" },
        { cont: "We offer the best quality Teaching and latest Updated study materials that make the aspirants crack the exam easily. We also offer open source website Therupattgam for current affairs. Updated classroom notes, PPTS ." },
        { cont: "The Academy also support the student by way of online Mentoring program me through experienced and senior aspirants who will guide the students for clearing the Tnpsc exams ." },
        { cont: "We conduct online Mock Tests for aspirants which helps the aspirants to clear the TNPSC Group 1and 2 exam very successfully." },
        { cont: "Shankar IAS Academy also conducts YouTube sessions, promotional exam guidance, profile-based interview guidance, motivational classes, exam notification updates, and fundamental classes apart from the regular TNPSC online coaching." }
    ]

    return (
        <>
            <div className="container">
                <div className="row pt-2">
                    <div className="col">
                        <h2 className={`${styles.sectiontitle} mb-1`}>TNPSC Coaching Centre in Chennai</h2>
                        <p className={`${styles.acheiverrank} pt-md-2 mb-md-0`}>Shankar IAS Academy is the best TNPSC Coaching academy in Chennai / Tamilnadu and first Tnpsc Academy in Tamil nadu was introduced two-way live communication online classes in 2015. The academy have conducting classes through well designed Bi-lingual Teaching strategy, Updated study materials and both offline and Online class Test</p>
                        <p className={`${styles.acheiverrank} pt-md-2 mb-md-0`}>Our TNPSC Coaching Centre in Chennai will help you to clear the TNPSC exam from your home or Native. The aspirants can study with Shankar IAS Academy’s through integrated TNPSC online live coaching classes for every TNPSC Group 1 & Group 2, exams.</p>
                        <p className={`${styles.aboutheading1} pt-2 mb-md-0`}>Crack your TNPSC exams at the first attempt by joining the best TNPSC Coaching Centre in Chennai!</p>
                        <p className={`${styles.acheiverrank} pt-md-2 mb-md-0`}>Tamilnadu State government have recruited persons for various posts through TNPSC (Tamilnadu Public Service Commission) by examination Like Group 1,2,3,4 every year.</p>
                        <p className={`${styles.acheiverrank} pt-md-2`}>Shankar IAS Academy, A leading and most-preferred TNPSC coaching institute in Chennai, Salem , Madurai, Trichy, Namakkal and Covai have providing best coaching for aspirants who wish to Enter the Group 1,2 & 4 Exams . Below are some of the TNPSC programs conducted by Shankar IAS Academy.</p>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="row pt-3">
                    <div className="col">
                        <p className={`${styles.aboutheading2}  mb-0`}>TNPSC Group I</p>
                        <p className={`${styles.acheiverrank} pt-0`}>TNPSC GROUP I online coaching classes from Shankar IAS Academy will make you clear the TNSPC Group I easily in the first attempt itself. The TNPSC conducts Group I exams for choosing the aspirants for the highest pay scale, more senior ranking jobs, to acquire posts like Deputy Collector, DSP, AD –Panchayat AC –STATE TAX , DRCS and DEOS </p>
                        <p className={`${styles.aboutheading2}  mb-0 pt-3`}>TNPSC Group II</p>
                        <p className={`${styles.acheiverrank} pt-0`}>Shankar IAS Academy’s TNPSC group II online coaching classes are practical and make the aspirants get shortlisted
                            for the interview quickly and clear the exam. The government conducts TNPSC Group II exams for making the aspirants get placed in different Tamilnadu Government departments.Tamilnadu Government departments Like SRO,Labour inspector , Municipal commissioner and Revenue Posts.</p>
                        <p className={`${styles.aboutheading2}  mb-0  pt-3`}>TNPSC Group II A</p>
                        <p className={`${styles.acheiverrank} pt-0`}>TNPSC Group II A coaching Centre in Chennai from Shankar IAS Academy will make them get selected for different posts in various Tamilnadu Government departments.</p>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="row pt-3">
                    <div className="col">
                        <p className={`${styles.aboutheading2}  mb-0`}>The top-notch TNPSC Online Coaching Classes in Chennai! – Shankar IAS Academy</p>
                        <p className={`${styles.acheiverrank} pt-3`}>Shankar IAS Academy also provides the best online coaching for TNPSC Group I, Group II, Group II-A,
                            and Group IV exams by professional and dedicated experts to clear the exams. We have started this TNPSC group I Coaching Centre in Chennai to
                            deliver online classes and make the aspirants on the different parts of the world to connect with us. We also conduct online exams for
                            the aspirants to track their performance. Apart from this, we provide regular advantages like Online Test for Prelim, Main ,mock interviews,
                            and similar additional coaching to make the aspirants more attentive and clear the exams quickly. Current affairs discussion classes and other
                            similar online classes will be provided in English and Tamil.</p>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="row pt-3">
                    <div className="col">
                        <p className={`${styles.aboutheading2}  mb-0`}>Why Choose Shankar IAS Academy for TNPSC Online Coaching?</p>
                        <p className={`${styles.acheiverrank} pt-3`}>Shankar IAS Academy is a state-of-the-art Live two way coaching center that offers first-quality and comprehensive training for , TNPSC, Banking, SSC, UPSC, and other competitive exams at an affordable rate. Below are a few reasons to state why Shankar IAS Academy is the best TNPSC Coaching Centre in Chennai.</p>

                        {tnpsclist.map((item, index) => (
                            <ul className={`${styles.ulclass} ps-1 pt-2 mb-0`} key={index}>
                                <li className={`${styles.ulliclass} ${styles.acheiverrank}`} id={styles.acheiverrankspecial}>
                                    <div className="d-inline">
                                        <p className={`${styles.ullispan} d-inline`}>{item.cont}</p>
                                    </div>
                                </li>
                            </ul>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default About_TNPSC;