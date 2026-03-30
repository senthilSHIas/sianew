import styles from "./upsc-interview.module.css";
import Link from "next/link";
import ReCAPTCHA from "react-google-recaptcha";
import { useState } from "react";
import { createUser } from "../../components/Service/Userservice";
import dynamic from 'next/dynamic';
const Otpverification = dynamic(()=>import("../../components/Modal/Otpverification"));

const Interview_2022_Free_Coaching_Form = () => {
  const [verified, setverified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [modalOtp, setModalOtp] = useState(false);
  const [modalOtpstatus, setmodalOtpstatus] = useState(null);
  const [valuephno, setvaluephno] = useState(undefined);
  const [captchaerror, setcaptchaerror] = useState(undefined);
  const [pdferror, setpdferror] = useState(undefined);
  const [imgerror, setimgerror] = useState(undefined);

  function onChange(value) {
    if (value == null) {
      setverified(false);
    }
    else {
      setverified(true);
    }
  }

  const [base64ImageToUpload, setbase64ImageToUpload] = useState();
  const [base64PdfToUpload, setbase64PdfToUpload] = useState();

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

  const uploadDocument = async (event, type) => {
    const file = event.target.files[0];

    const base64 = await convertBase64(file);
    const updloadFile = {
      "name": file.name,
      "type": file.type,
      "content": base64.split(",")[1],
      "base64": base64
    }
    if (type == "image") {
      setbase64ImageToUpload(updloadFile);
    } else if (type == "pdf") {
      setbase64PdfToUpload(updloadFile);
    }
  };

  const imageUpload = (e) => {

    if ((e.target.files[0].size / 1024) <= 1024) {

      document.getElementById("fileindex").value = e.target.files[0].name;
      uploadDocument(e, "image");
    }
    else {
      setimgerror(true);
      setTimeout(() => {
        setimgerror(false);
      }, 3000);
      document.getElementById("imagefile").value = "";

    }

  };

  const pdfUpload = (e) => {

    if ((e.target.files[0].size / 1024) <= 2048) {
      document.getElementById("selectpdf").value = e.target.files[0].name;
      uploadDocument(e, "pdf");
    }
    else {

      setpdferror(true);
      setTimeout(() => {
        setpdferror(false);
      }, 3000);
      document.getElementById("pdfid").value = "";

    }

  };

  async function handleOnSubmit(e) {
    e.preventDefault();
    if (verified) {
      const formData = {};

      Array.from(e.currentTarget.elements).forEach((field) => {
        if (!field.name) return;
        formData[field.name] = field.value;
      });
      formData['countryCode'] = "+91";
      formData['phoneNo'] = formData['phoneNo'].substring(formData['phoneNo'].indexOf(' ') + 1).trim().replace(/[^0-9]/g, "");
      formData["imageFile"] = base64ImageToUpload;
      formData["pdfFile"] = base64PdfToUpload;
      formData["photo"] = base64ImageToUpload.base64;
      formData["pdf"] = base64PdfToUpload.base64;
      formData["formType"] = "interview2022FreeCoaching";
      formData['title'] = "Interview 2022 - Free Coaching";


      setIsLoading(true);
      createUser(formData)
        .then(response => {
          setModalOtp(true);
          setmodalOtpstatus(response.message);
          window.grecaptcha.reset(setverified);
          setverified(false);
          setvaluephno(undefined);
          document.getElementById("interview2022form").reset();
          setIsLoading(false);
        })
        .catch(error => {
          setModalOtp(true);
          setmodalOtpstatus("failure");
          window.grecaptcha.reset(setverified);
          setverified(false);
          setIsLoading(false);
        })

    }
    else {
      setcaptchaerror(true);
      setTimeout(() => {
        setcaptchaerror(false);
      }, 3000);
    }
  }

  return (
    <>

      {isLoading &&
        <div class="APIPreLoader" id="APIPreLoader">
          <div class="loader">Loading...</div>
        </div>
      }

      <Otpverification show={modalOtp} title={modalOtpstatus} frompage="interview2022FreeCoaching" onHide={() => setModalOtp(false)} />
      <div className=" pt-3">
        <div className="row mx-auto pt-3" style={{ background: "#FFF2F2 0% 0% no-repeat padding-box", opacity: "1" }}>

          <div className="container pt-4 ">
            <div className="row">
              <p className={`${styles.contactheader} text-center`}>Enquiry</p>
              <p className={`${styles.acheiverrank} text-center mb-0`}>kindly fill out the form below. We will get in touch with you shortly.</p>
            </div>

            <div className="row">

              <div className="col-md-8 col-12 mx-auto">

                <form onSubmit={handleOnSubmit} id="interview2022form" autoComplete="off">

                  <div className="row pt-4">

                    <div className="col-12 col-lg-4 col-xl-3">
                      <div className="mb-4">
                        {/* <p className="text-start mb-0"><label htmlFor="exampleInputName " className={`${styles.acheiverrank} form-label`}>Name<span className={`${styles.formstar}`}>*</span></label></p> */}
                        <input type="text" className={`${styles.acheiverrank} form-control`} placeholder="Name" autoComplete="off" name="name" minLength="1" required />
                      </div>
                    </div>

                    <div className="col-12  col-lg-4 col-xl-3">
                      <div className="mb-4">
                        {/* <p className="text-start mb-0"><label htmlFor="exampleInputmail" className={`${styles.acheiverrank} form-label`}>Email Address<span className={`${styles.formstar}`}>*</span></label></p> */}
                        <input type="email" className={`${styles.acheiverrank} form-control`} placeholder="Email Address" title="Please enter a valid email address" autoComplete="off" name="emailAddress" pattern="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$" aria-describedby="emailHelp" required />
                      </div>
                    </div>

                    <div className="col-12  col-lg-4 col-xl-3">
                      <div className="mb-4">
                        <input type="tel" className={`${styles.acheiverrank} form-control`} name="phoneNo" placeholder="Phone No" pattern="[0-9]{10}" maxlength="10" required />
                      </div>
                    </div>

                    {/* </div>

          <div className="row"> */}

                    <div className="col-12  col-lg-4 col-xl-3">
                      <div className="mb-4">
                        {/* <p className="text-start mb-0"><label htmlFor="exampleInputdep" className={`${styles.acheiverrank} form-label`}>Branch<span className={`${styles.formstar}`}>*</span></label></p> */}
                        <select className={`${styles.acheiverrank} form-select form-control`} id="autoSizingSelect" name="branch" autoComplete="off" required>
                          <option value="" disabled selected hidden>--Select--</option>
                          <option value="Chennai-Annanagar">Chennai-Annanagar</option>
                          <option value="Chennai-Adyar">Chennai-Adyar</option>
                          <option value="Delhi">Delhi</option>
                          <option value="Bengaluru">Bengaluru</option>
                          <option value="Thiruvananthapuram">Thiruvananthapuram</option>
                          <option value="Trichy">Trichy</option>
                          <option value="Coimbatore">Coimbatore</option>
                          <option value="Salem">Salem</option>
                          <option value="Madurai">Madurai</option>
                          <option value="Hyderabad">Hyderabad</option>
                          <option value="Online">Online</option>
                        </select>
                      </div>
                    </div>

                    <div className="col-12  col-lg-4 col-xl-3">
                      <div className="mb-4">
                        {/* <span className="text-start mb-0"><label htmlFor="exampleInputPhno" className={`${styles.acheiverrank} form-label`}>DAF<span className={`${styles.formstar}`}>*</span></label></span> */}
                        <div className="input-group d-block">
                          <div className="form-group">
                            <div className="input-group">
                              <input type="text" id="selectpdf" name="filename" className="form-control" placeholder="Pdf" readOnly required />
                              <span className="input-group-btn" style={{ border: "1px solid #D9DFE6", backgroundColor: "#fff", borderTopRightRadius: "0.375rem", borderBottomRightRadius: "0.375rem" }}>
                                <div className={`${styles.customFileUploader} btn btn-default`}>
                                  <input type="file" className={`${styles.selected}`} name="pdffile" id="pdfid" onChange={e => pdfUpload(e)} accept="application/pdf" required />
                                  Select  File
                                </div>
                              </span>
                            </div>
                          </div>
                        </div>
                        <span className={`${styles.checkboxcontent} float-end`}>PDF format and less than 2MB</span>
                        <div className="">
                          {pdferror && <div className="text-danger pt-1 captachafont">Please Select The PDF Size Less Than 2MB</div>}
                        </div>
                      </div>
                    </div>

                    <div className="col-12  col-lg-4 col-xl-3">
                      <div className="mb-4">
                        {/* <span className="text-start mb-0"><label htmlFor="exampleInputPhno" className={`${styles.acheiverrank} form-label`}>Photo<span className={`${styles.formstar}`}>*</span></label></span> */}
                        <div className="input-group d-block">
                          <div className="form-group">
                            <div className="input-group">
                              <input type="text" id="fileindex" name="filename" className="form-control" placeholder="Photo" readOnly required />
                              <span className="input-group-btn" style={{ border: "1px solid #D9DFE6", backgroundColor: "#fff", borderTopRightRadius: "0.375rem", borderBottomRightRadius: "0.375rem" }}>
                                <div className={`${styles.customFileUploader} btn btn-default`}>
                                  <input type="file" className={`${styles.selected}`} name="imagefile" id="imagefile" onChange={e => imageUpload(e)} accept="image/x-png,image/jpeg" required />
                                  Select File
                                </div>
                              </span>
                            </div>
                          </div>
                          <span className={`${styles.checkboxcontent} float-end`}>Jpg/Png format and less than 1MB</span>
                        </div>
                        <div className="">
                          {imgerror && <div className="text-danger pt-1 captachafont">Please Select The Image Size Less Than 1MB</div>}
                        </div>
                      </div>
                    </div>

                  </div>
                  <div className="col-12">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" value="" id={styles.invalidCheck2} />
                      <label className={`${styles.checkboxcontent} form-check-label`} htmlFor="invalidCheck2">
                        I would like to receive updates from Shankar IAS Academy
                      </label>
                    </div>
                  </div>
                  <div className="d-flex flex-wrap mb-3">
                    <div className="me-3 mt-2">
                      <ReCAPTCHA className={`${styles.captcha}`}
                        sitekey="6LcnfZ0lAAAAAJgHlHwqnKD926Gcgu6jlrHRgMQI"
                        onChange={onChange}
                      />
                      <div className="">
                        {captchaerror && <div className="text-danger text-center captachafont">Please verify the captcha!</div>}
                      </div>
                    </div>
                    <div className="my-auto">
                      <p className="mt-3"><button className={`${styles.normalbutton}`} type="submit">Send</button></p>
                    </div>
                  </div>


                </form>

              </div>

            </div>

          </div>

        </div>
      </div>

    </>
  )
}
export default Interview_2022_Free_Coaching_Form;