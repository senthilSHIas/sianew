import React from "react";
import style from "./step1.module.css";
import Image from "next/image";
import Link from "next/link";
import Paymentheader from "../Payment-Header/Header";
import { useState } from "react";
import dummyprofile from "../../../assets/images/payment/user.svg"
import { useRouter } from "next/router";
import { isInteger, useFormik } from "formik";
import * as Yup from "yup";
import Timeline from "../../../components/timeline/Timeline";
import { Preform1 , GetFormDatas } from "../../../components/Service/PrebookingService";
import { useEffect } from "react";
const Step1 = () => {
    const router = useRouter();
    const [selectedImage, setSelectedImage] = useState();
    const [Imageerror, setImageerror] = useState("");
    
    
    const [base64ImageToUpload, setbase64ImageToUpload] = useState();
    const imageChange = async (e) => {
        if (e.target.files && e.target.files.length > 0) {

            const file = e.target.files[0];
            const base64 = await convertBase64(file);
            if ((base64 && e.target.files[0].size / 1024) <= 2048) {

                setSelectedImage(e.target.files[0]);
                formik.setFieldValue("photo", base64);
                setImageerror("")

                console.log(formik.values)

            }
            else {
                setSelectedImage();
                setImageerror("Image size must be less than 2 MB!");
                formik.setFieldValue("photo", null);
            }
           
        }

    };

    const convertBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const fileReader = new FileReader();
            fileReader.readAsDataURL(file);

            fileReader.onload = () => {
                resolve(fileReader.result);
            };

            fileReader.onerror = (error) => {
                reject(error);
            };
        });
    };

    const removeSelectedImage = () => {
        
        setSelectedImage();
        formik.setFieldValue("photo", null);
     
    };
  useEffect(() => {
   if(sessionStorage.getItem("preBookingId")){
GetFormDatas({
    preBookingId:sessionStorage.getItem("preBookingId")
}).then(response=>{
formik.setValues(response.data[0])
}).catch(err=>{
console.log(err)
})
   }
  }, [])
  
  const array = ["UPSC", "TNPSC", "EPFO Test Series", "Prelims Fitness(Prefit)", "Prestroming","SSC","Study Hall Annanagar","Study Hall","UPSC Mainstroming","Banking"];
  useEffect(() => {
    if (router.isReady) {
      // Code using query
      // this will set the state before component is mounted
      if(array.indexOf(router.query.course)!= -1){
      formik.setFieldValue("courseType",router.query.course);
      }
      else{
        // router.push({pathname:"/home"})
      }
        formik.setFieldValue("center",router.query.center);
    }
  }, [router.isReady]);
//   const hello =() =>{
//     console.log(router.query,"dfdf")
//   }
  
    const formik = useFormik({
        initialValues: {
            center: "",
            photo: null,
            courseType: "",
            studentName: "",
            emailId: "",
            stPhoneNumber: null,
            alternatePhoneNumber: null,
            dob: "",
            rollNo: "",
            community: "",
            employed: "",
            preBookingId: "",
            optionalSubject: ""
        },
        validationSchema: Yup.object({
           photo: Yup.string().required("Required!"),
            center: Yup.string()
                .required("Required!"),
                emailId: Yup.string()
                .email("Invalid email format")
                .required("Required!"),
            studentName: Yup.string()
                .max(38, "Maximum 38 characters")
                .required("Required!"),
            courseType: Yup.string().required('Required!'),
            stPhoneNumber: Yup.string()
                .matches(/^[0-9]{10}$/, 'Phone number must be exactly 10 digits')
                .required('Phone number is required'),
            dob: Yup.string()
                .required('Date of birth is required')
                .max(new Date(), 'Date of birth must be before today'),
            community: Yup.string().required('Community is required'),
            employed: Yup.string().required('Required'),
            alternatePhoneNumber: Yup.string()
               .matches(/^[0-9]{10}$/, 'Phone number must be exactly 10 digits')
                .required('Alternate Phone number is required'),
            optionalSubject: Yup.string()
                .max(15, 'Subject name must be exactly 15 Character')
                .required('Subject is required'),
        }),
        onSubmit: values => {
            console.log("submitted", values)
            console.log("photo", values.image, "sethu")
        
            Preform1(values)
            .then(response =>{
                console.log(response);
              console.log(response.data[0].preBookingId);
              sessionStorage.setItem("preBookingId",response.data[0].preBookingId)
              router.push({pathname:"/Prebooking-Forms/Step2/step2"})
            })
          .catch(error =>{
            console.log(error)
          })
            // router.push("/Payment-Forms/Step2/step2")

            // alert(JSON.stringify(values, null, 2));
        }
    });

    return (
        <>
{/* <button onClick={()=>hello()}>sdsdsd</button> */}
            <Paymentheader />
            <Timeline timelines={1} />
            <form onSubmit={formik.handleSubmit}>
                <div className="container">
                    <div className="row">
                        <div className="col-12 col-md-10 col-lg-8 col-xl-7 mx-auto pt-3">
                            <div className="row">
                                <div className="col-md-2 col-12">
                                    {selectedImage && (
                                        <div style={style.preview}>
                                            <img
                                                src={URL.createObjectURL(selectedImage)}
                                                className={style.imagebox}
                                                alt="Profile"
                                            />
                                        </div>
                                    )}
                                    {!selectedImage && (
                                        <Image src={dummyprofile} alt="dummyimage" className="img-fluid" title="student profile" />
                                    )}
                                </div>
                                <div className="col-md-10 col-12 align-self-end mt-3 mt-md-0">
                                    <div >
                                        <p className={`${style.formlabel} mb-2`}>Upload Profile Picture</p>
                                        <label htmlFor="files" className={`${style.delete} me-2 btn`} style={{ paddingTop: "8px" }}>Upload</label><input onChange={imageChange} id="files" style={{ visibility: "hidden", display: "contents" }} type="file" name="photo" accept="image/x-png,image/jpeg" />
                                        <button type="button" onClick={removeSelectedImage} className={`${style.delete}`}>
                                            Remove
                                        </button>
                                    </div>
                                </div>
                                {Imageerror &&
                                    <div className={`${style.errors}`}>{Imageerror}</div>
                                }
                                {formik.errors.photo && formik.touched.photo && (

                                    <p className={`${style.errors}`}>{formik.errors.photo}</p>
                                )}
                            </div>

                            <div className="row pt-4">
                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleInputdep" className={`${style.formlabel} form-label`}>Center<span className={`${style.formstar}`}>*</span></label></p>
                                    <select className={`${style.forminput} ${style.formboxheight} form-select form-control`} value={formik.values.center} onChange={formik.handleChange} id="autoSizingSelect" name="center" autoComplete="off" >
                                        <option value="" disabled selected hidden>--Select--</option>
                                        <option value="ANNA NAGAR">Chennai-Annanagar</option>
                                        <option value="ADYAR">Chennai-Adyar</option>
                                        <option value="NAMAKKAL">Namakkal</option>
                                        <option value="TRICHY">Trichy</option>
                                        <option value="SALEM">Salem</option>
                                        <option value="MADURAI">Madurai</option>
                                        <option value="THIRUVARUR">Thiruvarur</option>
                                        <option value="COVAI">Coimbatore</option>
                                        <option value="THIVANDRUM">Thiruvananthapuram</option>
                                        <option value="BENGALURU">Bengaluru</option>
                                        <option value="DELHI">Delhi</option>
                                        <option value="ONLINE">Online</option>
                                        {/* <option value="Hosur">Hosur</option>
                                        <option value="Online Class">Online Class</option>
                                        <option value="Kumaraguru College of Technology">Kumaraguru College of Technology</option>
                                        <option value="Acharya Group Of Colleges">Acharya Group Of Colleges</option>
                                        <option value="VIT">VIT</option>
                                        <option value="Kolkata">Kolkata</option>
                                        <option value="Cavintek">Cavintek</option> */}
                                    </select>
                                    {formik.errors.center && formik.touched.center && (

                                        <p className={`${style.errors}`}>{formik.errors.center}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleInputdep" className={`${style.formlabel} form-label`}>Course Type<span className={`${style.formstar}`}>*</span></label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.courseType} onChange={formik.handleChange} name="courseType" minLength="1" readOnly />
                                    {formik.errors.courseType && formik.touched.courseType && (

                                        <p className={`${style.errors}`}>{formik.errors.courseType}</p>
                                    )}
                                </div>


                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleInputName " className={`${style.formlabel} form-label`}>Student Name<span className={`${style.formstar}`}>*</span></label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.studentName} onChange={formik.handleChange} name="studentName" minLength="1" placeholder="Enter student name" />
                                    {formik.errors.studentName && formik.touched.studentName && (

                                        <p className={`${style.errors}`}>{formik.errors.studentName}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleInputmail" className={`${style.formlabel} form-label`}>Student&apos;s Email Address<span className={`${style.formstar}`}>*</span></label></p>
                                    <input type="email" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.emailId} onChange={formik.handleChange} name="emailId" placeholder="Enter student's email address" pattern="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$" aria-describedby="emailHelp" />
                                    {formik.errors.emailId && formik.touched.emailId && (

                                        <p className={`${style.errors}`}>{formik.errors.emailId}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleph " className={`${style.formlabel} form-label`}>Student&apos;s Phone No<span className={`${style.formstar}`}>*</span></label></p>
                                    <input type="number" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" onChange={formik.handleChange} value={formik.values.stPhoneNumber} name="stPhoneNumber" placeholder="Enter student's phone no" />
                                    {formik.errors.stPhoneNumber && formik.touched.stPhoneNumber && (

                                        <p className={`${style.errors}`}>{formik.errors.stPhoneNumber}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplepha " className={`${style.formlabel} form-label`}>Alternate Phone No<span className={`${style.formstar}`}>*</span></label></p>
                                    <input type="number" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" onChange={formik.handleChange} value={formik.values.alternatePhoneNumber} name="alternatePhoneNumber" minLength="1" maxLength="10" placeholder="Enter student's alternate phone no" />
                                    {formik.errors.alternatePhoneNumber && formik.touched.alternatePhoneNumber && (
                                        <p className={`${style.errors}`}>{formik.errors.alternatePhoneNumber}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleInputdep" className={`${style.formlabel} form-label`}>Date of Birth<span className={`${style.formstar}`}>*</span></label></p>
                                    <input type="date" className={`${style.forminput} ${style.formboxheight} form-control`} autoComplete="off" onChange={formik.handleChange} value={formik.values.dob} name="dob" placeholder="--Select--" />
                                    {formik.errors.dob && formik.touched.dob && (

                                        <p className={`${style.errors}`}>{formik.errors.dob}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplerollNo " className={`${style.formlabel} form-label`}>Roll No. (if available)</label></p>
                                    <input type="number" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.rollNo} onChange={formik.handleChange} name="rollNo" minLength="1" placeholder="Enter roll no" />
                                    {formik.errors.rollNo && formik.touched.rollNo && (

                                        <p className={`${style.errors}`}>{formik.errors.rollNo}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-2"><label htmlFor="examplecommunity " className={`${style.formlabel} form-label`}>Community<span className={`${style.formstar}`}>*</span></label></p>
                                    <input className={`${style.formradio} form-check-input`} type="radio" name="community" value="GEN" onChange={formik.handleChange} id="flexRadioDefault1" />
                                    <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault1">
                                        GEN
                                    </label>
                                    <input className={`${style.formradio} form-check-input`} type="radio" name="community" value="OBC" onChange={formik.handleChange} id="flexRadioDefault2" />
                                    <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault2">
                                        OBC
                                    </label>
                                    <input className={`${style.formradio} form-check-input`} type="radio" name="community" value="SC" onChange={formik.handleChange} id="flexRadioDefault3" />
                                    <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault3">
                                        SC
                                    </label>
                                    <input className={`${style.formradio} form-check-input`} type="radio" name="community" value="ST" onChange={formik.handleChange} id="flexRadioDefault4" />
                                    <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault4">
                                        ST
                                    </label>
                                    {formik.errors.community && formik.touched.community && (

                                        <p className={`${style.errors}`}>{formik.errors.community}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-2"><label htmlFor="exampleemployed " className={`${style.formlabel} form-label`}>Employed<span className={`${style.formstar}`}>*</span></label></p>
                                    <input className={`${style.formradio} form-check-input`} type="radio" name="employed" value="Yes"
                                        onChange={formik.handleChange} id="flexRadioDefault5" />
                                    <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault5">
                                        Yes
                                    </label>
                                    <input className={`${style.formradio} form-check-input`} type="radio" name="employed" value="No" onChange={formik.handleChange} id="flexRadioDefault6" />
                                    <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault6">
                                        No
                                    </label>
                                    {formik.errors.employed && formik.touched.employed && (

                                        <p className={`${style.errors}`}>{formik.errors.employed}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplerollNo " className={`${style.formlabel} form-label`}>Optional Subject<span className={`${style.formstar}`}>*</span>   </label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" onChange={formik.handleChange} name="optionalSubject" minLength="1" placeholder="Enter your optional subject" />
                                    {formik.errors.optionalSubject && formik.touched.optionalSubject && (

                                        <p className={`${style.errors}`}>{formik.errors.optionalSubject}</p>
                                    )}
                                </div>

                            </div>

                        </div>
                    </div>
                </div>

                <div className="container-fluid mx-auto">
                    <div className="row mx-auto">
                        <div className={`${style.borderbox} col px-0 py-3 mt-3`}>
                            <div className="container">
                                <div className="row">
                                    <div className="col text-md-end">
                                        <button type="submit" className={`${style.paymentbutton}`}>Next</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </>
    )
}
export default Step1;
