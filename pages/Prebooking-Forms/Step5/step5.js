
import React, { useEffect } from "react";
import style from "../Step1/step1.module.css";
import Image from "next/image";
import Link from "next/link";
import Paymentheader from "../Payment-Header/Header";
import countrydata from "../Step2/Countrydata.json";
import HDFC from "../../../assets/images/payment/hdfc.png"
import Razorpay from "../../../assets/images/payment/razorpay.png"
import { useState } from "react";
import { GetFees, GetTotalFees } from "../../../components/Service/PaymentformServices";
import { Form2, GetFormDatas} from "../../../components/Service/PrebookingService";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/router";
const Step4 = () => {
const routes =useRouter();
    const [countryid, setcountryid] = useState();
    const [states, setStates] = useState([]);
    const [stateid, setStateid] = useState('');
const [preBookingId, setpreBookingId] = useState("")
const [studentDetails, setstudentDetails] = useState();
    const [batchDetails, setBatchDetails] = useState()
const [totalFee, settotalFee] = useState(30000)
const getbatchApicall = (data) => {
    GetFees(
        data
    ).then(response => {
        console.log(response)
        setBatchDetails(response.data)

    }).catch(err => {
        console.log(err)
    })
    GetTotalFees(
        {preBookingId:sessionStorage.getItem("preBookingId")}
    ).then(response => {
        settotalFee(response.data[0].totalPayable
        )

    }).catch(err => {
        console.log(err)
    })
}
    const handlecounty = (e) => {
        const getcountryId = e.target.value;
        const getStatedata = countrydata.find(country => country.country_name === getcountryId).states;
        setStates(getStatedata);
        setcountryid(getcountryId);
        formik.setFieldValue("country", e.target.value)
    }

    const handlestate = (e) => {
        const stateid = e.target.value;
        console.log(stateid);
        setStateid(stateid);
        formik.setFieldValue("state", stateid)

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Get Country id" + countryid + " And " + stateid);
    }

    const [topping, setTopping] = useState("online");

    const onOptionChange = e => {
        setTopping(e.target.value)
    }
    const PayNow = () => {
        const Data = {
            name: studentDetails?.studentName,
            emailId: studentDetails?.emailId,
            phoneNo: studentDetails.stPhoneNumber,
            fee_type: "Fee",
            address: studentDetails?.address,
            state: studentDetails?.state,
            city: studentDetails.city,
            zipcode: studentDetails.pinCode,
            amount: totalFee,
            location: "CC_NB_Online_test"
        }
        GetPaymentLink(Data).then(response => {
            console.log(
                response
            )
            routes.push(response.statusText)
        }).catch(err => {
            console.log(err)
        })
    }
    const formik = useFormik({
        initialValues: {
            preBookingId:preBookingId,
            address: "",
            country: countryid,
            state: stateid,
            city: "",
            pinCode: ""
        },
        validationSchema: Yup.object({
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
            console.log("submitted", values);
            Form2(values)
                .then(response => {
                    console.log(response.data[0].preBookingId);
                    PayNow()

                })
                .catch(error => {
                    console.log(error)
                })

        }
    });
    useEffect(() => {
        console.log(sessionStorage.getItem("preBookingId"))
        const studenUDSSS =sessionStorage.getItem("preBookingId")
        setpreBookingId(studenUDSSS)
     if(sessionStorage.getItem("preBookingId")){
        setpreBookingId(sessionStorage.getItem("preBookingId"))
        formik.setFieldValue('preBookingId',sessionStorage.getItem("preBookingId"))
        GetFormDatas({
            preBookingId: sessionStorage.getItem("preBookingId")
        }).then(response => {
            setstudentDetails(response.data[0]);
            getbatchApicall(response.data[0].batchId);

        }).catch(err => {
            console.log(err)
        })
    
     }
     else{
        routes.push("./Prebooking-Forms/Step4/step4")
     } 
    }, [])
    
    return (
        <>
            <Paymentheader />
            <form autoComplete="off" onSubmit={formik.handleSubmit}>
                <div className="container">
                    <div className="row">
                        <div className="col-12 col-md-10 col-lg-8 col-xl-7 mx-auto pt-3">

                            <p className={`${style.formtitle} pt-2`}>Billing Address</p>
                            <div className="row">
                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleaddress " className={`${style.formlabel} form-label`}>address</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.address} onChange={formik.handleChange} name="address" placeholder="address" />
                                    {formik.errors.address && formik.touched.address && (

                                        <p className={`${style.errors}`}>{formik.errors.address}</p>
                                    )}
                                </div>


                                <div className="col-12 col-md-3 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleInputdep" className={`${style.formlabel} form-label`}>country</label></p>
                                    <select name='country' className={`${style.forminput} ${style.formboxheight} form-select form-control`} value={formik.values.country} onSelect={formik.handleChange} onChange={(e) => { handlecounty(e) }} >
                                        <option value="">--Select--</option>
                                        {
                                            countrydata.map((getcountry, index) => (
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
                                    <select name='state' className={`${style.forminput} ${style.formboxheight} form-select form-control`} value={formik.values.state} onChange={(e) => handlestate(e)}>
                                        <option value="">--Select--</option>
                                        {
                                            states.map((getstate, index) => (
                                                <option value={getstate.state_name} key={index}>{getstate.state_name}</option>
                                            ))
                                        }
                                    </select>
                                    {formik.errors.state && formik.touched.state && (

                                        <p className={`${style.errors}`}>{formik.errors.state}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="exampleterritory " className={`${style.formlabel} form-label`}>City/Union Territory</label></p>
                                    <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.city} onChange={formik.handleChange} name="city" placeholder="Enter city name" />
                                    {formik.errors.city && formik.touched.city && (

                                        <p className={`${style.errors}`}>{formik.errors.city}</p>
                                    )}
                                </div>

                                <div className="col-12 col-md-6 mb-3">
                                    <p className="text-start mb-1"><label htmlFor="examplepinCode " className={`${style.formlabel} form-label`}>Pin Code</label></p>
                                    <input type="number" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" value={formik.values.pinCode} onChange={formik.handleChange} name="pinCode" placeholder="Enter pin code" />
                                    {formik.errors.pinCode && formik.touched.pinCode && (

                                        <p className={`${style.errors}`}>{formik.errors.pinCode}</p>
                                    )}
                                </div>


                                <p className={`${style.redunderline} mb-0`} style={{ textDecoration: "underline" }}><Link href="/Prebooking-Forms/Step4/step4" className={`${style.redunderlinealink}`}>Use the parent&apos;s address</Link></p>
                            </div>

                            <div className="row">
                                <p className={`${style.formtitle} pt-3`}>Course & Batch</p>
                                {batchDetails?.map((item, index) => (
                                <div className="col-md-6 col-xl-5 mb-3 mb-md-4 col-12" key={index}>
                                    <div className="p-3 h-100" style={{ border: "1px solid #D0D0E0" }}>
                                        <p className={`${style.boxcontent} mb-0`}>{item.courseType}</p>
                                        <p className={`${style.boxcontent} mb-0`}>{item.courseName}</p>
                                        <p className={`${style.addresscontent} mb-0 pt-2`}>{item.batch}</p>
                                    </div>
                                </div>
                                 ))}
                            </div>
                               

                            <div className="row">
                                <div className="col">
                                    <p className={`${style.formtitle} `}>Amount to Pay</p>
                                    <p className={`${style.addresscontent} mb-0`}>Total Fees (inclusive of 18% GST)</p>
                                    <p className={`${style.value}`}>₹ {totalFee}</p>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-12 col-md-6 mb-3">
                                    <p className={`${style.formtitle} `}>Payment Mode</p>
                                    <input className={`${style.formradio} form-check-input`} type="radio" name="topping"
                                        value="online"
                                        id="medium"
                                        checked={topping === "online"}
                                        onChange={onOptionChange} />
                                    <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault5"> Online</label>
                                    <input className={`${style.formradio} form-check-input`} type="radio" name="topping"
                                        value="DD"
                                        id="medium"
                                        checked={topping === "DD"}
                                        onChange={onOptionChange} />
                                    <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault6"> DD</label>
                                </div>
                            </div>


                            {topping == "DD" &&
                                <div className="row">
                                    <div className="col-12 col-md-6 mb-3">
                                        <p className="text-start mb-1"><label htmlFor="exampleaddress " className={`${style.formlabel} form-label`}>Bank Name</label></p>
                                        <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" name="" minLength="2" placeholder="Enter bank name" required />
                                    </div>

                                    <div className="col-12 col-md-3 mb-3">
                                        <p className="text-start mb-1"><label htmlFor="exampleaddress " className={`${style.formlabel} form-label`}>DD Number</label></p>
                                        <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" name="" minLength="6" placeholder="Enter DD number" required />
                                    </div>



                                    <div className="col-12 col-md-3 mb-3">
                                        <p className="text-start mb-1"><label htmlFor="exampleInputdep" className={`${style.formlabel} form-label`}>DD Date</label></p>
                                        <input type="date" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" name="" placeholder="--Select--" required />
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                        <p className="text-start mb-1"><label htmlFor="exampleterritory " className={`${style.formlabel} form-label`}>Details</label></p>
                                        <input type="text" className={`${style.forminput1} ${style.formboxheight} form-control`} autoComplete="off" name="" minLength="3" placeholder="Enter additional details" required />
                                    </div>

                                </div>
                            }

                            {topping == "online" &&
                                <div className="row">

                                    <div className="col-md-3">
                                        <div className={`${style.box} p-3 h-100`}>
                                            <input className={`${style.formradio} ${style.formradiocheck} form-check-input`} type="radio" name="topping1"
                                                value={formik.values.topping1}
                                                id="hdfcpay"
                                             checked={topping === "hdfcpay" } 
                                            // onChange={onOptionChange}
                                            />
                                            <label className={`${style.checkboxcontent} form-check-label`} htmlFor="invalidCheck2"></label>
                                            <Image src={HDFC} alt="HDFC-logo" className="img-fluid" />
                                        </div>
                                    </div>



                                    <div className="col-md-3 pt-3 pt-md-0">
                                        <div className={`${style.box} p-3 h-100`}>
                                            <input className={`${style.formradio}  ${style.formradiocheck}  form-check-input`} type="radio" name="topping1"
                                                value="razorpay"
                                                id="razorpay"
                                            // checked={topping === "razorpay"} 
                                            // onChange={onOptionChange}
                                            />
                                            <label className={`${style.checkboxcontent} form-check-label`} htmlFor="invalidCheck2"></label>
                                            <Image src={Razorpay} alt="HDFC-logo" className="img-fluid" />
                                        </div>
                                    </div>


                                </div>
                            }




                        </div>
                    </div>
                </div>


                <div className="conteiner-fluid mx-auto">
                    <div className="row mx-auto">
                        <div className={`${style.borderbox} col px-0 py-3 mt-3`}>
                            <div className="container">
                                <div className="row">
                                    <div className="col text-md-end">
                                        <button type="submit" className={`${style.delete} me-2`}>Back</button>
                                        <button type="submit" className={`${style.paymentbutton}`} onClick={() => formik.handleSubmit}>Pay Now</button>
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
export default Step4;
