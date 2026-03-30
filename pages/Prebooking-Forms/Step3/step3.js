import React, { useEffect, useState } from "react";
import style from "../Step1/step1.module.css";
import Image from "next/image";
import Link from "next/link";
import Paymentheader from "../Payment-Header/Header";
import tickcircle from "../../../assets/images/payment/tickcircle.svg";
import addcircle from "../../../assets/images/payment/addcircle.svg";
import fee from "../../../assets/images/payment/fee.svg";
import whitecircle from "../../../assets/images/payment/whitecircle.svg";
import { useRouter } from "next/router";
import Timeline from "../../../components/timeline/Timeline";
import { Step3post } from "../../../components/Service/step3post";
import moment from "moment";
import { Form3, GetFormDatas } from "../../../components/Service/PrebookingService";
// import { format, parseISO } from 'date-fns'
const Step3 = () => {
    
    const routes = useRouter();
    console.log(routes.query.courseType);
    const [preBookingId, setpreBookingId] = useState("")
    const [batchType, setBatchType] = useState("all");
    const [selectedBatch, setselectedBatch] = useState(null);
    const [batches, setBatches] = useState();
    const [totalfee, settotalfee] = useState(0);
    const [error, seterror] = useState("");
    const [course_type,setCourseType] = useState(routes.query.courseType);
    const onOptionChange = e => {
        setBatchType(e.target.value)
    }

    const GetBatchesApiCall = (data) => {
        Step3post(data)
            .then(response => {
                setBatches(response.data);
            })
            .catch(error => {
                console.log(error, "failure");
            })
    }

    const Back = () => {
        routes.push('/Prebooking-Forms/Step2/step2');
    }

    const Next = () => {
        if (selectedBatch != null) {
            const Values = {
                preBookingId: preBookingId,
                batchId: [selectedBatch],
                preAmount : totalfee
            }
            Form3(Values)
                .then(response => {
                    routes.push({ pathname: "/Prebooking-Forms/Step4/step4", query: response.data[0].preBookingId })
                })
                .catch(error => {
                    console.log(error)
                })
        }
        else {
            alert("Select Atleast One Batch")
        }
    }

    useEffect(() => {
       
        if (sessionStorage.getItem("preBookingId")) {
            GetFormDatas({
                preBookingId:sessionStorage.getItem("preBookingId")
            }).then(response=>{
                {response.data[0].courseType?
            setCourseType(response.data[0].courseType):null}
            setpreBookingId(response.data[0].preBookingId)
            GetBatchesApiCall({ "courseType": response.data[0].courseType })
            
            }).catch(err=>{
            console.log(err)
            })
               }
               else{
                routes.push('/Prebooking-Forms/Step1/step1')
               }
               
               

    }, [])

    const HandleBatchChange = (index) => {
        setselectedBatch(batches[index].batchId);
        console.log(batches[index].courseName);
        // const fees = totalfee + batches[index].totalFee
        settotalfee(30000);
    }
    const RemoveSelected = (data) => {
        setselectedBatch(null)
        settotalfee(0)
    }
    return (
        <>
            <Paymentheader />
            <Timeline timelines={3} />
            <div className="container">
                <div className="row">
                    <div className="col pt-3">
                        <p className={`${style.formtitle} pt-2`}>Select Batch Details</p>
                        <div className={`${style.formlabel} pt-3`}>
                            <span className="pe-4">
                                Show only
                            </span>
                            <input className={`${style.formcheckboxradio} form-check-input`} checked={batchType === "all"} value="all" onChange={onOptionChange} onClick={() => GetBatchesApiCall({ "courseType": course_type })} type="radio" name="flexRadioDefault2" id="flexRadioDefault1" />
                            <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault1">
                                All
                            </label>
                            <input className={`${style.formcheckboxradio} form-check-input`} checked={batchType === "online"} value="online" onChange={onOptionChange} onClick={() => GetBatchesApiCall({ "courseType": course_type, "mode": "Online" })} type="radio" name="flexRadioDefault2" id="flexRadioDefault1" />
                            <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault1">
                                Online
                            </label>
                            <input className={`${style.formcheckboxradio} form-check-input`} checked={batchType === "offline"} value="offline" onChange={onOptionChange} onClick={() => GetBatchesApiCall({ "courseType": course_type, "mode": "Offline" })} type="radio" name="flexRadioDefault2" id="flexRadioDefault2" />
                            <label className={`${style.formlabel} form-check-label px-2`} htmlFor="flexRadioDefault2">
                                Offline
                            </label>
                        </div>

                        <div className="row pt-4">

                            {batches?.map((item, index) => (<div className="col-md-6 col-lg-4 col-xl-3 col-12 mb-4" key={index}>
                                <div className={`${style.step3box} h-100`}>
                                    <div className={`${style.box1height} p-2`}>
                                        <div className={`${style.fontboldcontent} pb-1`}>
                                            {item.courseName}
                                        </div>
                                        <div className={`${style.formlabel} pb-1`}>
                                            {item.batch}
                                        </div>
                                        <div className={`${style.sectiontax} pb-1`}>
                                            Total Fees (inclusive of 18% GST)
                                        </div>
                                        <div className={`${style.sectionamount}`}>
                                            ₹ {item.totalFee}
                                        </div>
                                    </div>
                                    <hr className="my-1" />
                                    <div className={`${style.box2height} p-2`}>
                                        <div className="row">
                                        <div className="col-6">
                                                <div className={`${style.sectiontax} pb-1`}>
                                                    Started on
                                                </div>
                                                <div className={`${style.sectiondate} pb-1`}>

                                                    {item.startDate ? moment(item.startDate).format("DD-MM-YYYY") : "--"}

                                                </div>
                                            </div>

                                            <div className="col-6">
                                                <div className={`${style.sectiontax} pb-1`}>
                                                    Duration
                                                </div>
                                                <div className={`${style.sectiondate} pb-1`}>
                                                    {item.duration}
                                                </div>
                                            </div>

                                            <div className="col-6">
                                                <div className={`${style.sectiontax} pb-1`}>
                                                    Tuition Fees
                                                </div>
                                                <div className={`${style.sectiondate} pb-1`}>
                                                    ₹ {item.tuitionFee}
                                                </div>
                                            </div>

                                            <div className="col-6">
                                                <div className={`${style.sectiontax} pb-1`}>
                                                    Material Fees
                                                </div>
                                                <div className={`${style.sectiondate} pb-1`}>
                                                    ₹  {item.materialFee}
                                                </div>
                                            </div>

                                        </div>

                                    </div>

                                    <div className={`${style.divbgcolor} p-2`}>

                                        <div className="row">

                                            <div className="col-6">

                                                {/* {topping== "all" ? item.online=="yes" && item.offline=="yes" ? */}
                                                {/* // <select className={`${style.step3select} ${style.formboxheight} form-select form-control`} id="autoSizingSelect" name="" autoComplete="off" required>
                                                    //     <><option value="" disabled selected hidden>--Select--</option><option value="Online">Online</option><option value="Offline">Offline</option></>
                                                    // </select>
                                                    // : item.online=="yes" && item.offline=="No" ?
                                                    //  <input type="text" className={`${style.forminput1} ${style.step3formboxheight} form-control`} autoComplete="off" name="" minLength="2" placeholder="Enter city name" value="online" required />
                                                    // :
                                                    // <input type="text" className={`${style.forminput1} ${style.step3formboxheight} form-control`} autoComplete="off" name="" minLength="2" placeholder="Enter city name" value="offline" required />
                                                    // : topping=="online" && item.online=="yes"  ?  */}
                                                {item.mode == "Online" ?
                                                    <input type="text" className={`${style.forminput1} ${style.step3formboxheight} form-control`} autoComplete="off" name="" minLength="2" placeholder="Enter city name" value="online" required />
                                                    : <input type="text" className={`${style.forminput1} ${style.step3formboxheight} form-control`} autoComplete="off" name="" minLength="2" placeholder="Enter city name" value="offline" required />
                                                }


                                            </div>

                                            {/* <div className="col-6">
                                                {item.courseselected == false ? <button type="submit" onClick={() => changebuttons(index, !item.courseselected)} className={`${style.step3btn}`}><Image src={addcircle} alt="add circle" title="add circle" className="img-fluid" /><span className="ps-3">Add</span></button>
                                                    : <button type="submit" onClick={() => changebuttons(index, !item.courseselected)} className={`${style.step3btn2}`}><Image src={whitecircle} alt="white circle" title="white circle" className="img-fluid" /><span className="ps-3">Added</span></button>}
                                            </div> */}
                                            <div className="col-6">
                                                {selectedBatch==(item.batchId) ?
                                                    <button type="submit" onClick={() => RemoveSelected(index)} className={`${style.step3btn2}`}><Image src={whitecircle} alt="white circle" title="white circle" className="img-fluid" /><span className="ps-3">Added</span></button>
                                                    : <button type="" onClick={() => HandleBatchChange(index)} className={`${style.step3btn}`}><Image src={addcircle} alt="add circle" title="add circle" className="img-fluid" /><span className="ps-3">Add</span></button>}</div>
                                        </div>

                                    </div>


                                </div>
                            </div>))}

                            {/* {batches.map((item, index) => (<div className="col-md-6 col-lg-4 col-xl-3 col-12 mb-4">
                                <div className={`${style.step3box} h-100`} key={index}>
                                    <div className={`${style.box1height} p-2`}>
                                        <div className={`${style.fontboldcontent} pb-1`}>
                                            {item.course}
                                        </div>
                                        <div className={`${style.formlabel} pb-1`}>
                                            {item.time}
                                        </div>
                                        <div className={`${style.sectiontax} pb-1`}>
                                            {item.totalfee}
                                        </div>
                                        <div className={`${style.sectionamount}`}>
                                            ₹ {item.totalamount}
                                        </div>
                                    </div>
                                    <hr className="my-1" />
                                    <div className={`${style.box2height} p-2`}>

                                        <div className="row">

                                            <div className="col-6">
                                                <div className={`${style.sectiontax} pb-1`}>
                                                    {item.start}
                                                </div>
                                                <div className={`${style.sectiondate} pb-1`}>
                                                    {item.startdate}
                                                </div>
                                            </div>

                                            <div className="col-6">
                                                <div className={`${style.sectiontax} pb-1`}>
                                                    {item.duration}
                                                </div>
                                                <div className={`${style.sectiondate} pb-1`}>
                                                    {item.period}
                                                </div>
                                            </div>

                                            <div className="col-6">
                                                <div className={`${style.sectiontax} pb-1`}>
                                                    {item.tuitionfee}
                                                </div>
                                                <div className={`${style.sectiondate} pb-1`}>
                                                    {item.tuitionamount}
                                                </div>
                                            </div>

                                            <div className="col-6">
                                                <div className={`${style.sectiontax} pb-1`}>
                                                    {item.materialfee}
                                                </div>
                                                <div className={`${style.sectiondate} pb-1`}>
                                                    {item.materialamount}
                                                </div>
                                            </div>

                                        </div>

                                    </div>

                                    <div className={`${style.divbgcolor} p-2`}>

                                        <div className="row">

                                            <div className="col-6">

                                                {item.coursetime == "both" ?
                                                    <select className={`${style.step3select} ${style.formboxheight} form-select form-control`} id="autoSizingSelect" name="" autoComplete="off" required>
                                                        <><option value="" disabled selected hidden>--Select--</option><option value="Online">Online</option><option value="Offline">Offline</option></>
                                                    </select>
                                                    : item.coursetime == "online" ?
                                                        <input type="text" className={`${style.forminput1} ${style.step3formboxheight} form-control`} autoComplete="off" name="" minLength="2" placeholder="Enter city name" value="online" required />
                                                        : <input type="text" className={`${style.forminput1} ${style.step3formboxheight} form-control`} autoComplete="off" name="" minLength="2" placeholder="Enter city name" value="offline" required />
                                                }


                                            </div>

                                            <div className="col-6">
                                                {item.courseselected == false ? <button type="submit" onClick={() => changebuttons(index, !item.courseselected)} className={`${style.step3btn}`}><Image src={addcircle} alt="add circle" title="add circle" className="img-fluid" /><span className="ps-3">Add</span></button>
                                                    : <button type="submit" onClick={() => changebuttons(index, !item.courseselected)} className={`${style.step3btn2}`}><Image src={whitecircle} alt="white circle" title="white circle" className="img-fluid" /><span className="ps-3">Added</span></button>}
                                            </div>
                                        </div>

                                    </div>


                                </div>
                            </div>))} */}

                            {/* <div className="col-md-6 col-xl-4 col-12">
                                        <div className={`${style.step3box}`}>
                                            <div className="p-2">
                                                <div className={`${style.fontboldcontent} pb-1`}>
                                                    GSPCM
                                                </div>
                                                <div className={`${style.formlabel} pb-1`}>
                                                    Reg-08.00 Am to 10.30 Am - Batch 1
                                                </div>
                                                <div className={`${style.sectiontax} pb-1`}>
                                                    Total Fees (inclusive of 18% GST)
                                                </div>
                                                <div className={`${style.sectionamount}`}>
                                                    ₹ 111,000.00
                                                </div>
                                            </div>
                                            <hr className="my-1" />
                                            <div className="p-2">

                                                <div className="row">

                                                    <div className="col-6">
                                                        <div className={`${style.sectiontax} pb-1`}>
                                                            Started on
                                                        </div>
                                                        <div className={`${style.sectiondate} pb-1`}>
                                                            01/12/2022
                                                        </div>
                                                    </div>

                                                    <div className="col-6">
                                                        <div className={`${style.sectiontax} pb-1`}>
                                                            Duration
                                                        </div>
                                                        <div className={`${style.sectiondate} pb-1`}>
                                                            11 Months
                                                        </div>
                                                    </div>

                                                    <div className="col-6">
                                                        <div className={`${style.sectiontax} pb-1`}>
                                                            Tuition Fees
                                                        </div>
                                                        <div className={`${style.sectiondate} pb-1`}>
                                                            ₹ 103,500.00
                                                        </div>
                                                    </div>

                                                    <div className="col-6">
                                                        <div className={`${style.sectiontax} pb-1`}>
                                                            Material Fees
                                                        </div>
                                                        <div className={`${style.sectiondate} pb-1`}>
                                                            ₹ 7,500.00
                                                        </div>
                                                    </div>

                                                </div>

                                            </div>

                                        <div className={`${style.divbgcolor} p-2`}>

                                            <div className="row">

                                                <div className="col-6">
                                                    <select className={`${style.step3select} ${style.formboxheight} form-select form-control`} id="autoSizingSelect" name="" autoComplete="off"  required>
                                                        <option value="" disabled selected hidden>--Select--</option>
                                                        <option value="Online">Online</option>
                                                        <option value="Offline">Offline</option>
                                                    </select>
                                                </div>

                                                <div className="col-6">
                                                    <button type="submit" className={`${style.step3btn}`}><Image src={addcircle} alt="add circle" title="add circle" className="img-fluid"/><span className="ps-3">Add</span></button>
                                                </div>
                                            </div>

                                        </div>

                                        </div>
                                    </div> */}
                        </div>

                    </div>
                </div>
            </div>

            <div className="conteiner-fluid mx-auto">
                <div className="row mx-auto">
                    <div className={`${style.borderbox} col px-0 py-3 mt-3`}>
                        <div className="container">
                            <div className="row">
                                <div className="col text-md-end">
                                    <span>
                                        <span>
                                            <span className="pe-2">
                                                <Image src={tickcircle} alt="course select" title="course select" className="img-fluid" />
                                            </span>
                                            <span className={`${style.fontboldcontent}`}>
                                                {selectedBatch!=null ? "1" : "0"} Course Selected
                                            </span>
                                        </span>
                                        <span>
                                            <span className="px-2">
                                                <Image src={fee} alt="total fees" title="total fees" className="img-fluid" />
                                            </span>
                                            <span className={`${style.fontboldcontent} pe-4`}>
                                                ₹ {totalfee}
                                            </span>
                                        </span>
                                    </span>
                                    <br className="d-md-none d-block" />
                                    <button type="submit" className={`${style.delete} me-2 mt-md-0 mt-3`} onClick={Back}>Back</button>
                                    <button type="submit" className={`${style.paymentbutton} mt-md-0 mt-3`} onClick={Next}>Next</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Step3;
