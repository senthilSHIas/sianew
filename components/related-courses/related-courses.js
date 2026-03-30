import react from "react";
import Image from "next/image";
import Link from "next/link";
import roundarrow from "../../assets/images/home/roundarrow.svg";
import styles from "./related-courses.module.css";
const Related_Courses = () =>{
    const relate=[
        {content:"Interview 2022 Free Coaching",href:"/upsc-interview",img:roundarrow,alt:"arrow icon",title:"Link"},
        {content:"Mainstorming",href:"/upsc-mains-test-series",img:roundarrow,alt:"arrow icon",title:"Link"}
    ]
    return (
        <>
{/* Related courses Section */}                              

<div className="container">
                            <div className="row pt-5">

                            <h1 className={`${styles.sectiontitle}`}>Related Courses</h1>

                            <div className="col-md-6 col-xl-4 col-12 mb-3 mb-md-3 mx-auto mx-md-0">
                                <div className={`${styles.aboutbox1} p-lg-5 p-4 h-100 align-self-center`}>
                                    <div className="row">
                                    <div className="col-lg-7 col-md-8 col-6">
                                        <p className={`${styles.sectionsubtitle} mb-0`}>CIVIL<span style={{color: '#DB1B0D'}}>ISA</span>TION</p>
                                        <p className={`${styles.civilisationcontent} mb-0`} style={{whiteSpace: "nowrap"}}>Your final step to MUSSOORIE</p>             
                                    </div>
                                    <div className="col-lg-5 col-md-4 col-6 text-end">
                                        <Link href="/upsc-interview">
                                                <Image 
                                                src={roundarrow}
                                                className="img-fluid"
                                                alt="arrow icon"
                                                title="Link"
                                                />
                                        </Link>
                                    </div>
                                    </div>
                                </div>
                            </div>

                            {relate.map((item, index) => (
                            <div className="col-md-6 col-xl-4 col-12 mb-3 mb-md-3 mx-auto mx-md-0" key={index}>
                                <div className={`${styles.aboutbox1} p-lg-5 p-4 h-100`}>
                                    <div className="row">
                                    <div className="col-lg-7 col-md-8 col-6 align-self-center">
                                        <p className={`${styles.sectionsubtitle} mb-0`}>{item.content}</p>
                                    </div>
                                    <div className="col-lg-5 col-md-4 col-6 text-end">
                                    <Link href={item.href}>
                                                <Image 
                                                src={item.img}
                                                className="img-fluid"
                                                alt={item.alt}
                                                title={item.title}
                                                />
                                        </Link>
                                    </div>
                                    </div>
                                </div>
                            </div>
                            ))}


                            </div> 
                            </div>

</>
    )
}

export default Related_Courses;
