import styles from "../../pages/tnpsc-admissions/tnpsc-admissions.module.css";
import ReCAPTCHA from "react-google-recaptcha";
import { createUser } from "../Service/Userservice";
import Otpverification from "../Modal/Otpverification";
import { useState } from "react";
import Link from "next/link";

const Upsc_Prelims_form = () => {
  const [verified, setverified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [modalOtp, setModalOtp] = useState(false);
  const [modalOtpstatus, setmodalOtpstatus] = useState(null);
  const [valuephno, setvaluephno] = useState(undefined);
  const [captchaerror, setcaptchaerror] = useState(undefined);

  function onChange(value) {
    if (value == null) {
      setverified(false);
    }
    else {
      setverified(true);
    }
  }

  async function handleOnSubmit(e) {
    e.preventDefault();
    if (verified) {
      const formData = {};
      formData['formType'] = "Moksha Orientation Registration Form";
      formData['title'] = "Moksha Orientation Registration Form";
      Array.from(e.currentTarget.elements).forEach(field => {
        if (!field.name) return;
        formData[field.name] = field.value;
      });
      formData['countryCode'] = "+91";
      formData['phoneNo'] = formData['phoneNo'].substring(formData['phoneNo'].indexOf(' ') + 1).trim().replace(/[^0-9]/g, "");
      setIsLoading(true);
      createUser(formData)
        .then(response => {
          setModalOtp(true);
          setmodalOtpstatus(response.message);
          window.grecaptcha.reset(setverified);
          setverified(false);
          setvaluephno(undefined);
          document.getElementById("upscmainsform").reset();
          setIsLoading(false);
        })
        .catch(() => {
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
      <Otpverification show={modalOtp} title={modalOtpstatus} frompage="Moksha Orientation Registration Form" onHide={() => setModalOtp(false)} />
      <div className="pt-3" style={{ background: "#FFF2F2 0% 0% no-repeat padding-box", opacity: "1" }}>

        <div className="container pt-3">
          <div className="row">
            <div className="">
              <h1 className={`${styles.contactheader1} mb-1 mb-md-0`}>Moksha Orientation Registration Form</h1>
              <p className={`${styles.acheiverrank1} mb-0`}>Registration for Moksha Orientation 11th June by (Ramakrishnasamy R Chennai) and (Sakthyakrishnan KP Delhi (Offline/Online))</p>
            </div>
          </div>

          <div className="row">

            <div className="">

              <form onSubmit={handleOnSubmit} id="upscmainsform" autoComplete="off">

                <div className="row pt-4">

                  <div className="col-12 col-lg-4 col-xl-3">
                    <div className="mb-4">
                      <input type="text" className={`${styles.acheiverrank} form-control`} autoComplete="off" placeholder="Name" name="name" minLength="1" required />
                    </div>
                  </div>

                  <div className="col-12 col-lg-4 col-xl-3">
                    <div className="mb-4">
                      <input type="email" className={`${styles.acheiverrank} form-control`} placeholder="Email Address" title="Please enter a valid email address" autoComplete="off" name="emailAddress" pattern="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$" aria-describedby="emailHelp" required />
                    </div>
                  </div>

                  <div className="col-12 col-lg-4 col-xl-3">
                    <div className="mb-4">
                      <input type="tel" className={`${styles.acheiverrank} form-control`} name="phoneNo" placeholder="Phone No" pattern="[0-9]{10}" maxlength="10" required />
                    </div>
                  </div>
                  <div className="col-12 col-lg-4 col-xl-3">
                    <div className="mb-4">
                      <select className={`${styles.acheiverrank} form-select form-control`} id="autoSizingSelect" name="branch" autoComplete="off" required>
                        <option value="" disabled selected hidden>Select Center</option>
                        <option value="Chennai">Chennai</option>
                        <option value="Delhi (Offline/Online)">Delhi (Offline/Online)</option>
                      </select>
                    </div>
                  </div>

                  <div className="col-12 col-lg-4 col-xl-3">
                    <div className="mb-4">
                      <input type="number" className={`${styles.acheiverrank} form-control`} placeholder="UPSC Roll no" title="Please enter a valid Roll no" autoComplete="off" minLength="15" name="rollNo" required></input>
                    </div>
                  </div>

                </div>

                <div className="col-12 col-lg-6">
                  <span className="form-check">
                    <span className="text-center">
                      <input className="form-check-input" type="checkbox" value="" id={styles.invalidCheck2} />
                      <label style={{ display: 'contents' }} className={`${styles.checkboxcontent} form-check-label`} htmlFor="invalidCheck2">
                        I would like to receive updates from Shankar IAS Academy
                      </label>
                    </span>
                  </span>
                </div>
                <div className="d-flex flex-wrap my-3">
                  <div className="me-3 mt-2">
                    <ReCAPTCHA className={`${styles.captcha}`}
                      sitekey="6LcnfZ0lAAAAAJgHlHwqnKD926Gcgu6jlrHRgMQI"
                      onChange={onChange}
                    />
                    <div className="">
                      {captchaerror && <div className="text-danger captachafont">Please verify the captcha!</div>}
                    </div>
                  </div>


                  <div className="mt-md-4">
                    <p className="mt-3"><button className={`${styles.normalbutton}`} type="submit">Send</button></p>
                  </div>
                </div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </>
  )
}
export default Upsc_Prelims_form;