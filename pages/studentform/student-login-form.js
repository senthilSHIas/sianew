import styles from "./student.module.css";
import ReCAPTCHA from "react-google-recaptcha";
import { createUser } from "../../components/Service/Userservice";
import { useState } from "react";
import dynamic from 'next/dynamic';

const Classroom_form = (props) => {

  const [verified, setverified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [modalOtp, setModalOtp] = useState(false);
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
    const formData = {};
    formData['formType'] = "upscClassroomAndOnline";
    formData['title'] = "UPSC Classroom & Online";
    formData['branch'] = props.branchname;
    console.log(formData);
    Array.from(e.currentTarget.elements).forEach(field => {
      if (!field.name) return;
      formData[field.name] = field.value;
    });
    console.log(formData);

    
     }
  return (
    <>

      {isLoading &&
        <div class="APIPreLoader" id="APIPreLoader">
          <div class="loader">Loading...</div>
        </div>
      }
      
      <div className="">
        <div className="row mx-auto pt-3" style={{ background: "#FFF2F2 0% 0% no-repeat padding-box", opacity: "1" }}>

          <div className="container pt-4">
            <div className="row">
              
              
            </div>

            <div className="row">

              <div className="col-md-8 col-12 mx-auto">

                <form onSubmit={handleOnSubmit} id="upscclassroomform" autoComplete="off">

                  <div className="row pt-4">

                    <div className="col-12 col-lg-3">
                      <div className="mb-4">
                            <input type="text" className={`${styles.acheiverrank} form-control`} placeholder="Name" autoComplete="off" name="name" minLength="1" required />
                            
                      </div>
                    </div>

                    <div className="col-12 col-lg-3">
                      <div className="mb-4">
                            <input type="email" className={`${styles.acheiverrank} form-control`} placeholder="Email Address" title="Please enter a valid email address" autoComplete="off" name="emailAddress" pattern="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$" aria-describedby="emailHelp" required />
                      </div>
                    </div>

                    <div className="col-12 col-lg-3">
                      <div className="mb-4">
                        <input type="tel" className={`${styles.acheiverrank} form-control`} name="phoneNo" placeholder="Phone No" pattern="[0-9]{10}" maxlength="10" required />
                      </div>
                    </div>

                    <div className="col-12 col-lg-3">
                       <div className="mb-4">
                          <p><button className={`${styles.normalbutton}`} type="submit">Send</button></p>
                      </div>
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


export async function studentdata(formdata) {
  try {
    const response = await fetch('https://admin.shankariasacademy.com/sia-admin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Add any other headers as needed
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const responseData = await response.json();
    console.log('Response from server:', responseData);
    return responseData; // You can return the response data if needed
  } catch (error) {
    console.error('Error sending data:', error.message);
    throw error; // Handle or rethrow the error as needed
  }
}

export default Classroom_form;