import Image from "next/image"
import styles from "./tnpsc-group-II-mains-test-series.module.css";
import tnpscwebbanner from "../../assets/images/Tnpsc/TNPSC-GRII-IIA-Test-Series-Webbanner.jpg";
import tnpscMobbanner from "../../assets/images/Tnpsc/TNPSC-GRII-IIA-Test-Series-Mobile-banner.jpg"
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import dynamic from "next/dynamic";
const  Interest = dynamic(()=>import("../../components/might-be-interest"));
import Head from "next/head";
import Link from "next/link";
const Tnpsc_Group2_2A_Mains_2022_New_Test_Series_Paper2 = () => {

    const feestructure3 =[

     {center: "AnnaNagar",
        mode: ( <div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch 9 <br/>(GT - Online / Offline)</div>
                </div>
                <div className="col-12">
                  <div className="">Batch 10 <br/>(GE - Online / Offline)</div>
                </div>
              </div>
           ),

      start: ( <div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">17-07-2025</div>
                </div>
                <div className="col-12">
                  <div className="">18-07-2025</div>
                </div>
              </div>
           ),
        fee:( <> <div>₹5,000 (For New students)</div>  <div>₹4,500 (For Old  Students)</div><div>₹5,000 (For All Online  students)</div> </>),
      cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/AnnaNagar/Tnpsc-GRPII-IIA-Prelims-B9-GT-2025.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/AnnaNagar/Tnpsc-GRPII-IIA-Prelims-B10-GE-2025.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )
      },


      {center:"Thiruvarur",
        mode: (<div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch V  (GT-Offline)</div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch VI (GE-Offline)</div>
                </div>
              </div>
              ),
        start:"21-07-2025", 
          fee: ( <> <div>₹4,500 (For Old  Students)</div>  <div>₹5,000 (For New students)</div> </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Thiruvarur/Tnpsc-GRPII-IIA-Prelims-B5-GT-2025-Thiruvarur.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Thiruvarur/Tnpsc-GRPII-IIA-Prelims-B5-GE-2025-Thiruvarur.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},

     {center:"Madurai",
      mode: ( <div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch II  (GT-Offline)</div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch II (GE-Offline)</div>
                </div>
              </div>
           ),
      start:"22-07-2025", 
          fee: ( <> <div>₹5,000 (For New students)</div>  <div>₹4,500 (For Old  Students)</div> </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Madurai/Tnpsc-GRPII-IIA-Prelims-B2-GT-Madurai-2025.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Madurai/Tnpsc-GRPII-IIA-Prelims-B2-GE-Madurai-2025.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},


      {center:"Trichy",
        mode: (<div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch II  (GT-Offline)</div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch II (GE-Offline)</div>
                </div>
              </div>
              ),
        start:"22-07-2025", 
          fee: ( <> <div>₹4,500 (For Old  Students)</div>  <div>₹5,000 (For New students)</div> </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Trichy/Tnpsc-GRPII-IIA-Prelims-GT-B3-Trichy-2025.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Trichy/Tnpsc-GRPII-IIA-Prelims-GE-B3-Trichy-2025.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},

      {center:"Namakkal",
        mode: ( <div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch II  (GT-Offline)</div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch II (GE-Offline)</div>
                </div>
              </div>
           ),
        start:"24-07-2025", 
          fee: ( <> <div>₹5,000 (For New students)</div>  <div>₹4,500 (For Old  Students)</div>  </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Namakkal/Tnpsc-GRPII-IIA-Prelims-B2-GT-Namakkal.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Namakkal/Tnpsc-GRPII-IIA-Prelims-B2-GT-Namakkal.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},
      
      
      {center:"Adyar",
         mode:( <div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch II  (GT-Offline)</div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch II (GE-Offline)</div>
                </div>
              </div>
           ),
        start:"24-07-2025", 
          fee: ( <> <div>₹5,000 (For New students)</div>  <div>₹4,500 (For Old  Students)</div> </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Adyar/Tnpsc-GRPII-IIA-Prelims-B2-GT-Adyar-2025.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href=" https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Adyar/Tnpsc-GRPII-IIA-Prelims-B2-GE-Adyar-2025.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},

 
      {center:"Salem",
         mode: (<div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch II  (GT-Offline)</div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch II (GE-Offline)</div>
                </div>
              </div>
              ),
        start:"24-07-2025", 
          fee: ( <> <div>₹4,500 (For Old  Students)</div>   <div>₹5,000 (For New students)</div> </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Salem/Tnpsc-GRPII-IIA-Prelims-B2-GT-2025.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Salem/Tnpsc-GRPII-IIA-Prelims-B2-GE-2025.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},


        {center:"Coimbatore",
         mode: (<div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch V (GT-Offline)</div>
                </div>
                 <div className="col-12 mb-md-3">
                  <div className="">Batch VI (GE-Offline)</div>
                </div>
              </div>
              ),
        start:"24-07-2025", 
          fee: ( <> <div>₹4,500 (For Old  Students)</div>   <div>₹5,000 (For New students)</div> </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Coimbatore/Tnpsc-GRPII-IIA-Prelims-B5-GT-2025.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
             <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Coimbatore/Tnpsc-GRPII-IIA-Prelims-B5-GE-2025.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div> 
          </div>
        )},



      {center:"Adyar",
        mode: ( <div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch I  (GT-Offline)</div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch I (GE-Offline)</div>
                </div>
              </div>
           ),
        start:"20-05-2025", 
          fee: ( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old Students)</div>  </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Adyar/Tnpsc-GRPII-IIA-Prelims-B1-GT-2025-ADYAR.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Adyar/Tnpsc-GRPII-IIA-Prelims-B1-GE-2025-ADYAR.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},


      {center:"Salem",
        mode: ( <div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch I  (GT-Offline)</div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch I (GE-Offline)</div>
                </div>
              </div>
           ),
        start:"25-04-2025", 
          fee: ( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old Students)</div>  </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Salem/Tnpsc-GRPII-IIA-Prelims-B1-GS+GT-2025.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Salem/Tnpsc-GRPII-IIA-Prelims-B1-GS+GE-2025.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},
      

      {center:"Madurai",
        mode: ( <div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch I  (GT-Offline)</div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch II (GE-Offline)</div>
                </div>
              </div>
           ),
        start:"25-04-2025", 
          fee: ( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old Students)</div>  </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Madurai/Tnpsc-GRPII-IIA-Prelims-B1-GS+GT-Madurai-2025.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Madurai/Tnpsc-GRPII-IIA-Prelims-B1-GS+GE-Madurai-2025.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},
      

      {center:"Namakkal",
        mode: ( <div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch I  (GT-Offline) <br/>(Weekend)</div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch I (GE-Offline)<br/>(Weekend)</div>
                </div>
              </div>
           ),
        start:"26-04-2025", 
          fee: ( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old Students)</div>  </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Namakkal/Tnpsc-GRPII-IIA-Prelims-B1-GS+GT-Namakkal-2025.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Namakkal/Tnpsc-GRPII-IIA-Prelims-B1-GS+GE-Namakkal-2025.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},


      {center:"Trichy",
        mode: ( <div className="row">
                <div className="col-12 mb-2"> 
                  <div className="">Batch I  (GT-Offline) </div>
                </div>
                <div className="col-12 mb-md-3">
                  <div className="">Batch I (GE-Offline)</div>
                </div>
              </div>
           ),
        start:"28-06-2025", 
          fee: ( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old Students)</div>  </>), 
        cont3:(<div className="row">
            <div className="col-12  mb-2">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Trichy/GRP-II-&-II-A-Prelims-2025-GT-Batch2-Trichy.pdf"
                target="_blank"
                className={`${styles.paybill}`}
              >
                Click here (GT)
              </Link>
            </div>
            <div className="col-12">
              <Link
                href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Trichy/GRP-II-&-II-A-Prelims-2025-GE-Batch2-Trichy.pdf"
                target="_blank"
                className={`${styles.paybill} `}
              >
                Click here (GE)
              </Link>
            </div>
          </div>
        )},
       

     {center: "AnnaNagar",
       mode: (
            <div className="row">
              <div className="col-12 mb-2">
                <div>Batch 5 (GT - Hybrid)</div>
              </div>
              <div className="col-12 mb-2">
                <div>Batch 6 (GE - Hybrid)</div>
              </div>
              <div className="col-12 mb-2">
                <div>Batch 7 (GT - Hybrid)</div>
              </div>
              <div className="col-12 mb-md-3">
                <div>Batch 8 (GE - Hybrid)</div>
              </div>
            </div>
            ),
      start: (
            <div className="row">
              <div className="col-12 mb-2">
                <div>23-06-2025</div>
              </div>
              <div className="col-12 mb-2">
                <div>24-06-2025</div>
              </div>
              <div className="col-12 mb-2">
                <div>21-06-2025</div>
              </div>
              <div className="col-12 mb-md-3">
                <div>21-06-2025</div>
              </div>
            </div>
          ),
      fee:( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old  Students)</div> <div>₹6,500 (For All Students)</div> </>),
      cont3: (
    <div className="row">
      <div className="col-12 mb-2">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/AnnaNagar/Tnpsc-GRPII-IIA-Prelims-B5-GT-2025.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch 5 - GT)
        </Link>
      </div>
      <div className="col-12 mb-2">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/AnnaNagar/Tnpsc-GRPII-IIA-Prelims-B6-GE-2025.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch 6 - GE)
        </Link>
      </div>
      <div className="col-12 mb-2">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/AnnaNagar/Tnpsc-GRPII-IIA-Prelims-B7-GT-2025.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch 7 - GT)
        </Link>
      </div>
      <div className="col-12">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/AnnaNagar/Tnpsc-GRPII-IIA-Prelims-B8-GE-2025.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch 8 - GE)
        </Link>
      </div>
    </div>
  )
      },
     
        // {center:"AnnaNagar",mode:"Batch I (GE-Offline)",start:"14-04-2025", 
        //     fee: ( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old  Students)</div> </>), 
        //   cont3:<Link href="/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/AnnaNagar/Tnpsc-GRPII-IIA-Prelims-B1-GS+GE-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},

        // {center:"AnnaNagar",mode:"Batch II (GT-Offline)",start:"14-04-2025", 
        //     fee: ( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old  Students)</div> </>), 
        //   cont3:<Link href="/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/AnnaNagar/Tnpsc-GRPII-IIA-Prelims-B1-GS+GT-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},

        // {center:"AnnaNagar",mode:"Batch III ( GE- Online /  Offline)",start:"15-05-2025", 
        //     fee: ( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old  Students)</div> <div>₹6,500 (For All  Students)</div></>), 
        //   cont3:<Link href="/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/AnnaNagar/Tnpsc-GRPII-IIA-Prelims-B3-GE-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},

        // {center:"AnnaNagar",mode:"Batch IV ( GT- Online /  Offline)",start:"16-05-2025", 
        //     fee: ( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old  Students)</div> <div>₹6,500 (For All  Students)</div></>), 
        //   cont3:<Link href="/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/AnnaNagar/Tnpsc-GRPII-IIA-Prelims-B4-GT-2025.pdf" target="_blank" className={`${styles.paybill}`}>Click here</Link>},


      {center: "Coimbatore",
       mode: (
            <div className="row">
              <div className="col-12 mb-2">
                <div>Batch II (GT-Offline)</div>
              </div>
              <div className="col-12 mb-2">
                <div>Batch II (GE-Offline)</div>
              </div>
              <div className="col-12 mb-2">
                <div>Batch III (GT-Offline)</div>
              </div>
              <div className="col-12 mb-md-3">
                <div>Batch III (GE-Offline)</div>
              </div>
            </div>
            ),
      start: (
            <div className="row">
              <div className="col-12 mb-2">
                <div>26-06-2025</div>
              </div>
              <div className="col-12 mb-2">
                <div>26-06-2025</div>
              </div>
              <div className="col-12 mb-2">
                <div>05-07-2025</div>
              </div>
              <div className="col-12 mb-md-3">
                <div>05-07-2025</div>
              </div>
            </div>
          ),
      fee:( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old  Students)</div>  </>),
      cont3: (
    <div className="row">
      <div className="col-12 mb-2">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Coimbatore/Tnpsc-GRPII-IIA-Prelims-B2-GT-Coimbatore-2025.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch II - GT)
        </Link>
      </div>
      <div className="col-12 mb-2">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Coimbatore/Tnpsc-GRPII-IIA-Prelims-B2-GE-Coimbatore-2025.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch II - GE)
        </Link>
      </div>
      <div className="col-12 mb-2">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Coimbatore/Tnpsc-GRPII-IIA-Prelims-B3-GT-Coimbatore-2025.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch III - GT)
        </Link>
      </div>
      <div className="col-12">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Coimbatore/Tnpsc-GRPII-IIA-Prelims-B3-GE-Coimbatore-2025.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch III - GE)
        </Link>
      </div>
    </div>
  )
       },


      {center: "Thiruvarur",
       mode: (
            <div className="row">
              <div className="col-12 mb-2">
                <div>Batch I (GT-Offline)</div>
              </div>
              <div className="col-12 mb-2">
                <div>Batch II (GE-Offline)</div>
              </div>
              <div className="col-12 mb-2">
                <div>Batch III (GT-Offline)</div>
              </div>
              <div className="col-12 mb-md-3">
                <div>Batch IV (GE-Offline)</div>
              </div>
            </div>
            ),
      start: (
            <div className="row">
              <div className="col-12 mb-2">
                <div>18-04-2025</div>
              </div>
              <div className="col-12 mb-2">
                <div>18-04-2025</div>
              </div>
              <div className="col-12 mb-2">
                <div>23-06-2025</div>
              </div>
              <div className="col-12 mb-md-3">
                <div>23-06-2025</div>
              </div>
            </div>
          ),
      fee:( <> <div>₹6,500 (For New students)</div>  <div>₹6,000 (For Old  Students)</div>  </>),
      cont3: (
    <div className="row">
      <div className="col-12 mb-2">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Thiruvarur/GRP-II-&-II-A-Prelims-2025-Schedule-(GT+GS)-B1-Thiruvarur.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch I - GT)
        </Link>
      </div>
      <div className="col-12 mb-2">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Thiruvarur/GRP-II-&-II-A-Prelims-2025-Schedule-(GE+GS)-B1-Thiruvarur.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch II - GE)
        </Link>
      </div>
      <div className="col-12 mb-2">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Thiruvarur/GRP-II-&-II-A-Prelims-2025-Schedule-(GT+GS)-B3-Thiruvarur.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch III - GT)
        </Link>
      </div>
      <div className="col-12">
        <Link
          href="https://www.shankariasacademy.com/pdf/Tnpsc-GRP-II-IIA-Prelims-TestSeries-2025/Thiruvarur/GRP-II-&-II-A-Prelims-2025-Schedule-(GE+GS)-B4-Thiruvarur.pdf"
          target="_blank"
          className={`${styles.paybill}`}
        >
          Click here (Batch IV - GE)
        </Link>
      </div>
    </div>
  )
        },


      


        ]
   
    return (
        <>
        
        <Head>
            <meta charset="UTF-8" />
            
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="robots" content="noodp,noydir" />
            <meta name="robots" content="index,follow" />
            <meta name="robots" content="index,follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
            <meta property="article:publisher" content="https://www.facebook.com/shankariasacademy" />
            <meta property="article:modified_time" content="2024-01-25T05:43:44+00:00" />
            <title>TNPSC Group II/IIA Prelims Test Series 2025</title>
            <meta name="title" content="TNPSC Group II/IIA Prelims Test Series 2025" />
            <meta name="description" content="TNPSC Group II/IIA Prelims Test Series 2025 is here! Practice with real-exam level questions, track your performance, and improve steadily. Join Now! " />
            <link rel="canonical" href="https://www.shankariasacademy.com/tnpsc-group-II-IIA-prelims-test-series/" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content="TNPSC Group II/IIA Prelims Test Series 2025" />
            <meta property="og:description" content="TNPSC Group II/IIA Prelims Test Series 2025 is here! Practice with real-exam level questions, track your performance, and improve steadily. Join Now! " />
            <meta property="og:url" content="https://www.shankariasacademy.com/tnpsc-group-II-IIA-prelims-test-series/" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
        </Head>

        <Navbar title="tnpsc" />

        <div className="container">

            <div className="row">
            <div className="col pt-3 pt-md-4 pb-2 pb-md-4"> 
                <h1 className={`${styles.pagemaintitle}`}>TNPSC Group II/IIA Prelims Test Series 2025</h1>
            </div>
            </div>

           <div className="row d-none d-md-block">
            <div className="col mb-3">
              <Image
                src={tnpscwebbanner}
                alt="Group II/II-A banner"
                title="TNPSC Group II/II-A Test Series 2024"
                className="img-fluid w-100"
              />
            </div>
          </div>

          <div className="row d-block d-md-none">
          <div className="col mb-3">
              <Image
                src={tnpscMobbanner}
                alt="Group II/II-A banner"
                title="TNPSC Group II/II-A Test Series 2024"
                className="img-fluid w-100"
              />
            </div>
          </div>

        </div>


        <section  id="courseandfees">
        <div className="container pt-xl-4" >
            <div className="row">
                <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#073c80" }}>Center</div>
                <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#073c80" }}>Mode</div>
                <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#073c80" }}>Starts on</div>
                <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#073c80" }}>Fee</div>
                <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#073c80" }}>Schedule</div>
                <div className={`${styles.tableheading} col-12 col-md-2 d-none d-md-block d-lg-block`} style={{ backgroundColor: "#073c80" }}>Payment</div>
                <hr/>
            </div>
            
            {feestructure3.map((item,index)=>(
                <div className={`${styles.facultyborder3} row`}>
                <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2`}>Center</div>
                    <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-0 text-center pt-2 pt-md-0`}>{item.center}</div>
                <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2`}>Mode</div>
                    <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-0 text-center pt-2 pt-md-0`}>{item.mode}</div>
                <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2`}>Starts on</div>
                    <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-0 text-center pt-2 pt-md-0`}>{item.start}</div>
                <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2`}>Fee</div>
                    <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-0 text-center pt-2 pt-md-0 pb-md-2`}>{item.fee}</div>
                <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2`}>Schedule</div>
                    <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-0 text-center pt-2 pt-md-0`}>{item.cont3}</div>
                <div className={`${styles.tabvalue} col-4 d-md-none d-xs-block pt-2 `}>Payment</div>
                <div className={`${styles.classacheiverrank} col-8 col-md-2 mb-2 text-center pt-2 pt-md-0`}>
                    <a href="https://admissionsv1.shankariasacademy.com/" target="_blank"> <button className={`${styles.normalbutton1} btn btn-danger`}> Pay Now</button></a>
                </div>

                <hr/>

                </div>
            ))} 
            
        </div>
	      </section>	

    <Interest />
    <Footer />

        </>
    )
}

export default Tnpsc_Group2_2A_Mains_2022_New_Test_Series_Paper2
