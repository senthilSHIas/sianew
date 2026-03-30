import React from "react";
import style from "../Step1/step1.module.css";
import Image from "next/image";
import Link from "next/link";
import Paymentheader from "../Payment-Header/Header";
import countrydata from "./Countrydata.json";
import { useState } from "react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Timeline from "../../../components/timeline/Timeline";
import { Form2,GetFormDatas } from "../../../components/Service/PrebookingService";
const Step2 = () => {
    const router = useRouter();
 const[countryid, setcountryid]=useState();
 const[states, setStates]=useState([]);
 const[stateid, setStateid]= useState('');
const [preBookingId, setpreBookingId] = useState()

const formik = useFormik({
    initialValues: {
    preBookingId:preBookingId,
    ugdegree:"",
    ugcollege:"",
    pgdegree:"",
    pgcollege:"",
    fatherName:"",
    motherName:"",
    fatherPhoneNumber:"",
    motherPhoneNumber:"",
    fatherOccupation:"",
    motherOccupation:"",
    address:"",
    country:countryid,
    state:stateid,
    city:"",
    pinCode:""
    },
    validationSchema: Yup.object({
        ugdegree: Yup.string()
            .min(2, "Mininum 2 characters")
            .max(15, "Maximum 15 characters")
            .required("*Please enter the ugdegree!"),
        ugcollege: Yup.string()
            .min(2, "Mininum 2 characters")
            .max(15, "Maximum 15 characters")
            .required("*Please enter the ugcollege!"),
        pgdegree: Yup.string()
            .min(2, "Mininum 2 characters")
            .max(15, "Maximum 15 characters")
            .required("*Please enter the pgdegree!"),
        pgcollege: Yup.string()
            .min(2, "Mininum 2 characters")
            .max(15, "Maximum 15 characters")
            .required("*Please enter the pgcollege!"),
        fatherName: Yup.string()
            .min(2, "Mininum 2 characters")
            .max(15, "Maximum 15 characters")
            .required("*Please enter the fatherName!"),
        motherName: Yup.string()
            .min(2, "Mininum 2 characters")
            .max(15, "Maximum 15 characters")
            .required("*Please enter the motherName!"),
        fatherPhoneNumber: Yup.string()
            .min(10, "Mininum 10 characters")
            .max(10, "Maximum 10 characters")
            .required("*Please enter the fatherPhoneNumber!"),
        motherPhoneNumber: Yup.string()
            .min(10, "Mininum 10 characters")
            .max(10, "Maximum 10 characters")
            .required("*Please enter the motherPhoneNumber!"),
        fatherOccupation: Yup.string()
            .min(2, "Mininum 2 characters")
            .max(15, "Maximum 15 characters")
            .required("*Please enter the Father Occupation!"),
        motherOccupation: Yup.string()
            .min(2, "Mininum 2 characters")
            .max(15, "Maximum 15 characters")
            .required("*Please enter the Mother Occupation!"),
        address: Yup.string()
            .min(3, "Mininum 3 characters")
            .max(30, "Maximum 30 characters")
            .required("*Please enter the address!"),
        city: Yup.string()
            .min(3, "Mininum 3 characters")
            .max(15, "Maximum 15 characters")
            .required("*Please enter the City!"),
        country: Yup.string()
            .required("*Please Select the country!"),
        state: Yup.string()
            .required("*Please Select the State!"),
        pinCode: Yup.string()
            .min(6, "Mininum 6 characters")
            .max(6, "Maximum 6 characters")
            .required("*Please enter the pinCode!"),
    }),
    onSubmit: values => {
        console.log("submitted",values);
        Form2(values)
        .then(response =>{
          console.log(response.data[0].preBookingId);
        router.push({pathname:"/Prebooking-Forms/Step3/step3",query:response.data[0]
             })
        })
      .catch(error =>{
        console.log(error)
      })
       
    }
});

  const handlecounty=(e)=>{
    const getcountryId= e.target.value;
    const getStatedata= countrydata.find(country=>country.country_name===getcountryId).states;
    setStates(getStatedata);
    setcountryid(getcountryId);
    formik.setFieldValue("country",e.target.value)
  }

  const handlestate = (e)=>{
    const stateid= e.target.value;
    console.log(stateid);
    setStateid(stateid);
    formik.setFieldValue("state",stateid)

  }


  const handleSubmit=(e)=>{
    e.preventDefault();
    alert("Get country id"+countryid+ " And "+ stateid);
    }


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
           else{
            router.push('/Prebooking-Forms/Step1/step1')
           }
          }, [])

    return(
        <>
        <Paymentheader />
        <Timeline timelines={2}/>
        <form  autoComplete="off" onSubmit={formik.handleSubmit}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12 col-md-10 col-lg-8 col-xl-7 mx-auto pt-3">
                            
                                <p className={`${style.formtitle} pt-2`}>Academic Qualifications</p>
                                <div className="row">

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleugdegree " className={`${style.formlabel} form-label`}>UG Degree</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.ugdegree} onChange={formik.handleChange}   name="ugdegree" placeholder="Enter UG degree" />
                                    {formik.errors.ugdegree && formik.touched.ugdegree && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.ugdegree}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplecollege " className={`${style.formlabel} form-label`}>College</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.ugcollege} onChange={formik.handleChange}  name="ugcollege"  placeholder="Enter college name" />
                                    {formik.errors.ugcollege && formik.touched.ugcollege && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.ugcollege}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplepgdegree " className={`${style.formlabel} form-label`}>PG Degree</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.pgdegree} onChange={formik.handleChange}  name="pgdegree"  placeholder="Enter PG degree" />
                                    {formik.errors.pgdegree && formik.touched.pgdegree && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.pgdegree}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplecollege1 " className={`${style.formlabel} form-label`}>College</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.pgcollege} onChange={formik.handleChange}  name="pgcollege"  placeholder="Enter college name" />
                                    {formik.errors.pgcollege && formik.touched.pgcollege && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.pgcollege}</p>
                                    )}
                                    </div>

                                    <p className={`${style.formtitle} pt-2`}>Parents Info</p>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplefatherName " className={`${style.formlabel} form-label`}>Father&apos;s Name</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.fatherName} onChange={formik.handleChange}  name="fatherName"  placeholder="Enter father's name" />
                                    {formik.errors.fatherName && formik.touched.fatherName && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.fatherName}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplemotherName " className={`${style.formlabel} form-label`}>Mother&apos;s name</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.motherName} onChange={formik.handleChange}  name="motherName"  placeholder="Enter mother's name" />
                                    {formik.errors.motherName && formik.touched.motherName && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.motherName}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplefathercontactno " className={`${style.formlabel} form-label`}>Father&apos;s Contact No</label></p>
                                    <input type="number" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.fatherPhoneNumber} onChange={formik.handleChange}  name="fatherPhoneNumber"  placeholder="Enter father's contact no" />
                                    {formik.errors.fatherPhoneNumber && formik.touched.fatherPhoneNumber && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.fatherPhoneNumber}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplemothercontactno " className={`${style.formlabel} form-label`}>Mother&apos;s Contact No</label></p>
                                    <input type="number" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.motherPhoneNumber} onChange={formik.handleChange}  name="motherPhoneNumber"  placeholder="Enter mother's contact no" />
                                    {formik.errors.motherPhoneNumber && formik.touched.motherPhoneNumber && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.motherPhoneNumber}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplefatheroccupation " className={`${style.formlabel} form-label`}>Father&apos;s Occupation</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.fatherOccupation} onChange={formik.handleChange}  name="fatherOccupation"  placeholder="Father's Occupation" />
                                    {formik.errors.fatherOccupation && formik.touched.fatherOccupation && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.fatherOccupation}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplemotheroccupation " className={`${style.formlabel} form-label`}>Mother&apos;s Occupation</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.motherOccupation} onChange={formik.handleChange}  name="motherOccupation"  placeholder="Enter mother's occupation" />
                                    {formik.errors.motherOccupation && formik.touched.motherOccupation && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.motherOccupation}</p>
                                    )}
                                    </div>

                                    <p className={`${style.formtitle} pt-2`}>address Details</p>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleaddress " className={`${style.formlabel} form-label`}>address</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.address} onChange={formik.handleChange}  name="address"  placeholder="address" />
                                    {formik.errors.address && formik.touched.address && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.address}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-3 mb-3">
                                        <p className="text-start mb-1"><label htmlFor="exampleInputdep" className={`${style.formlabel} form-label`}>country</label></p>
                                            <select name='country' className={`${style.forminput} ${style.formboxheight} form-select form-control`} onSelect={formik.handleChange} onChange={(e)=>{handlecounty(e)}} >
                                                <option value="">--Select--</option>
                                                {
                                                    countrydata.map( (getcountry,index)=>(
                                                    <option value={getcountry.country_name} key={index}>{getcountry.country_name}</option> 
                                                    ))
                                                }
                                            </select> 
                                            {formik.errors.country && formik.touched.country && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.country}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-3 mb-3">
                                        <p className="text-start mb-1"><label htmlFor="exampleInputdep" className={`${style.formlabel} form-label`}>State</label></p>
                                             <select name='state'  className={`${style.forminput} ${style.formboxheight} form-select form-control`} onChange={(e)=>handlestate(e)}>
                                                <option value="">--Select--</option>
                                                {
                                                    states.map((getstate, index)=>(
                                                        <option value={getstate.state_name} key={index}>{ getstate.state_name }</option>
                                                    ))
                                                }
                                            </select>
                                            {formik.errors.state && formik.touched.state && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.state}</p>
                                    )}
                                    </div> 

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleterritory " className={`${style.formlabel} form-label`}>City/Union Territory</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.city} onChange={formik.handleChange}  name="city"  placeholder="Enter city name" />
                                    {formik.errors.city && formik.touched.city && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.city}</p>
                                    )}
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplepinCode " className={`${style.formlabel} form-label`}>Pin Code</label></p>
                                    <input type="number" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.pinCode} onChange={formik.handleChange}  name="pinCode" placeholder="Enter pin code" />
                                    {formik.errors.pinCode && formik.touched.pinCode && (
                                        
                                        <p className={`${style.errors}`}>{formik.errors.pinCode}</p>
                                    )}
                                    </div>


                                   

                                </div>
                            {/* </form> */}

                            </div>
                        </div>
                    </div>

                    <div className="conteiner-fluid mx-auto">
                        <div className="row mx-auto">
                            <div className={`${style.borderbox} col px-0 py-3 mt-3`}>
                            <div className="container">
                                <div className="row">
                                    <div className="col text-md-end">
                                        <button  className={`${style.delete} me-2`} onClick={()=>router.push('/Prebooking-Forms/Step1/step1')}>Back</button>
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
export default Step2;
