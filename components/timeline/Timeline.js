import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Roundcheck from "../../assets/images/payment/round.svg"


const Timeline = (props) => {
const [active, setActive] = useState(props.timelines); 
    return(
<>
            <div className="container pt-5 text-center">
                {active==1 &&
                    <div className="containerProgress mx-auto">
                        <div className="progress" id="progress"></div>
                        <div >
                            <div  className="circle active">1</div>
                            <div className="">Basic info</div>
                        </div>
                        <div >
                            <div  className="circle  mx-auto">2</div>
                            <div >Personal Info</div>
                        </div>
                        <div >
                            <div  className="circle  mx-auto">3</div>
                            <div >Batch Details</div>
                        </div>
                        <div >
                            <div  className="circle ms-auto">4</div>
                            <div >Billing Details</div>
                        </div>
                    </div>
               }

                {active==2 &&
                    <div className="containerProgress mx-auto">
                    <div className="progress" id="progress"></div>
                    <div >
                        <div  className="circle active"><Image src={Roundcheck} className="img-fluid" alt="roundcheck"/></div>
                        <div >Basic info</div>
                    </div>
                    <div >
                        <div  className="circle active mx-auto">2</div>
                        <div >Personal Info</div>
                    </div>
                    <div >
                        <div  className="circle  mx-auto">3</div>
                        <div >Batch Details</div>
                    </div>
                    <div >
                        <div  className="circle  ms-auto">4</div>
                        <div >Billing Details</div>
                    </div>
                </div>
               }

                {active==3 &&
                    <div className="containerProgress mx-auto">
                    <div className="progress" id="progress"></div>
                    <div >
                        <div  className="circle active"><Image src={Roundcheck} className="img-fluid" alt="roundcheck"/></div>
                        <div >Basic info</div>
                    </div>
                    <div >
                        <div  className="circle active mx-auto"><Image src={Roundcheck} className="img-fluid" alt="roundcheck"/></div>
                        <div >Personal Info</div>
                    </div>
                    <div >
                        <div  className="circle active mx-auto">3</div>
                        <div >Batch Details</div>
                    </div>
                    <div >
                        <div  className="circle  ms-auto">4</div>
                        <div >Billing Details</div>
                    </div>
                </div>
               }

                {active==4 &&
                    <div className="containerProgress mx-auto">
                    <div className="progress" id="progress"></div>
                    <div >
                        <div  className="circle active"><Image src={Roundcheck} className="img-fluid" alt="roundcheck"/></div>
                        <div >Basic info</div>
                    </div>
                    <div >
                        <div  className="circle active mx-auto"><Image src={Roundcheck} className="img-fluid" alt="roundcheck"/></div>
                        <div >Personal Info</div>
                    </div>
                    <div >
                        <div  className="circle active mx-auto"><Image src={Roundcheck} className="img-fluid" alt="roundcheck"/></div>
                        <div >Batch Details</div>
                    </div>
                    <div >
                        <div  className="circle  active ms-auto">4</div>
                        <div >Billing Details</div>
                    </div>
                </div>
               }
            </div>

</>
)
}
export default Timeline;