
import React, { useEffect } from "react";
import style from "../Step1/step1.module.css";
import Image from "next/image";
import Link from "next/link";
import Paymentheader from "../Payment-Header/Header";
import HDFC from "../../../assets/images/payment/hdfc.png"
import Razorpay from "../../../assets/images/payment/razorpay.png"
import { useState } from "react";
import Timeline from "../../../components/timeline/Timeline";
import { useRouter } from "next/router";
import { GetFees, GetPaymentLink } from "../../../components/Service/PaymentformServices";
import { GetFormDatas} from "../../../components/Service/PrebookingService";
import { useFormik } from "formik";
import * as Yup from "yup";
const Step4 = () => {
    const routes = useRouter()
    const [topping, setTopping] = useState("online");

    const [studentDetails, setstudentDetails] = useState();
    const [batchDetails, setBatchDetails] = useState()
const [totalFee, settotalFee] = useState(30000)
    console.log(routes.query.id);
    const onOptionChange = e => {
        setTopping(e.target.value)
    }
    const getbatchApicall = (data) => {
        GetFees(
            data
        ).then(response => {
            setBatchDetails(response.data)

        }).catch(err => {
            console.log(err)
        })
        // GetTotalFees(
        //     {preBookingId:sessionStorage.getItem("preBookingId")}
        // ).then(response => {
        //     settotalFee(response.data[0].totalPayable
        //     )

        // }).catch(err => {
        //     console.log(err)
        // })
    }


    const PayNow =()=>{
        const Data ={
            name: studentDetails?.studentName,
            emailId:studentDetails?.emailId,
            phoneNo: studentDetails.stPhoneNumber,
            fee_type: "Fee",
            address: studentDetails?.address,
            state: studentDetails?.state,
            city: studentDetails.city,
            zipcode: studentDetails.pinCode,
            amount: totalFee,
            location: "CC_NB_Online_test"
        }
        GetPaymentLink(Data).then(response=>{
console.log(
    response
)
sessionStorage.setItem("TransactionId" , response.tsx_id);
routes.push(response.statusText)
        }).catch(err=>{
            console.log(err)
        })
    }


    const formik = useFormik({

        initialValues: {



            topping1: "hdfcpay"

        },

        validationSchema: Yup.object({

            topping1: Yup.string().required("Required")

        }),

        onSubmit: values => {

            console.log("submitted", values);

            PayNow()

        }

    });
    useEffect(() => {

        if (sessionStorage.getItem("preBookingId")) {
            GetFormDatas({
                preBookingId: sessionStorage.getItem("preBookingId")
            }).then(response => {
                setstudentDetails(response.data[0]);
                getbatchApicall(response.data[0].batchId);

            }).catch(err => {
                console.log(err)
            })
        }
        else {
            routes.push('/Prebooking-Forms/Step1/step1')
        }
    }, [])

    return (
        <>
            <Paymentheader />
            <Timeline timelines={4} />
            <form autoComplete="off" onSubmit={formik.handleSubmit}>
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-10 col-lg-8 col-xl-7 mx-auto pt-3">
                 
                            <p className={`${style.formtitle} pt-2`}>Billing Address</p>
                            <div className="row">
                                <address>
                                    <p className={`${style.addresscontent} mb-0`}>{studentDetails?.studentName},</p>
                                    <p className={`${style.addresscontent} mb-0`}>{studentDetails?.address}</p>
                                    {/* <p className={`${style.addresscontent} mb-0`}>135, Survoday Mill Compound,</p>
                                    <p className={`${style.addresscontent} mb-0`}>Market Road, Chennai, Tamil Nadu - 600 034.</p> */}
                                    <p className={`${style.addresscontent} mb-0`}>Phone :  {studentDetails?.stPhoneNumber}</p>
                                    <p className={`${style.addresscontent} mb-0`}>Email :  {studentDetails?.emailId}</p>
                                </address>
                                <p className={`${style.redunderline} mb-0`} style={{ textDecoration: "underline" }}><Link href="/Prebooking-Forms/Step5/step5" className={`${style.redunderlinealink}`}>Add a different billing address</Link></p>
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
                                <p className={`${style.formtitle} `}>Amount to Pay</p>
                                <p className={`${style.addresscontent} mb-0`}>Total Fees (inclusive of 18% GST)</p>
                                <p className={`${style.value}`}>₹ {totalFee}</p>
                            </div>

                            <div className="row">
                                <div className="col-12 col-md-6 mb-3">
                                    <p className={`${style.formtitle} `}>Payment Mode</p>

                                    <input className={`${style.formradio} form-check-input`} type="radio"
                                        name="topping"
                                        value="online"
                                        id="medium"
                                        checked={topping === "online"}
                                        onChange={onOptionChange} />
                                    <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault5"> Online</label>
                                    <input className={`${style.formradio} form-check-input`} type="radio"
                                        name="topping"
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
                                            checked={topping === "hdfcpay"} 
                                            // onChange={onOptionChange}
                                            />
                                            <label className={`${style.checkboxcontent} form-check-label`} htmlFor="invalidCheck2"></label>
                                            <Image src={HDFC} alt="HDFC-logo" className="img-fluid" />
                                        </div>
                                    </div>



                                    {/* <div className="col-md-3 pt-3 pt-md-0">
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
                                    </div> */}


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
                                    <button type="submit" className={`${style.paymentbutton}`} onClick={()=>formik.handleSubmit}>Pay Now</button>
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
