import Image from "next/image";
import styles from "./successful-candidates.module.css";
import { useEffect, useState } from "react";
import Head from "next/head";
import React from 'react';

//IFS 2024

const ifsim1 = "../../assets/images/Result/IFS2024/AIR-1-KANIKA-ANABH.png";
const ifsim2 = "../../assets/images/Result/IFS2024/AIR-2-KHANDELWAL-ANAND-ANILKUMAR.png";
const ifsim3 = "../../assets/images/Result/IFS2024/AIR-3-ANUBHAV-SINGH.png";
const ifsim4 = "../../assets/images/Result/IFS2024/AIR-6-SANSKAR-VIJAY.png";
const ifsim5 = "../../assets/images/Result/IFS2024/AIR-7-MAYANK-PUROHIT.png";
const ifsim6 = "../../assets/images/Result/IFS2024/AIR-8-SANISHKUMAR-SINGH.png";
const ifsim7 = "../../assets/images/Result/IFS2024/17.png";
const ifsim8 = "../../assets/images/Result/IFS2024/AIR-13-YEDUGURI-AISWARYA-REDDY.png";
const ifsim9 = "../../assets/images/Result/IFS2024/AIR-14-ROHITH-JAYARAJ.png";
const ifsim10 = "../../assets/images/Result/IFS2024/AIR-17-NAMRATHA-N.png";
const ifsim11 = "../../assets/images/Result/IFS2024/AIR-18-DIVYANSHU-PALNAGAR.png";
const ifsim12 = "../../assets/images/Result/IFS2024/AIR-19-PRANAY-PRATAP.png";
const ifsim13 = "../../assets/images/Result/IFS2024/AIR-20-RAHUL-GUPTA.png";
const ifsim14 = "../../assets/images/Result/IFS2024/AIR-21-AKANKSHA-PUWAR.png";
const ifsim15 = "../../assets/images/Result/IFS2024/AIR-22-ANUSHA-ROOHI-SIDDIQUE.png";
const ifsim16 = "../../assets/images/Result/IFS2024/AIR-24-NILABHARATHI-MV.png";
const ifsim17 = "../../assets/images/Result/IFS2024/AIR-29-SHASHI-SHEKHAR.png";
const ifsim18 = "../../assets/images/Result/IFS2024/AIR-30-DEEKSHITH-CE.png";
const ifsim19 = "../../assets/images/Result/IFS2024/AIR-31-VINAY-BUDANUR.png";
const ifsim20 = "../../assets/images/Result/IFS2024/17.png";
const ifsim21 = "../../assets/images/Result/IFS2024/AIR-33-SHRADDHESH-CHANDRA.png";
const ifsim22 = "../../assets/images/Result/IFS2024/AIR-36-JAVED-AHMAD-KHAN.png";
const ifsim23 = "../../assets/images/Result/IFS2024/AIR-37-SUMANT-S-JANADRI.png";
const ifsim24 = "../../assets/images/Result/IFS2024/AIR-40-CHERUKU-AVINASH-REDDY.png";
const ifsim25 = "../../assets/images/Result/IFS2024/AIR-41-ANANDKUMAR.png";
const ifsim26 = "../../assets/images/Result/IFS2024/AIR-42-SHRUTI-CHAUDHARY.png";
const ifsim27 = "../../assets/images/Result/IFS2024/AIR-43-ARAVINDKUMAR.png";
const ifsim28 = "../../assets/images/Result/IFS2024/AIR-44-KISHLAYJHA.png";
const ifsim29 = "../../assets/images/Result/IFS2024/AIR-45-PRABHUTOSHAN-MISHRA.png";
const ifsim30 = "../../assets/images/Result/IFS2024/AIR-46-RAHUL-SHEKHAR.png";
const ifsim31 = "../../assets/images/Result/IFS2024/AIR-48-ABHIGYAN-KHAUND.png";
const ifsim32 = "../../assets/images/Result/IFS2024/AIR-49-CHINTAKAYALA-LAVAKUMAR.png";
const ifsim33 = "../../assets/images/Result/IFS2024/AIR-50-PRANSHU-CHANDANI.png";
const ifsim34 = "../../assets/images/Result/IFS2024/AIR-51-SAPNA-CHANDEL.png";
const ifsim35 = "../../assets/images/Result/IFS2024/AIR-52-SAURABH-SHEKHAR.png";
const ifsim36 = "../../assets/images/Result/IFS2024/AIR-53-ATLATHARUN-TEJA.png";
const ifsim37 = "../../assets/images/Result/IFS2024/AIR-56-ANKIT-ABHISHEK.png";
const ifsim38 = "../../assets/images/Result/IFS2024/AIR-58-ADITYA-JHA.png";
const ifsim39 = "../../assets/images/Result/IFS2024/AIR-60-MADHU-SURYA.png";
const ifsim40 = "../../assets/images/Result/IFS2024/AIR-61-PRASHANT-KUMAR-SING.png";
const ifsim41 = "../../assets/images/Result/IFS2024/AIR-62-SUGANYA.png";
const ifsim42 = "../../assets/images/Result/IFS2024/AIR-63-AHER-PRASAD.png";
const ifsim43 = "../../assets/images/Result/IFS2024/AIR-64-AKSHAT-JAIN.png";
const ifsim44 = "../../assets/images/Result/IFS2024/AIR-66-ANKIT-JARWAL.png";
const ifsim45 = "../../assets/images/Result/IFS2024/AIR-67-SRINJAY-KUMAR.png";
const ifsim46 = "../../assets/images/Result/IFS2024/AIR-68-SOMESH-SONI.png";
const ifsim47 = "../../assets/images/Result/IFS2024/AIR-71-VISHWAKARMA-DEEPAK-RAMESH.png";
const ifsim48 = "../../assets/images/Result/IFS2024/AIR-73-SHRIDEVI-MALAPPA-POL.png";
const ifsim49 = "../../assets/images/Result/IFS2024/AIR-77-UDAYA-KUMAR.png";
const ifsim50 = "../../assets/images/Result/IFS2024/AIR-79-ADITYA.png";
const ifsim51 = "../../assets/images/Result/IFS2024/AIR-86-BHAVESH-BHOJRAJ-ROYADA.png";
const ifsim52 = "../../assets/images/Result/IFS2024/AIR-87-SISIRA-TS.png";
const ifsim53 = "../../assets/images/Result/IFS2024/AIR-88-BIBISHA.png";
const ifsim54 = "../../assets/images/Result/IFS2024/AIR-89-ANAND-SHARMA.png";
const ifsim55 = "../../assets/images/Result/IFS2024/AIR-93-RAM-PRAKASH.png";
const ifsim56 = "../../assets/images/Result/IFS2024/AIR-95-SHRUTI-JAIN.png";
const ifsim57 = "../../assets/images/Result/IFS2024/AIR-98-VISHWAS-SM.png";
const ifsim58 = "../../assets/images/Result/IFS2024/AIR-101-DHARMADURAI.png";
const ifsim59 = "../../assets/images/Result/IFS2024/AIR-102-KAUSHIK-V.png";
const ifsim60 = "../../assets/images/Result/IFS2024/AIR-103-SHUBHAM-SATYARTHI.png";
const ifsim61 = "../../assets/images/Result/IFS2024/AIR-109-SAURABH-SHUBHAM.png";
const ifsim62 = "../../assets/images/Result/IFS2024/AIR-110-BLESSYSTEJIL.png";
const ifsim63 = "../../assets/images/Result/IFS2024/AIR-111-CHANDRAKANT-DIGARSE.png";
const ifsim64 = "../../assets/images/Result/IFS2024/AIR-113-TEJPAL-SHESHAMA.png";
const ifsim65 = "../../assets/images/Result/IFS2024/AIR-114-Abhijit-Aher.png";
const ifsim66 = "../../assets/images/Result/IFS2024/AIR-115-DEEPAK-KORKU.png";
const ifsim67 = "../../assets/images/Result/IFS2024/AIR-116-KENNETH-CHAKMA.png";
const ifsim68 = "../../assets/images/Result/IFS2024/AIR-117-SUBRAT-SINGH.png";
const ifsim69 = "../../assets/images/Result/IFS2024/AIR-122-RAKESH.png";
const ifsim70 = "../../assets/images/Result/IFS2024/AIR-125-ARUN-SRINIVAS.png";
const ifsim71 = "../../assets/images/Result/IFS2024/AIR-126-YAWAN-CHOWDHARY.png";
const ifsim72 = "../../assets/images/Result/IFS2024/AIR-130-GAURAV-KUMAR-CHARNAWAT.png";
const ifsim73 = "../../assets/images/Result/IFS2024/AIR-131-GAJENDRA-SINGH-MEENA.png";
const ifsim74 = "../../assets/images/Result/IFS2024/AIR-132-GHULAM-HAIDER.png";
const ifsim75 = "../../assets/images/Result/IFS2024/AIR-135-VISHAL-DEV.png";
const ifsim76 = "../../assets/images/Result/IFS2024/AIR-138-SANTHOSHKUMAR-EK.png";
const ifsim77 = "../../assets/images/Result/IFS2024/AIR-141-PATIL-SHUBHAM-SHATRUGHNA.png";
const ifsim78 = "../../assets/images/Result/IFS2024/AIR-143-SACHIN-K-L.png";



//IFS 2023
const ifspic1 = "../../assets/images/Result/IFS2023/2-Kale-Pratiksha-Nanasaheb.jpg";
const ifspic2 = "../../assets/images/Result/IFS2023/3-Swastic-Yaduvanshi.jpg";
const ifspic3 = "../../assets/images/Result/IFS2023/4-Pandit-Shirin-Sanjay.jpg";
const ifspic4 = "../../assets/images/Result/IFS2023/5-Vidyanshu-Shekhar-Jha.jpg";
const ifspic5 = "../../assets/images/Result/IFS2023/6-Rohan-Tiwari.jpg";
const ifspic6 = "../../assets/images/Result/IFS2023/7-KAVYA-YS.jpg";
const ifspic7 = "../../assets/images/Result/IFS2023/8-ADARSH-G.jpg";
const ifspic8 = "../../assets/images/Result/IFS2023/9-PANKAJ-CHOUDHARY.jpg";
const ifspic9 = "../../assets/images/Result/IFS2023/10-SHASHANK-BHARDWAJ.jpg";
const ifspic10 = "../../assets/images/Result/IFS2023/12-SANA-FAYAZ.jpg";
const ifspic11 = "../../assets/images/Result/IFS2023/13-MEDHA-SINHA.jpg";
const ifspic12= "../../assets/images/Result/IFS2023/1.jpg";
const ifspic13= "../../assets/images/Result/IFS2023/16-PRACHI GUPTA.jpg";
const ifspic14= "../../assets/images/Result/IFS2023/17-PATOLIYA RAJ-BHIKHUBHAI.jpg";
const ifspic15= "../../assets/images/Result/IFS2023/18-KRUPA-A-JAIN.jpg";
const ifspic16 = "../../assets/images/Result/IFS2023/20-RAHULGOWDA-R.jpg";
const ifspic17= "../../assets/images/Result/IFS2023/21-AMITEJ-PANGTEY.jpg";
const ifspic18 = "../../assets/images/Result/IFS2023/24-KALAL-NEELAM-GOPALLALJI.jpg";
const ifspic19 = "../../assets/images/Result/IFS2023/26-PRIYA-AGGARWAL.jpg";
const ifspic20 = "../../assets/images/Result/IFS2023/27-JATIN-BABU-S.jpg";
const ifspic21 = "../../assets/images/Result/IFS2023/29-AKSHAT-PANDEY.jpg";
const ifspic22 = "../../assets/images/Result/IFS2023/30-HEMANT-PRATAP-SINGH.jpg";
const ifspic23 = "../../assets/images/Result/IFS2023/1.jpg";
const ifspic24 = "../../assets/images/Result/IFS2023/32-JIGYASU-AGRAWAL.jpg";
const ifspic25 = "../../assets/images/Result/IFS2023/33-SOWMYA R A.jpg";
const ifspic26 = "../../assets/images/Result/IFS2023/34-ABHISHEK-SANGWAN.jpg";
const ifspic27 = "../../assets/images/Result/IFS2023/35-RAJAT-KUMAR-SINGH.jpg";
const ifspic28 = "../../assets/images/Result/IFS2023/36-LABDHI-JAIN.jpg";
const ifspic29 = "../../assets/images/Result/IFS2023/37-SINGHAL-YASH-CHANDRAPRAKASH.jpg";
const ifspic30 = "../../assets/images/Result/IFS2023/38-HIMANSHU.jpg";
const ifspic31 = "../../assets/images/Result/IFS2023/39-SWETA.jpg";
const ifspic32 = "../../assets/images/Result/IFS2023/42-PANDURANG-S-KAMBALI.jpg";
const ifspic33 = "../../assets/images/Result/IFS2023/43-PATEL-MITULKUMAR-ASHWINBHAI.jpg";
const ifspic34 = "../../assets/images/Result/IFS2023/44-MANNEM AJAY-KUMAR.jpg";
const ifspic35 = "../../assets/images/Result/IFS2023/45-THEJAS N.jpg";
const ifspic36 = "../../assets/images/Result/IFS2023/47-YADAV-MRUGAJA -JALINDAR.jpg";
const ifspic37 = "../../assets/images/Result/IFS2023/48-PARAKH SARDA.jpg";
const ifspic38 = "../../assets/images/Result/IFS2023/49-INAMDAR -ABHISHEK-AJIT.jpg";
const ifspic39 = "../../assets/images/Result/IFS2023/50-PEDDIREDDY VAASANTHI.jpg";
const ifspic40 = "../../assets/images/Result/IFS2023/51-PATIL-LOKESH-MANOHAR.jpg";
const ifspic41 = "../../assets/images/Result/IFS2023/52-GOBBILLA KRISHNASREEVASTAV.jpg";
const ifspic42 = "../../assets/images/Result/IFS2023/54-SOURABH KUMAR JAT.jpg";
const ifspic43 = "../../assets/images/Result/IFS2023/56-EKAM SINGH.jpg";
const ifspic44 = "../../assets/images/Result/IFS2023/57-KUNAL MISHRA.jpg";
const ifspic45 = "../../assets/images/Result/IFS2023/58-ATUL-TIWARI.jpg";
const ifspic46 = "../../assets/images/Result/IFS2023/59-AKSHAY JAIN.jpg";
const ifspic47 = "../../assets/images/Result/IFS2023/61-SANKET ADHAO.jpg";
const ifspic48 = "../../assets/images/Result/IFS2023/62-BHARATH-PRADEEV-D.jpg";
const ifspic49 = "../../assets/images/Result/IFS2023/63-PREETI YADAV.jpg";
const ifspic50 = "../../assets/images/Result/IFS2023/64-GOVINTHRAM A.jpg";
const ifspic51 = "../../assets/images/Result/IFS2023/65-NIHAL-CHAND.jpg";
const ifspic52 = "../../assets/images/Result/IFS2023/67-DHINO PURUSHOTHAMAN.jpg";
const ifspic53 = "../../assets/images/Result/IFS2023/68-DIWAKAR SWAROOP.jpg";
const ifspic54 = "../../assets/images/Result/IFS2023/69-RONEN SINGH.jpg";
const ifspic55 = "../../assets/images/Result/IFS2023/70-SHINDE-SAYALI-SATISH.jpg";
const ifspic56 = "../../assets/images/Result/IFS2023/71-SANCHIT-VIJAY.jpg";
const ifspic57 = "../../assets/images/Result/IFS2023/72-RAJESH KUMAR.jpg";
const ifspic58 = "../../assets/images/Result/IFS2023/73-VENNAM ANUSHA.jpg";
const ifspic59 = "../../assets/images/Result/IFS2023/74-TUMMALA KRISHNA CHAITANYA.jpg";
const ifspic60 = "../../assets/images/Result/IFS2023/75-HARVEER SINGH JAGARWAR.jpg";
const ifspic61 = "../../assets/images/Result/IFS2023/76-KADAM AKASH DHANAJI.jpg";
const ifspic62 = "../../assets/images/Result/IFS2023/77-PRADHUMN SINGH BHITTU.jpg";
const ifspic63 = "../../assets/images/Result/IFS2023/78-HIMANSHU DWIVEDI.jpg";
const ifspic64 = "../../assets/images/Result/IFS2023/79-VINOTH A R.jpg";
const ifspic65 = "../../assets/images/Result/IFS2023/80-SUMIT DHAYAL.jpg";
const ifspic66 = "../../assets/images/Result/IFS2023/82-PRIYADHARSHINI.jpeg";
const ifspic67 = "../../assets/images/Result/IFS2023/83-SINGURU KRISHNA CHAITANYA.jpg";
const ifspic68 = "../../assets/images/Result/IFS2023/84-SUSHANT KUMAR.jpg";
const ifspic69 = "../../assets/images/Result/IFS2023/85-PRASATH S.jpg";
const ifspic70 = "../../assets/images/Result/IFS2023/86-SHRAWAN LAL.jpg";
const ifspic71 = "../../assets/images/Result/IFS2023/87-VIGNESH S A.jpg";
const ifspic72 = "../../assets/images/Result/IFS2023/89-VIPUL GARG.jpg";
const ifspic73 = "../../assets/images/Result/IFS2023/90-NISHA SN.jpg";
const ifspic74 = "../../assets/images/Result/IFS2023/93-HINGE HARSHAD PANDURANG.jpg";
const ifspic75 = "../../assets/images/Result/IFS2023/95-RAHUL KUMAR.jpg";
const ifspic76 = "../../assets/images/Result/IFS2023/95-ABHAY PRATAP SINGH.jpg";
const ifspic77 = "../../assets/images/Result/IFS2023/96-MAHARSHI KUMAR.jpg";
const ifspic78 = "../../assets/images/Result/IFS2023/97-AKASHKUMAR.jpg";
const ifspic79 = "../../assets/images/Result/IFS2023/98-BHUVANESH N R.jpg";
const ifspic80 = "../../assets/images/Result/IFS2023/99-MAMILE KUNAL MAHARUDRA.jpg";
const ifspic81 = "../../assets/images/Result/IFS2023/100-WALE AKSHAY POPAT.jpg";
const ifspic82 = "../../assets/images/Result/IFS2023/102-ADITYA RANA.jpg";
const ifspic83 = "../../assets/images/Result/IFS2023/102-ANUBHAV JAIN.jpg";
const ifspic84 = "../../assets/images/Result/IFS2023/103-RAHUL J PATIL.jpg";
const ifspic85 = "../../assets/images/Result/IFS2023/104-P-R-SARBAJIT.jpg";
const ifspic86 = "../../assets/images/Result/IFS2023/106-KOLLI ANUSHA.jpg";
const ifspic87 = "../../assets/images/Result/IFS2023/108-NIHAL NANECHA.jpg";
const ifspic88 = "../../assets/images/Result/IFS2023/109-BONTHALA SAI VINOD KRISHNA.jpg";
const ifspic89 = "../../assets/images/Result/IFS2023/1.jpg";
const ifspic90 = "../../assets/images/Result/IFS2023/111-NAGABHUSHANA.jpg";
const ifspic91 = "../../assets/images/Result/IFS2023/113-SHEWALE VYANKATESH GANGADHAR.jpg";
const ifspic92 = "../../assets/images/Result/IFS2023/114-NISHANT DESHMUKH.jpg";
const ifspic93 = "../../assets/images/Result/IFS2023/115-ASWINI S.jpeg";
const ifspic94 = "../../assets/images/Result/IFS2023/1.jpg";
const ifspic95 = "../../assets/images/Result/IFS2023/117-CHAKRADHAR-S.jpg";
const ifspic96 = "../../assets/images/Result/IFS2023/118-INGILALA MURALI KRISHNA.jpg";
const ifspic97 = "../../assets/images/Result/IFS2023/119-AQUIB JAMAL E.jpg";
const ifspic98 = "../../assets/images/Result/IFS2023/120-CHIDHANANDA-H-V.jpg";
const ifspic99 = "../../assets/images/Result/IFS2023/121-PATIL KUNAL NANA.jpg";
const ifspic100 = "../../assets/images/Result/IFS2023/122-SHIVANI SINGH.jpg";
const ifspic101 = "../../assets/images/Result/IFS2023/123-CHANDRABHUSHAN.jpg";
const ifspic102 = "../../assets/images/Result/IFS2023/1.jpg";
const ifspic103 = "../../assets/images/Result/IFS2023/127-SHUBHAM KANOUJIA.jpg";
const ifspic104 = "../../assets/images/Result/IFS2023/128-HARSH VERMA.jpg";
const ifspic105 = "../../assets/images/Result/IFS2023/129-SAURABH RAI RATHORE.jpg";
const ifspic106 = "../../assets/images/Result/IFS2023/130-PORIKA LAVA KUMAR.jpg";
const ifspic107 = "../../assets/images/Result/IFS2023/131-SAICHAITANYA JADHAV.jpg";
const ifspic108 = "../../assets/images/Result/IFS2023/1.jpg";
const ifspic109 = "../../assets/images/Result/IFS2023/133-RAVINDRA KUMAR VERMA.jpg";
const ifspic110 = "../../assets/images/Result/IFS2023/134-GAUGIN GYANENDRA SINGH.jpg";
const ifspic111 = "../../assets/images/Result/IFS2023/135-BANOTHU BHARATH KUMAR.jpg";
const ifspic112 = "../../assets/images/Result/IFS2023/136-VIKRAM HIRE.jpg";
const ifspic113 = "../../assets/images/Result/IFS2023/137-MADHUSUDAN KANNUR.jpg";
const ifspic114 = "../../assets/images/Result/IFS2023/141-YUKTA MEENA.jpg";
const ifspic115 = "../../assets/images/Result/IFS2023/1.jpg";
const ifspic116 = "../../assets/images/Result/IFS2023/143-RAHUL RAJ.jpg";
const ifspic117 = "../../assets/images/Result/IFS2023/144-HIMANSHU KUMAR.jpg";
const ifspic118 = "../../assets/images/Result/IFS2023/145-KHANDRE RAMANAND KISHANRAO.jpg";


//IFS 2022
const photo1 = "../../assets/images/Result/IFS 2022/1-KOLLURU-VENKATA-SRIKANTH.png";
const photo2 = "../../assets/images/Result/IFS 2022/2-SAHIL-POSWAL.png";
const photo3= "../../assets/images/Result/IFS 2022/4-LOHIYA-ANUSHKA-ABHIJIT.png";
const photo4 = "../../assets/images/Result/IFS 2022/5-AJAY-GUPTA.png";
const photo5 = "../../assets/images/Result/IFS 2022/7-SHWETABH-SUMAN.png";
const photo6 = "../../assets/images/Result/IFS 2022/8-INDALKAR-PRATIK-PRAKASH.png";
const photo7 = "../../assets/images/Result/IFS 2022/9-VIRAJ-SHRIKANTH-HOSUR.png";
const photo8 = "../../assets/images/Result/IFS 2022/10-HITESH-SUTHAR.png";
const photo9 = "../../assets/images/Result/IFS 2022/11-DINESH-JANGID.png";
const photo10 = "../../assets/images/Result/IFS 2022/13-PRANJAL-CHOPADE.png";
const photo11 = "../../assets/images/Result/IFS 2022/14-GAURAV-LODHA.png";
const photo12 = "../../assets/images/Result/IFS 2022/15-SHIVAM-MISHRA.png";
const photo13 = "../../assets/images/Result/IFS 2022/16-HARSIMRAN-SINGH-CHEEMA.png";
const photo14 = "../../assets/images/Result/IFS 2022/18-PRAJWAL-CHAURASIA.png";
const photo15 = "../../assets/images/Result/IFS 2022/19-UDAYAN-SUBUDDHI.png";
const photo16 = "../../assets/images/Result/IFS 2022/20-AKARSH-T-M.png";
const photo17 = "../../assets/images/Result/IFS 2022/21-APURV.png";
const photo18 = "../../assets/images/Result/IFS 2022/22-ARAVIND-J.png";
const photo19 = "../../assets/images/Result/IFS 2022/23-AKARSH-B-B.png";
const photo20 = "../../assets/images/Result/IFS 2022/26-ENTHILKUMAR-V.png";
const photo21 = "../../assets/images/Result/IFS 2022/27-SREESHAN-S.png";
const photo22 = "../../assets/images/Result/IFS 2022/28.png";
const photo23 = "../../assets/images/Result/IFS 2022/29.png";
const photo24 = "../../assets/images/Result/IFS 2022/30.png";
const photo25 = "../../assets/images/Result/IFS 2022/31-NARA-BHUVANESWAR-BABU.png";
const photo26 = "../../assets/images/Result/IFS 2022/34-PULKIT-GULATI.png";
const photo27 = "../../assets/images/Result/IFS 2022/36-SHINDE-TUSHAR-SHRIHARI.png";
const photo28 = "../../assets/images/Result/IFS 2022/37-VAISHALI-R.png";
const photo29 = "../../assets/images/Result/IFS 2022/38-DV-SAI-CHARAN-REDDY.png";
const photo30= "../../assets/images/Result/IFS 2022/39-SHASHWAT.png";
const photo31 = "../../assets/images/Result/IFS 2022/42-ATHARVA-TIWARI.png";
const photo32 = "../../assets/images/Result/IFS 2022/43-NISHANT.png";
const photo33 = "../../assets/images/Result/IFS 2022/44-KRISHNA-PRASATH-B.png";
const photo34 = "../../assets/images/Result/IFS 2022/46-ANSHUL-JAIN.png";
const photo35 = "../../assets/images/Result/IFS 2022/47.png";
const photo36 = "../../assets/images/Result/IFS 2022/48.png";
const photo37 = "../../assets/images/Result/IFS 2022/49-ASHUTOSH-RAJ.png";
const photo38 = "../../assets/images/Result/IFS 2022/50-MOHIT-KUMAR-BANSAL.png";
const photo39 = "../../assets/images/Result/IFS 2022/52-ASHUTOSH-GUPTA.png";
const photo40 = "../../assets/images/Result/IFS 2022/53-BASAV-SINGH.png";
const photo41 = "../../assets/images/Result/IFS 2022/55-ARPIT.png";
const photo42 = "../../assets/images/Result/IFS 2022/56-KANHAIYA-KUMAR.png";
const photo43 = "../../assets/images/Result/IFS 2022/57-PRUTHVI-RAJ-K-S-B.png";
const photo44 = "../../assets/images/Result/IFS 2022/58.png";
const photo45 = "../../assets/images/Result/IFS 2022/59-KUMAR-PRIYAM.png";
const photo46 = "../../assets/images/Result/IFS 2022/61-SIVAPRAKASH-S-V.png";
const photo47 = "../../assets/images/Result/IFS 2022/62.png";
const photo48 = "../../assets/images/Result/IFS 2022/63-ADITYA-RATNA.png";
const photo49 = "../../assets/images/Result/IFS 2022/65-LAVANYA-SP.png";
const photo50 = "../../assets/images/Result/IFS 2022/66.png";
const photo51 = "../../assets/images/Result/IFS 2022/68-BHASWATA-SAIKIA.png";
const photo52 = "../../assets/images/Result/IFS 2022/69-NEELA-M.png";
const photo53 = "../../assets/images/Result/IFS 2022/70-DEBASISH-JENA.png";
const photo54 = "../../assets/images/Result/IFS 2022/73-HIMANSHU-BABAL.png";
const photo55 = "../../assets/images/Result/IFS 2022/75-SHIVAM-KUMAR.png";
const photo56 = "../../assets/images/Result/IFS 2022/76.png";
const photo57 = "../../assets/images/Result/IFS 2022/78-SUGA-E.png";
const photo58 = "../../assets/images/Result/IFS 2022/79-NARINDER-PAL-SINGH.png";
const photo59 = "../../assets/images/Result/IFS 2022/83-MUTHUARASI-M.png";
const photo60 = "../../assets/images/Result/IFS 2022/84-NAVANEETH-B-R.png";
const photo61 = "../../assets/images/Result/IFS 2022/85-TIJARE-PRATHMESH-KESHAO.png";
const photo62 = "../../assets/images/Result/IFS 2022/88-YASHASVI-MAURYA.png";
const photo63 = "../../assets/images/Result/IFS 2022/91-SIDARTH-JAIN.png";
const photo64 = "../../assets/images/Result/IFS 2022/93-BODDU-HEMANTH.png";
const photo65 = "../../assets/images/Result/IFS 2022/94.png";
const photo66 = "../../assets/images/Result/IFS 2022/95-AMRENDRA-SINGH.png";
const photo67 = "../../assets/images/Result/IFS 2022/96-JHANSI-N.png";
const photo68 = "../../assets/images/Result/IFS 2022/97-HARPREET-KAUR.png";
const photo69 = "../../assets/images/Result/IFS 2022/99-NIKHIL-CHAUHAN.png";
const photo70 = "../../assets/images/Result/IFS 2022/101-AKASH-SAHU.png";
const photo71 = "../../assets/images/Result/IFS 2022/102-AKELLA-CHAITANYA-MADHAVUDU.png";
const photo72 = "../../assets/images/Result/IFS 2022/103-ANIL-PATIL.png";
const photo73 = "../../assets/images/Result/IFS 2022/104.png";
const photo74 = "../../assets/images/Result/IFS 2022/106-RAJAT-TRIPATHI.png";
const photo75 = "../../assets/images/Result/IFS 2022/107-PRABHAKAR-KUMAR-VERMA.png";
const photo76 = "../../assets/images/Result/IFS 2022/111-NAVDEEP-SINGH.png";
const photo77 = "../../assets/images/Result/IFS 2022/112.png";
const photo78 = "../../assets/images/Result/IFS 2022/115-ISHANG-LAL.png";
const photo79 = "../../assets/images/Result/IFS 2022/116-RAMESH-CHAND-MEENA.png";
const photo80 = "../../assets/images/Result/IFS 2022/117-ANAND-JUSTIN.png";
const photo81 = "../../assets/images/Result/IFS 2022/118-SUSHMITHA-R.png";
const photo82 = "../../assets/images/Result/IFS 2022/120-RINKU-MEENA.png";
const photo83 = "../../assets/images/Result/IFS 2022/122-VISHALKUMAR-SURESH-HOSAMANI.png";
const photo84 = "../../assets/images/Result/IFS 2022/123-POOJA-MEENA.png";
const photo85 = "../../assets/images/Result/IFS 2022/124-RAJ-BAHADUR-SINGH-MEENA.png";
const photo86 = "../../assets/images/Result/IFS 2022/126-AMLAN-KUMAR-SAHOO.png";
const photo87 = "../../assets/images/Result/IFS 2022/127.png";
const photo88 = "../../assets/images/Result/IFS 2022/129-KOPPULA-BALA-RAJU.png";
const photo89 = "../../assets/images/Result/IFS 2022/131-SACHIN-KUMAR.png";
const photo90 = "../../assets/images/Result/IFS 2022/133-CHANCHAL-PANWAR.png";
const photo91 = "../../assets/images/Result/IFS 2022/134.png";
const photo92 = "../../assets/images/Result/IFS 2022/135-YUVRAJ-SINGH-DIGRA.png";
const photo93 = "../../assets/images/Result/IFS 2022/136-YOGENDER-MEENA.png";
const photo94 = "../../assets/images/Result/IFS 2022/137-SURWADE-SUMEDH-SANJAY.png";
const photo95 = "../../assets/images/Result/IFS 2022/138.png";
const photo96 = "../../assets/images/Result/IFS 2022/142-GAJENDRA-SINGH-MEENA.png";
const photo97 = "../../assets/images/Result/IFS 2022/143-BHOJ-KEYUR-MAHESHBHAI.png";
const photo98 = "../../assets/images/Result/IFS 2022/144-ALANKRIT-GAUTAM.png";
const photo99 = "../../assets/images/Result/IFS 2022/145-MIDHUNMOHAN-S-B.png";
const photo100 = "../../assets/images/Result/IFS 2022/146-MANOJ-H-P.png";
const photo101 = "../../assets/images/Result/IFS 2022/147-JAY-PRAKASH.png";






const pic10014 = "../../assets/images/Result/10014.webp";
const pic10015 = "../../assets/images/Result/10015.webp";
const pic10016 = "../../assets/images/Result/10016.webp";
const pic10017 = "../../assets/images/Result/10017.webp";
const pic10018 = "../../assets/images/Result/10018.webp";
const pic10019 = "../../assets/images/Result/10019.webp";
const pic10020 = "../../assets/images/Result/10020.webp";
const pic10021 = "../../assets/images/Result/10021.webp";
const pic10022 = "../../assets/images/Result/10022.webp";
const pic10023 = "../../assets/images/Result/10023.webp";
const pic10024 = "../../assets/images/Result/10024.webp";
const pic10025 = "../../assets/images/Result/10025.webp";
const pic10026 = "../../assets/images/Result/10026.webp";
const pic10027 = "../../assets/images/Result/10027.webp";
const pic10028 = "../../assets/images/Result/10028.webp";
const pic10029 = "../../assets/images/Result/10029.webp";
const pic10030 = "../../assets/images/Result/10030.webp";
const pic10031 = "../../assets/images/Result/10031.webp";
const pic10032 = "../../assets/images/Result/10032.webp";
const pic10033 = "../../assets/images/Result/10033.webp";
const pic10034 = "../../assets/images/Result/10034.webp";
const pic10035 = "../../assets/images/Result/10035.webp";
const pic10036 = "../../assets/images/Result/10036.webp";
const pic10037 = "../../assets/images/Result/10037.webp";
const pic10038 = "../../assets/images/Result/10038.webp";
const pic10039 = "../../assets/images/Result/10039.webp";
const pic10040 = "../../assets/images/Result/10040.webp";
const pic10041 = "../../assets/images/Result/10041.webp";
const pic10042 = "../../assets/images/Result/10042.webp";
const pic10043 = "../../assets/images/Result/10043.webp";
const pic10044 = "../../assets/images/Result/10044.webp";
const pic10045 = "../../assets/images/Result/10045.webp";
const pic10046 = "../../assets/images/Result/10046.webp";
const pic10047 = "../../assets/images/Result/10047.webp";
const pic10048 = "../../assets/images/Result/10048.webp";
const pic10049 = "../../assets/images/Result/10049.webp";
const pic10050 = "../../assets/images/Result/10050.webp";
const pic10051 = "../../assets/images/Result/10051.webp";
const pic10052 = "../../assets/images/Result/10052.webp";
const pic10053 = "../../assets/images/Result/10053.webp";
const pic10054 = "../../assets/images/Result/10054.webp";
const pic10055 = "../../assets/images/Result/10055.webp";
const pic10056 = "../../assets/images/Result/10056.webp";
const pic10057 = "../../assets/images/Result/10057.webp";
const pic10058 = "../../assets/images/Result/10058.webp";
const pic10059 = "../../assets/images/Result/10059.webp";
const pic10060 = "../../assets/images/Result/10060.webp";
const pic10061 = "../../assets/images/Result/10061.webp";
const pic10062 = "../../assets/images/Result/10062.webp";
const pic10063 = "../../assets/images/Result/10063.webp";
const pic10064 = "../../assets/images/Result/10064.webp";
const pic10065 = "../../assets/images/Result/10065.webp";
const pic10066 = "../../assets/images/Result/10066.webp";
const pic10067 = "../../assets/images/Result/10067.webp";
const pic10068 = "../../assets/images/Result/10068.webp";
const pic10069 = "../../assets/images/Result/10069.webp";
const pic10070 = "../../assets/images/Result/10070.webp";
const pic10071 = "../../assets/images/Result/10071.webp";
const pic10072 = "../../assets/images/Result/10072.webp";
const pic10073 = "../../assets/images/Result/10073.webp";
const pic10074 = "../../assets/images/Result/10074.webp";
const pic10075 = "../../assets/images/Result/10075.webp";
const pic10076 = "../../assets/images/Result/10076.webp";
const pic10077 = "../../assets/images/Result/10077.webp";
const pic10078 = "../../assets/images/Result/10078.webp";
const pic10079 = "../../assets/images/Result/10079.webp";
const pic10080 = "../../assets/images/Result/10080.webp";
const pic10081 = "../../assets/images/Result/10081.webp";
const pic10082 = "../../assets/images/Result/10082.webp";
const pic10083 = "../../assets/images/Result/10083.webp";
const pic10084 = "../../assets/images/Result/10084.webp";
const pic10085 = "../../assets/images/Result/10085.webp";
const pic10086 = "../../assets/images/Result/10086.webp";
const pic10087 = "../../assets/images/Result/10087.webp";
const pic10088 = "../../assets/images/Result/10088.webp";
const pic10089 = "../../assets/images/Result/10089.webp";
const pic10090 = "../../assets/images/Result/10090.webp";
const pic10091 = "../../assets/images/Result/10091.webp";
const pic10092 = "../../assets/images/Result/10092.webp";
const pic10093 = "../../assets/images/Result/10093.webp";
const pic10094 = "../../assets/images/Result/10094.webp";
const pic10095 = "../../assets/images/Result/10095.webp";
const pic10096 = "../../assets/images/Result/10096.webp";
const pic10097 = "../../assets/images/Result/10097.webp";
const pic10098 = "../../assets/images/Result/10098.webp";
const pic10099 = "../../assets/images/Result/10099.webp";
const pic10100 = "../../assets/images/Result/10100.webp";
const pic10101 = "../../assets/images/Result/10101.webp";
const pic10102 = "../../assets/images/Result/10102.webp";
const pic10103 = "../../assets/images/Result/10103.webp";
const pic10104 = "../../assets/images/Result/updated/prassanna kumar - cse2020.webp";
const pic10105 = "../../assets/images/Result/10105.webp";
const pic10106 = "../../assets/images/Result/10106.webp";
const pic10107 = "../../assets/images/Result/10107.webp";
const pic10108 = "../../assets/images/Result/10108.webp";
const pic10109 = "../../assets/images/Result/10109.webp";
const pic10110 = "../../assets/images/Result/10110.webp";
const pic10111 = "../../assets/images/Result/10111.webp";
const pic10112 = "../../assets/images/Result/10112.webp";
const pic10113 = "../../assets/images/Result/10113.webp";
const pic10114 = "../../assets/images/Result/10114.webp";
const pic10115 = "../../assets/images/Result/10115.webp";
const pic10116 = "../../assets/images/Result/10116.webp";
const pic10117 = "../../assets/images/Result/10117.webp";
const pic10118 = "../../assets/images/Result/10118.webp";
const pic10119 = "../../assets/images/Result/10119.webp";
const pic10120 = "../../assets/images/Result/10120.webp";
const pic10121 = "../../assets/images/Result/10121.webp";
const pic10122 = "../../assets/images/Result/10122.webp";
const pic10123 = "../../assets/images/Result/10123.webp";
const pic10124 = "../../assets/images/Result/10124.webp";
const pic10125 = "../../assets/images/Result/10125.webp";
const pic10126 = "../../assets/images/Result/10126.webp";
const pic10127 = "../../assets/images/Result/10127.webp";
const pic10128 = "../../assets/images/Result/10128.webp";
const pic10129 = "../../assets/images/Result/10129.webp";
const pic10130 = "../../assets/images/Result/10130.webp";
const pic10131 = "../../assets/images/Result/10131.webp";
const pic10132 = "../../assets/images/Result/10132.webp";
const pic10133 = "../../assets/images/Result/10133.webp";
const pic10134 = "../../assets/images/Result/10134.webp";
const pic10135 = "../../assets/images/Result/10135.webp";
const pic10136 = "../../assets/images/Result/10136.webp";
const pic10137 = "../../assets/images/Result/10137.webp";
const pic10138 = "../../assets/images/Result/10138.webp";
const pic10139 = "../../assets/images/Result/10139.webp";
const pic10140 = "../../assets/images/Result/10140.webp";
const pic10141 = "../../assets/images/Result/10141.webp";
const pic10142 = "../../assets/images/Result/10142.webp";
const pic10143 = "../../assets/images/Result/10143.webp";
const pic10144 = "../../assets/images/Result/10144.webp";
const pic10145 = "../../assets/images/Result/10145.webp";
const pic10146 = "../../assets/images/Result/10146.webp";
const pic10147 = "../../assets/images/Result/10147.webp";
const pic10148 = "../../assets/images/Result/10148.webp";
const pic10149 = "../../assets/images/Result/10149.webp";
const pic10150 = "../../assets/images/Result/10150.webp";
const pic10151 = "../../assets/images/Result/10151.webp";
const pic10152 = "../../assets/images/Result/10152.webp";
const pic10153 = "../../assets/images/Result/10153.webp";
const pic10154 = "../../assets/images/Result/10154.webp";
const pic10155 = "../../assets/images/Result/10155.webp";
const pic10156 = "../../assets/images/Result/10156.webp";
const pic10157 = "../../assets/images/Result/10157.webp";
const pic10158 = "../../assets/images/Result/10158.webp";
const pic10159 = "../../assets/images/Result/10159.webp";
const pic10160 = "../../assets/images/Result/10160.webp";
const pic10161 = "../../assets/images/Result/10161.webp";
const pic10162 = "../../assets/images/Result/10162.webp";
const pic10163 = "../../assets/images/Result/10163.webp";
const pic10164 = "../../assets/images/Result/10164.webp";
const pic10165 = "../../assets/images/Result/10165.webp";
const pic10166 = "../../assets/images/Result/10166.webp";
const pic10167 = "../../assets/images/Result/10167.webp";
const pic10168 = "../../assets/images/Result/10168.webp";
const pic10169 = "../../assets/images/Result/10169.webp";
const pic10170 = "../../assets/images/Result/10170.webp";
const pic10171 = "../../assets/images/Result/10171.webp";
const pic10172 = "../../assets/images/Result/10172.webp";
const pic10173 = "../../assets/images/Result/10173.webp";
const pic10174 = "../../assets/images/Result/10174.webp";
const pic10175 = "../../assets/images/Result/10175.webp";
const pic10176 = "../../assets/images/Result/10176.webp";
const pic10177 = "../../assets/images/Result/10177.webp";
const pic10178 = "../../assets/images/Result/10178.webp";
const pic10179 = "../../assets/images/Result/10179.webp";
const pic10180 = "../../assets/images/Result/10180.webp";
const pic10181 = "../../assets/images/Result/10181.webp";
const pic10182 = "../../assets/images/Result/10182.webp";
const pic10183 = "../../assets/images/Result/10183.webp";
const pic10184 = "../../assets/images/Result/10184.webp";
const pic10185 = "../../assets/images/Result/10185.webp";
const pic10186 = "../../assets/images/Result/10186.webp";
const pic10187 = "../../assets/images/Result/10187.webp";
const pic10188 = "../../assets/images/Result/10188.webp";
const pic10189 = "../../assets/images/Result/10189.webp";
const pic10190 = "../../assets/images/Result/10190.webp";
const pic10191 = "../../assets/images/Result/10191.webp";
const pic10192 = "../../assets/images/Result/10192.webp";
const pic10193 = "../../assets/images/Result/10193.webp";
const pic10194 = "../../assets/images/Result/10194.webp";
const pic10195 = "../../assets/images/Result/10195.webp";
const pic10196 = "../../assets/images/Result/10196.webp";
const pic10197 = "../../assets/images/Result/10197.webp";
const pic10198 = "../../assets/images/Result/10198.webp";
const pic10199 = "../../assets/images/Result/10199.webp";
const pic10200 = "../../assets/images/Result/10200.webp";
const pic10201 = "../../assets/images/Result/10201.webp";
const pic10202 = "../../assets/images/Result/10202.webp";
const pic10203 = "../../assets/images/Result/10203.webp";
const pic10204 = "../../assets/images/Result/10204.webp";
const pic10205 = "../../assets/images/Result/10205.webp";
const pic10206 = "../../assets/images/Result/10206.webp";
const pic10207 = "../../assets/images/Result/10207.webp";
const pic10208 = "../../assets/images/Result/10208.webp";
const pic10209 = "../../assets/images/Result/10209.webp";
const pic10210 = "../../assets/images/Result/10210.webp";
const pic10211 = "../../assets/images/Result/10211.webp";
const pic10212 = "../../assets/images/Result/10212.webp";
const pic10213 = "../../assets/images/Result/10213.webp";
const pic10214 = "../../assets/images/Result/10214.webp";
const pic10215 = "../../assets/images/Result/10215.webp";
const pic10216 = "../../assets/images/Result/10216.webp";
const pic10217 = "../../assets/images/Result/10217.webp";
const pic10218 = "../../assets/images/Result/10218.webp";
const pic10219 = "../../assets/images/Result/10219.webp";
const pic10220 = "../../assets/images/Result/10220.webp";
const pic10221 = "../../assets/images/Result/10221.webp";
const pic10222 = "../../assets/images/Result/10222.webp";
const pic10223 = "../../assets/images/Result/10223.webp";
const pic10224 = "../../assets/images/Result/10224.webp";
const pic10225 = "../../assets/images/Result/10225.webp";
const pic10226 = "../../assets/images/Result/10226.webp";
const pic10227 = "../../assets/images/Result/10227.webp";
const pic10228 = "../../assets/images/Result/10228.webp";
const pic10229 = "../../assets/images/Result/10229.webp";
const pic10230 = "../../assets/images/Result/10230.webp";
const pic10231 = "../../assets/images/Result/10231.webp";
const pic10232 = "../../assets/images/Result/10232.webp";
const pic10233 = "../../assets/images/Result/10233.webp";
const pic10234 = "../../assets/images/Result/10234.webp";
const pic10235 = "../../assets/images/Result/10235.webp";
const pic10236 = "../../assets/images/Result/10236.webp";
const pic10237 = "../../assets/images/Result/10237.webp";
const pic10238 = "../../assets/images/Result/10238.webp";
const pic10239 = "../../assets/images/Result/10239.webp";
const pic10240 = "../../assets/images/Result/10240.webp";
const pic10241 = "../../assets/images/Result/10241.webp";
const pic10242 = "../../assets/images/Result/10242.webp";
const pic10243 = "../../assets/images/Result/10243.webp";
const pic10244 = "../../assets/images/Result/10244.webp";
const pic10245 = "../../assets/images/Result/10245.webp";
const pic10246 = "../../assets/images/Result/10246.webp";
const pic10247 = "../../assets/images/Result/10247.webp";
const pic10248 = "../../assets/images/Result/10248.webp";
const pic10249 = "../../assets/images/Result/10249.webp";
const pic10250 = "../../assets/images/Result/10250.webp";
const pic10251 = "../../assets/images/Result/10251.webp";
const pic10252 = "../../assets/images/Result/10252.webp";
const pic10253 = "../../assets/images/Result/10253.webp";
const pic10254 = "../../assets/images/Result/10254.webp";
const pic10255 = "../../assets/images/Result/10255.webp";
const pic10256 = "../../assets/images/Result/10256.webp";
const pic10257 = "../../assets/images/Result/10257.webp";
const pic10258 = "../../assets/images/Result/10258.webp";
const pic10259 = "../../assets/images/Result/10259.webp";
const pic10260 = "../../assets/images/Result/10260.webp";
const pic10261 = "../../assets/images/Result/10261.webp";
const pic10262 = "../../assets/images/Result/10262.webp";
const pic10263 = "../../assets/images/Result/10263.webp";
const pic10264 = "../../assets/images/Result/10264.webp";
const pic10265 = "../../assets/images/Result/10265.webp";
const pic10266 = "../../assets/images/Result/10266.webp";
const pic10267 = "../../assets/images/Result/10267.webp";
const pic10268 = "../../assets/images/Result/10268.webp";
const pic10269 = "../../assets/images/Result/10269.webp";
const pic10270 = "../../assets/images/Result/10270.webp";
const pic10271 = "../../assets/images/Result/10271.webp";
const pic10272 = "../../assets/images/Result/10272.webp";
const pic10273 = "../../assets/images/Result/10273.webp";
const pic10274 = "../../assets/images/Result/10274.webp";
const pic10275 = "../../assets/images/Result/10275.webp";
const pic10276 = "../../assets/images/Result/10276.webp";
const pic10277 = "../../assets/images/Result/10277.webp";
const pic10278 = "../../assets/images/Result/10278.webp";
const pic10279 = "../../assets/images/Result/10279.webp";
const pic10280 = "../../assets/images/Result/10280.webp";
const pic10281 = "../../assets/images/Result/10281.webp";
const pic10282 = "../../assets/images/Result/10282.webp";
const pic10283 = "../../assets/images/Result/10283.webp";
const pic10284 = "../../assets/images/Result/10284.webp";
const pic10285 = "../../assets/images/Result/10285.webp";
const pic10286 = "../../assets/images/Result/10286.webp";
const pic10287 = "../../assets/images/Result/10287.webp";
const pic10288 = "../../assets/images/Result/10288.webp";
const pic10289 = "../../assets/images/Result/10289.webp";
const pic10290 = "../../assets/images/Result/10290.webp";
const pic10291 = "../../assets/images/Result/10291.webp";
const pic10292 = "../../assets/images/Result/10292.webp";
const pic10293 = "../../assets/images/Result/10293.webp";
const pic10294 = "../../assets/images/Result/10294.webp";
const pic10295 = "../../assets/images/Result/10295.webp";
const pic10296 = "../../assets/images/Result/10296.webp";
const pic10297 = "../../assets/images/Result/10297.webp";
const pic10298 = "../../assets/images/Result/10298.webp";
const pic10299 = "../../assets/images/Result/10299.webp";
const pic10300 = "../../assets/images/Result/10300.webp";
const pic10301 = "../../assets/images/Result/10301.webp";
const pic10302 = "../../assets/images/Result/10302.webp";
const pic10303 = "../../assets/images/Result/10303.webp";
const pic10304 = "../../assets/images/Result/10304.webp";
const pic10305 = "../../assets/images/Result/10305.webp";
const pic10306 = "../../assets/images/Result/10306.webp";
const pic10307 = "../../assets/images/Result/10307.webp";
const pic10308 = "../../assets/images/Result/10308.webp";
const pic10309 = "../../assets/images/Result/10309.webp";
const pic10310 = "../../assets/images/Result/10310.webp";
const pic10311 = "../../assets/images/Result/10311.webp";
const pic10312 = "../../assets/images/Result/10312.webp";
const pic10313 = "../../assets/images/Result/10313.webp";
const pic10314 = "../../assets/images/Result/10314.webp";
const pic10315 = "../../assets/images/Result/10315.webp";
const pic10316 = "../../assets/images/Result/10316.webp";
const pic10317 = "../../assets/images/Result/10317.webp";
const pic10318 = "../../assets/images/Result/10318.webp";
const pic10319 = "../../assets/images/Result/10319.webp";
const pic10320 = "../../assets/images/Result/10320.webp";
const pic10321 = "../../assets/images/Result/10321.webp";
const pic10322 = "../../assets/images/Result/10322.webp";
const pic10323 = "../../assets/images/Result/10323.webp";
const pic10324 = "../../assets/images/Result/10324.webp";
const pic10325 = "../../assets/images/Result/10325.webp";
const pic10326 = "../../assets/images/Result/10326.webp";
const pic10327 = "../../assets/images/Result/10327.webp";
const pic10328 = "../../assets/images/Result/10328.webp";
const pic10329 = "../../assets/images/Result/10329.webp";
const pic10330 = "../../assets/images/Result/10330.webp";
const pic10331 = "../../assets/images/Result/10331.webp";
const pic10332 = "../../assets/images/Result/10332.webp";
const pic10333 = "../../assets/images/Result/10333.webp";
const pic10334 = "../../assets/images/Result/10334.webp";
const pic10335 = "../../assets/images/Result/10335.webp";
const pic10336 = "../../assets/images/Result/10336.webp";
const pic10337 = "../../assets/images/Result/10337.webp";
const pic10338 = "../../assets/images/Result/10338.webp";
const pic10339 = "../../assets/images/Result/10339.webp";
const pic10340 = "../../assets/images/Result/10340.webp";
const pic10341 = "../../assets/images/Result/10341.webp";
const pic10342 = "../../assets/images/Result/10342.webp";
const pic10343 = "../../assets/images/Result/10343.webp";
const pic10344 = "../../assets/images/Result/10344.webp";
const pic10345 = "../../assets/images/Result/10345.webp";
const pic10346 = "../../assets/images/Result/10346.webp";
const pic10347 = "../../assets/images/Result/10347.webp";
const pic10348 = "../../assets/images/Result/10348.webp";
const pic10349 = "../../assets/images/Result/10349.webp";
const pic10350 = "../../assets/images/Result/10350.webp";
const pic10351 = "../../assets/images/Result/10351.webp";
const pic10352 = "../../assets/images/Result/10352.webp";
const pic10353 = "../../assets/images/Result/10353.webp";
const pic10354 = "../../assets/images/Result/10354.webp";
const pic10355 = "../../assets/images/Result/10355.webp";
const pic10356 = "../../assets/images/Result/10356.webp";
const pic10357 = "../../assets/images/Result/10357.webp";
const pic10358 = "../../assets/images/Result/10358.webp";
const pic10359 = "../../assets/images/Result/10359.webp";
const pic10360 = "../../assets/images/Result/10360.webp";
const pic10361 = "../../assets/images/Result/10361.webp";
const pic10362 = "../../assets/images/Result/10362.webp";
const pic10363 = "../../assets/images/Result/10363.webp";
const pic10364 = "../../assets/images/Result/10364.webp";
const pic10365 = "../../assets/images/Result/10365.webp";
const pic10366 = "../../assets/images/Result/10366.webp";
const pic10367 = "../../assets/images/Result/10367.webp";
const pic10368 = "../../assets/images/Result/10368.webp";
const pic10369 = "../../assets/images/Result/10369.webp";
const pic10370 = "../../assets/images/Result/10370.webp";
const pic10371 = "../../assets/images/Result/10371.webp";
const pic10372 = "../../assets/images/Result/10372.webp";
const pic10373 = "../../assets/images/Result/10373.webp";
const pic10374 = "../../assets/images/Result/10374.webp";
const pic10375 = "../../assets/images/Result/10375.webp";
const pic10376 = "../../assets/images/Result/10376.webp";
const pic10377 = "../../assets/images/Result/10377.webp";
const pic10378 = "../../assets/images/Result/10378.webp";
const pic10379 = "../../assets/images/Result/10379.webp";
const pic10380 = "../../assets/images/Result/10380.webp";
const pic10381 = "../../assets/images/Result/10381.webp";
const pic10382 = "../../assets/images/Result/10382.webp";
const pic10383 = "../../assets/images/Result/10383.webp";
const pic10384 = "../../assets/images/Result/10384.webp";
const pic10385 = "../../assets/images/Result/10385.webp";
const pic10386 = "../../assets/images/Result/10386.webp";
const pic10387 = "../../assets/images/Result/10387.webp";
const pic10388 = "../../assets/images/Result/10388.webp";
const pic10389 = "../../assets/images/Result/10389.webp";
const pic10390 = "../../assets/images/Result/10390.webp";
const pic10391 = "../../assets/images/Result/10391.webp";
const pic10392 = "../../assets/images/Result/10392.webp";
const pic10393 = "../../assets/images/Result/10393.webp";
const pic10394 = "../../assets/images/Result/10394.webp";
const pic10395 = "../../assets/images/Result/10395.webp";
const pic10396 = "../../assets/images/Result/10396.webp";
const pic10397 = "../../assets/images/Result/10397.webp";
const pic10398 = "../../assets/images/Result/10398.webp";
const pic10399 = "../../assets/images/Result/10399.webp";
const pic10400 = "../../assets/images/Result/10400.webp";
const pic10401 = "../../assets/images/Result/10401.webp";
const pic10402 = "../../assets/images/Result/10402.webp";
const pic10403 = "../../assets/images/Result/10403.webp";
const pic10404 = "../../assets/images/Result/10404.webp";
const pic10405 = "../../assets/images/Result/10405.webp";
const pic10406 = "../../assets/images/Result/10406.webp";
const pic10407 = "../../assets/images/Result/10407.webp";
const pic10408 = "../../assets/images/Result/10408.webp";
const pic10409 = "../../assets/images/Result/10409.webp";
const pic10410 = "../../assets/images/Result/10410.webp";
const pic10411 = "../../assets/images/Result/10411.webp";
const pic10412 = "../../assets/images/Result/10412.webp";
const pic10413 = "../../assets/images/Result/10413.webp";
const pic10414 = "../../assets/images/Result/10414.webp";
const pic10415 = "../../assets/images/Result/10415.webp";
const pic10416 = "../../assets/images/Result/10416.webp";
const pic10417 = "../../assets/images/Result/10417.webp";
const pic10418 = "../../assets/images/Result/10418.webp";
const pic10419 = "../../assets/images/Result/10419.webp";
const pic10420 = "../../assets/images/Result/10420.webp";
const pic10421 = "../../assets/images/Result/10421.webp";
const pic10422 = "../../assets/images/Result/10422.webp";
const pic10423 = "../../assets/images/Result/10423.webp";
const pic10424 = "../../assets/images/Result/10424.webp";
const pic10425 = "../../assets/images/Result/10425.webp";
const pic10426 = "../../assets/images/Result/10426.webp";
const pic10427 = "../../assets/images/Result/10427.webp";
const pic10428 = "../../assets/images/Result/10428.webp";
const pic10429 = "../../assets/images/Result/10429.webp";
const pic10430 = "../../assets/images/Result/10430.webp";
const pic10431 = "../../assets/images/Result/10431.webp";
const pic10432 = "../../assets/images/Result/10432.webp";
const pic10433 = "../../assets/images/Result/10433.webp";
const pic10434 = "../../assets/images/Result/10434.webp";
const pic10435 = "../../assets/images/Result/10435.webp";
const pic10436 = "../../assets/images/Result/10436.webp";
const pic10437 = "../../assets/images/Result/10437.webp";
const pic10438 = "../../assets/images/Result/10438.webp";
const pic10439 = "../../assets/images/Result/10439.webp";
const pic10440 = "../../assets/images/Result/10440.webp";
const pic10441 = "../../assets/images/Result/10441.webp";
const pic10442 = "../../assets/images/Result/10442.webp";
const pic10443 = "../../assets/images/Result/10443.webp";
const pic10444 = "../../assets/images/Result/10444.webp";
const pic10445 = "../../assets/images/Result/10445.webp";
const pic10446 = "../../assets/images/Result/10446.webp";
const pic10447 = "../../assets/images/Result/10447.webp";
const pic10448 = "../../assets/images/Result/10448.webp";
const pic10449 = "../../assets/images/Result/10449.webp";
const pic10450 = "../../assets/images/Result/10450.webp";
const pic10451 = "../../assets/images/Result/10451.webp";
const pic10452 = "../../assets/images/Result/10452.webp";
const pic10453 = "../../assets/images/Result/10453.webp";
const pic10454 = "../../assets/images/Result/10454.webp";
const pic10455 = "../../assets/images/Result/10455.webp";
const pic10456 = "../../assets/images/Result/10456.webp";
const pic10457 = "../../assets/images/Result/10457.webp";
const pic10458 = "../../assets/images/Result/10458.webp";
const pic10459 = "../../assets/images/Result/10459.webp";
const pic10460 = "../../assets/images/Result/10460.webp";
const pic10461 = "../../assets/images/Result/10461.webp";
const pic10462 = "../../assets/images/Result/10462.webp";
const pic10463 = "../../assets/images/Result/10463.webp";
const pic10464 = "../../assets/images/Result/10464.webp";
const pic10465 = "../../assets/images/Result/10465.webp";
const pic10466 = "../../assets/images/Result/10466.webp";
const pic10467 = "../../assets/images/Result/10467.webp";
const pic10468 = "../../assets/images/Result/10468.webp";
const pic10469 = "../../assets/images/Result/10469.webp";
const pic10470 = "../../assets/images/Result/10470.webp";
const pic10471 = "../../assets/images/Result/10471.webp";
const pic10472 = "../../assets/images/Result/10472.webp";
const pic10473 = "../../assets/images/Result/10473.webp";
const pic10474 = "../../assets/images/Result/10474.webp";
const pic10475 = "../../assets/images/Result/10475.webp";
const pic10476 = "../../assets/images/Result/10476.webp";
const pic10477 = "../../assets/images/Result/10477.webp";
const pic10478 = "../../assets/images/Result/10478.webp";
const pic10479 = "../../assets/images/Result/10479.webp";
const pic10480 = "../../assets/images/Result/10480.webp";
const pic10481 = "../../assets/images/Result/10481.webp";
const pic10482 = "../../assets/images/Result/10482.webp";
const pic10483 = "../../assets/images/Result/10483.webp";
const pic10484 = "../../assets/images/Result/10484.webp";
const pic10485 = "../../assets/images/Result/10485.webp";
const pic10486 = "../../assets/images/Result/10486.webp";
const pic10487 = "../../assets/images/Result/10487.webp";
const pic10488 = "../../assets/images/Result/10488.webp";
const pic10489 = "../../assets/images/Result/10489.webp";
const pic10490 = "../../assets/images/Result/10490.webp";
const pic10491 = "../../assets/images/Result/10491.webp";
const pic10492 = "../../assets/images/Result/10492.webp";
const pic10493 = "../../assets/images/Result/10493.webp";
const pic10494 = "../../assets/images/Result/10494.webp";
const pic10495 = "../../assets/images/Result/10495.webp";
const pic10496 = "../../assets/images/Result/10496.webp";
const pic10497 = "../../assets/images/Result/10497.webp";
const pic10498 = "../../assets/images/Result/10498.webp";
const pic10499 = "../../assets/images/Result/10499.webp";
const pic10500 = "../../assets/images/Result/10500.webp";
const pic10501 = "../../assets/images/Result/10501.webp";
const pic10502 = "../../assets/images/Result/10502.webp";
const pic10503 = "../../assets/images/Result/10503.webp";
const pic10504 = "../../assets/images/Result/10504.webp";
const pic10505 = "../../assets/images/Result/10505.webp";
const pic10506 = "../../assets/images/Result/10506.webp";
const pic10507 = "../../assets/images/Result/10507.webp";
const pic10508 = "../../assets/images/Result/10508.webp";
const pic10509 = "../../assets/images/Result/10509.webp";
const pic10510 = "../../assets/images/Result/10510.webp";
const pic10511 = "../../assets/images/Result/10511.webp";
const pic10512 = "../../assets/images/Result/10512.webp";
const pic10513 = "../../assets/images/Result/10513.webp";
const pic10514 = "../../assets/images/Result/10514.webp";
const pic10515 = "../../assets/images/Result/10515.webp";
const pic10516 = "../../assets/images/Result/10516.webp";
const pic10517 = "../../assets/images/Result/10517.webp";
const pic10518 = "../../assets/images/Result/10518.webp";
const pic10519 = "../../assets/images/Result/10519.webp";
const pic10520 = "../../assets/images/Result/10520.webp";
const pic10521 = "../../assets/images/Result/10521.webp";
const pic10522 = "../../assets/images/Result/10522.webp";
const pic10523 = "../../assets/images/Result/10523.webp";
const pic10524 = "../../assets/images/Result/10524.webp";
const pic10525 = "../../assets/images/Result/10525.webp";
const pic10526 = "../../assets/images/Result/10526.webp";
const pic10527 = "../../assets/images/Result/10527.webp";
const pic10528 = "../../assets/images/Result/10528.webp";
const pic10529 = "../../assets/images/Result/10529.webp";
const pic10530 = "../../assets/images/Result/10530.webp";
const pic10531 = "../../assets/images/Result/10531.webp";
const pic10532 = "../../assets/images/Result/10532.webp";
const pic10533 = "../../assets/images/Result/10533.webp";
const pic10534 = "../../assets/images/Result/10534.webp";
const pic10535 = "../../assets/images/Result/10535.webp";
const pic10536 = "../../assets/images/Result/10536.webp";
const pic10537 = "../../assets/images/Result/10537.webp";
const pic10538 = "../../assets/images/Result/10538.webp";
const pic10539 = "../../assets/images/Result/10539.webp";
const pic10540 = "../../assets/images/Result/10540.webp";
const pic10541 = "../../assets/images/Result/10541.webp";
const pic10542 = "../../assets/images/Result/10542.webp";
const pic10543 = "../../assets/images/Result/10543.webp";
const pic10544 = "../../assets/images/Result/10544.webp";
const pic10545 = "../../assets/images/Result/10545.webp";
const pic10546 = "../../assets/images/Result/10546.webp";
const pic10547 = "../../assets/images/Result/10547.webp";
const pic10548 = "../../assets/images/Result/10548.webp";
const pic10549 = "../../assets/images/Result/10549.webp";
const pic10550 = "../../assets/images/Result/10550.webp";
const pic10551 = "../../assets/images/Result/10551.webp";
const pic10552 = "../../assets/images/Result/10552.webp";
const pic10553 = "../../assets/images/Result/10553.webp";
const pic10554 = "../../assets/images/Result/10554.webp";
const pic10555 = "../../assets/images/Result/10555.webp";
const pic10556 = "../../assets/images/Result/10556.webp";
const pic10557 = "../../assets/images/Result/10557.webp";
const pic10558 = "../../assets/images/Result/10558.webp";
const pic10559 = "../../assets/images/Result/10559.webp";
const pic10560 = "../../assets/images/Result/10560.webp";
const pic10561 = "../../assets/images/Result/10561.webp";
const pic10562 = "../../assets/images/Result/10562.webp";
const pic10563 = "../../assets/images/Result/10563.webp";
const pic10564 = "../../assets/images/Result/10564.webp";
const pic10565 = "../../assets/images/Result/10565.webp";
const pic10566 = "../../assets/images/Result/10566.webp";
const pic10567 = "../../assets/images/Result/10567.webp";
const pic10568 = "../../assets/images/Result/10568.webp";
const pic10569 = "../../assets/images/Result/10569.webp";
const pic10570 = "../../assets/images/Result/10570.webp";
const pic10571 = "../../assets/images/Result/10571.webp";
const pic10572 = "../../assets/images/Result/10572.webp";
const pic10573 = "../../assets/images/Result/10573.webp";
const pic10574 = "../../assets/images/Result/10574.webp";
const pic10575 = "../../assets/images/Result/10575.webp";
const pic10576 = "../../assets/images/Result/10576.webp";
const pic10577 = "../../assets/images/Result/10577.webp";
const pic10578 = "../../assets/images/Result/10578.webp";
const pic10579 = "../../assets/images/Result/10579.webp";
const pic10580 = "../../assets/images/Result/10580.webp";
const pic10581 = "../../assets/images/Result/10581.webp";
const pic10582 = "../../assets/images/Result/10582.webp";
const pic10583 = "../../assets/images/Result/10583.webp";
const pic10584 = "../../assets/images/Result/10584.webp";
const pic10585 = "../../assets/images/Result/10585.webp";
const pic10586 = "../../assets/images/Result/10586.webp";
const pic10587 = "../../assets/images/Result/10587.webp";
const pic10588 = "../../assets/images/Result/10588.webp";
const pic10589 = "../../assets/images/Result/10589.webp";
const pic10590 = "../../assets/images/Result/10590.webp";
const pic10591 = "../../assets/images/Result/10591.webp";
const pic10592 = "../../assets/images/Result/10592.webp";
const pic10593 = "../../assets/images/Result/10593.webp";
const pic10594 = "../../assets/images/Result/10594.webp";
const pic10595 = "../../assets/images/Result/10595.webp";
const pic10596 = "../../assets/images/Result/10596.webp";
const pic10597 = "../../assets/images/Result/10597.webp";
const pic10598 = "../../assets/images/Result/10598.webp";
const pic10599 = "../../assets/images/Result/10599.webp";
const pic10600 = "../../assets/images/Result/10600.webp";
const pic10601 = "../../assets/images/Result/10601.webp";
const pic10602 = "../../assets/images/Result/10602.webp";
const pic10603 = "../../assets/images/Result/10603.webp";
const pic10604 = "../../assets/images/Result/10604.webp";
const pic10605 = "../../assets/images/Result/10605.webp";
const pic10606 = "../../assets/images/Result/10606.webp";
const pic10607 = "../../assets/images/Result/10607.webp";
const pic10608 = "../../assets/images/Result/10608.webp";
const pic10609 = "../../assets/images/Result/10609.webp";
const pic10610 = "../../assets/images/Result/10610.webp";
const pic10611 = "../../assets/images/Result/10611.webp";
const pic10612 = "../../assets/images/Result/10612.webp";
const pic10613 = "../../assets/images/Result/10613.webp";
const pic10614 = "../../assets/images/Result/10614.webp";
const pic10615 = "../../assets/images/Result/10615.webp";
const pic10616 = "../../assets/images/Result/10616.webp";
const pic10617 = "../../assets/images/Result/10617.webp";
const pic10618 = "../../assets/images/Result/10618.webp";
const pic10619 = "../../assets/images/Result/10619.webp";
const pic10620 = "../../assets/images/Result/10620.webp";
const pic10621 = "../../assets/images/Result/10621.webp";
const pic10622 = "../../assets/images/Result/10622.webp";
const pic10623 = "../../assets/images/Result/10623.webp";
const pic10624 = "../../assets/images/Result/10624.webp";
const pic10625 = "../../assets/images/Result/10625.webp";
const pic10626 = "../../assets/images/Result/10626.webp";
const pic10627 = "../../assets/images/Result/10627.webp";
const pic10628 = "../../assets/images/Result/10628.webp";
const pic10629 = "../../assets/images/Result/10629.webp";
const pic10630 = "../../assets/images/Result/10630.webp";
const pic10631 = "../../assets/images/Result/10631.webp";
const pic10632 = "../../assets/images/Result/10632.webp";
const pic10633 = "../../assets/images/Result/10633.webp";
const pic10634 = "../../assets/images/Result/10634.webp";
const pic10635 = "../../assets/images/Result/10635.webp";
const pic10636 = "../../assets/images/Result/10636.webp";
const pic10637 = "../../assets/images/Result/10637.webp";
const pic10638 = "../../assets/images/Result/10638.webp";
const pic10639 = "../../assets/images/Result/10639.webp";
const pic10640 = "../../assets/images/Result/10640.webp";
const pic10641 = "../../assets/images/Result/10641.webp";
const pic10642 = "../../assets/images/Result/10642.webp";
const pic10644 = "../../assets/images/Result/10644.webp";
const pic10645 = "../../assets/images/Result/10645.webp";
const pic10646 = "../../assets/images/Result/10646.webp";
const pic10647 = "../../assets/images/Result/10647.webp";
const pic10648 = "../../assets/images/Result/10648.webp";
const pic10649 = "../../assets/images/Result/10649.webp";
const pic10650 = "../../assets/images/Result/10650.webp";
const pic10651 = "../../assets/images/Result/10651.webp";
const pic10652 = "../../assets/images/Result/10652.webp";
const pic10653 = "../../assets/images/Result/10653.webp";
const pic10654 = "../../assets/images/Result/10654.webp";
const pic10655 = "../../assets/images/Result/10655.webp";
const pic10656 = "../../assets/images/Result/10656.webp";
const pic10657 = "../../assets/images/Result/10657.webp";
const pic10658 = "../../assets/images/Result/10658.webp";
const pic10659 = "../../assets/images/Result/10659.webp";
const pic10660 = "../../assets/images/Result/10660.webp";
const pic10661 = "../../assets/images/Result/10661.webp";
const pic10662 = "../../assets/images/Result/10662.webp";
const pic10663 = "../../assets/images/Result/10663.webp";
const pic10664 = "../../assets/images/Result/10664.webp";
const pic10666 = "../../assets/images/Result/10666.webp";
const pic10667 = "../../assets/images/Result/10667.webp";
const pic10668 = "../../assets/images/Result/10668.webp";
const pic10669 = "../../assets/images/Result/10669.webp";
const pic10670 = "../../assets/images/Result/10670.webp";
const pic10671 = "../../assets/images/Result/10671.webp";
const pic10672 = "../../assets/images/Result/10672.webp";
const pic10673 = "../../assets/images/Result/10673.webp";
const pic10674 = "../../assets/images/Result/10674.webp";
const pic10675 = "../../assets/images/Result/10675.webp";
const pic10676 = "../../assets/images/Result/10676.webp";
const pic10677 = "../../assets/images/Result/10677.webp";
const pic10678 = "../../assets/images/Result/10678.webp";
const pic10679 = "../../assets/images/Result/10679.webp";
const pic10680 = "../../assets/images/Result/10680.webp";
const pic10681 = "../../assets/images/Result/10681.webp";
const pic10682 = "../../assets/images/Result/10682.webp";
const pic10683 = "../../assets/images/Result/10683.webp";
const pic10684 = "../../assets/images/Result/10684.webp";
const pic10685 = "../../assets/images/Result/10685.webp";
const pic10686 = "../../assets/images/Result/10686.webp";
const pic10687 = "../../assets/images/Result/10687.webp";
const pic10688 = "../../assets/images/Result/10688.webp";
const pic10689 = "../../assets/images/Result/10689.webp";
const pic10690 = "../../assets/images/Result/10690.webp";
const pic10691 = "../../assets/images/Result/10691.webp";
const pic10692 = "../../assets/images/Result/10692.webp";
const pic10693 = "../../assets/images/Result/10693.webp";
const pic10694 = "../../assets/images/Result/10694.webp";
const pic10695 = "../../assets/images/Result/10695.webp";
const pic10696 = "../../assets/images/Result/10696.webp";
const pic10697 = "../../assets/images/Result/10697.webp";
const pic10698 = "../../assets/images/Result/10698.webp";
const pic10699 = "../../assets/images/Result/10699.webp";
const pic10700 = "../../assets/images/Result/10700.webp";
const pic10701 = "../../assets/images/Result/10701.webp";
const pic10702 = "../../assets/images/Result/10702.webp";
const pic10703 = "../../assets/images/Result/10703.webp";
const pic10704 = "../../assets/images/Result/10704.webp";
const pic10705 = "../../assets/images/Result/10705.webp";
const pic10706 = "../../assets/images/Result/10706.webp";
const pic10707 = "../../assets/images/Result/10707.webp";
const pic10708 = "../../assets/images/Result/10708.webp";
const pic10709 = "../../assets/images/Result/10709.webp";
const pic10710 = "../../assets/images/Result/10710.webp";
const pic10711 = "../../assets/images/Result/10711.webp";
const pic10712 = "../../assets/images/Result/10712.webp";
const pic10713 = "../../assets/images/Result/10713.webp";
const pic10714 = "../../assets/images/Result/10714.webp";
const pic10715 = "../../assets/images/Result/10715.webp";
const pic10716 = "../../assets/images/Result/10716.webp";
const pic10717 = "../../assets/images/Result/10717.webp";
const pic10718 = "../../assets/images/Result/10718.webp";
const pic10719 = "../../assets/images/Result/10719.webp";
const pic10720 = "../../assets/images/Result/10720.webp";
const pic10721 = "../../assets/images/Result/10721.webp";
const pic10722 = "../../assets/images/Result/10722.webp";
const pic10723 = "../../assets/images/Result/10723.webp";
const pic10724 = "../../assets/images/Result/10724.webp";
const pic10725 = "../../assets/images/Result/10725.webp";
const pic10726 = "../../assets/images/Result/10726.webp";
const pic10727 = "../../assets/images/Result/10727.webp";
const pic10728 = "../../assets/images/Result/10728.webp";
const pic10729 = "../../assets/images/Result/10729.webp";
const pic10730 = "../../assets/images/Result/10730.webp";
const pic10731 = "../../assets/images/Result/10731.webp";
const pic10732 = "../../assets/images/Result/10732.webp";
const pic10733 = "../../assets/images/Result/10733.webp";
const pic10734 = "../../assets/images/Result/10734.webp";
const pic10735 = "../../assets/images/Result/10735.webp";
const pic10736 = "../../assets/images/Result/10736.webp";
const pic10737 = "../../assets/images/Result/10737.webp";
const pic10738 = "../../assets/images/Result/10738.webp";
const pic10739 = "../../assets/images/Result/10739.webp";
const pic10740 = "../../assets/images/Result/10740.webp";
const pic10741 = "../../assets/images/Result/10741.webp";
const pic10742 = "../../assets/images/Result/10742.webp";
const pic10743 = "../../assets/images/Result/10743.webp";
const pic10744 = "../../assets/images/Result/10744.webp";
const pic10745 = "../../assets/images/Result/10745.webp";
const pic10746 = "../../assets/images/Result/10746.webp";
const pic10747 = "../../assets/images/Result/10747.webp";
const pic10748 = "../../assets/images/Result/10748.webp";
const pic10749 = "../../assets/images/Result/10749.webp";
const pic10750 = "../../assets/images/Result/10750.webp";
const pic10751 = "../../assets/images/Result/10751.webp";
const pic10752 = "../../assets/images/Result/10752.webp";
const pic10753 = "../../assets/images/Result/10753.webp";
const pic10754 = "../../assets/images/Result/10754.webp";
const pic10755 = "../../assets/images/Result/10755.webp";
const pic10756 = "../../assets/images/Result/10756.webp";
const pic10757 = "../../assets/images/Result/10757.webp";
const pic10758 = "../../assets/images/Result/10758.webp";
const pic10759 = "../../assets/images/Result/10759.webp";
const pic10760 = "../../assets/images/Result/10760.webp";
const pic10762 = "../../assets/images/Result/10762.webp";
const pic10763 = "../../assets/images/Result/10763.webp";
const pic10764 = "../../assets/images/Result/10764.webp";
const pic10765 = "../../assets/images/Result/10765.webp";
const pic10766 = "../../assets/images/Result/10766.webp";
const pic10767 = "../../assets/images/Result/10767.webp";
const pic10768 = "../../assets/images/Result/10768.webp";
const pic10769 = "../../assets/images/Result/10769.webp";
const pic10770 = "../../assets/images/Result/10770.webp";
const pic10771 = "../../assets/images/Result/10771.webp";
const pic10772 = "../../assets/images/Result/10772.webp";
const pic10773 = "../../assets/images/Result/10773.webp";
const pic10774 = "../../assets/images/Result/10774.webp";
const pic10775 = "../../assets/images/Result/10775.webp";
const pic10776 = "../../assets/images/Result/10776.webp";
const pic10777 = "../../assets/images/Result/10777.webp";
const pic10778 = "../../assets/images/Result/10778.webp";
const pic10779 = "../../assets/images/Result/10779.webp";
const pic10780 = "../../assets/images/Result/10780.webp";
const pic10781 = "../../assets/images/Result/10781.webp";
const pic10782 = "../../assets/images/Result/10782.webp";
const pic10783 = "../../assets/images/Result/10783.webp";
const pic10784 = "../../assets/images/Result/10784.webp";
const pic10785 = "../../assets/images/Result/10785.webp";
const pic10786 = "../../assets/images/Result/10786.webp";
const pic10787 = "../../assets/images/Result/10787.webp";
const pic10788 = "../../assets/images/Result/10788.webp";
const pic10789 = "../../assets/images/Result/10789.webp";
const pic10790 = "../../assets/images/Result/10790.webp";
const pic10791 = "../../assets/images/Result/10791.webp";
const pic10792 = "../../assets/images/Result/10792.webp";
const pic10793 = "../../assets/images/Result/10793.webp";
const pic10794 = "../../assets/images/Result/10794.webp";
const pic10795 = "../../assets/images/Result/10795.webp";
const pic10796 = "../../assets/images/Result/10796.webp";
const pic10797 = "../../assets/images/Result/10797.webp";
const pic10798 = "../../assets/images/Result/10798.webp";
const pic10799 = "../../assets/images/Result/10799.webp";
const pic10800 = "../../assets/images/Result/10800.webp";
const pic10801 = "../../assets/images/Result/10801.webp";
const pic10802 = "../../assets/images/Result/10802.webp";
const pic10803 = "../../assets/images/Result/10803.webp";
const pic10804 = "../../assets/images/Result/10804.webp";
const pic10805 = "../../assets/images/Result/10805.webp";
const pic10806 = "../../assets/images/Result/10806.webp";
const pic10807 = "../../assets/images/Result/10807.webp";
const pic10808 = "../../assets/images/Result/10808.webp";
const pic10809 = "../../assets/images/Result/10809.webp";
const pic10810 = "../../assets/images/Result/10810.webp";
const pic10811 = "../../assets/images/Result/10811.webp";
const pic10812 = "../../assets/images/Result/10812.webp";
const pic10813 = "../../assets/images/Result/10813.webp";
const pic10814 = "../../assets/images/Result/10814.webp";
const pic10815 = "../../assets/images/Result/10815.webp";
const pic10816 = "../../assets/images/Result/10816.webp";
const pic10817 = "../../assets/images/Result/10817.webp";
const pic10818 = "../../assets/images/Result/10818.webp";
const pic10819 = "../../assets/images/Result/10819.webp";
const pic10820 = "../../assets/images/Result/10820.webp";
const pic10821 = "../../assets/images/Result/10821.webp";
const pic10822 = "../../assets/images/Result/10822.webp";
const pic10823 = "../../assets/images/Result/10823.webp";
const pic10824 = "../../assets/images/Result/10824.webp";
const pic10825 = "../../assets/images/Result/10825.webp";
const pic10826 = "../../assets/images/Result/10826.webp";
const pic10827 = "../../assets/images/Result/10827.webp";
const pic10828 = "../../assets/images/Result/10828.webp";
const pic10829 = "../../assets/images/Result/10829.webp";
const pic10830 = "../../assets/images/Result/10830.webp";
const pic10831 = "../../assets/images/Result/10831.webp";
const pic10832 = "../../assets/images/Result/10832.webp";
const pic10833 = "../../assets/images/Result/10833.webp";
const pic10834 = "../../assets/images/Result/10834.webp";
const pic10835 = "../../assets/images/Result/10835.webp";
const pic10836 = "../../assets/images/Result/10836.webp";
const pic10837 = "../../assets/images/Result/10837.webp";
const pic10838 = "../../assets/images/Result/10838.webp";
const pic10839 = "../../assets/images/Result/10839.webp";
const pic10840 = "../../assets/images/Result/10840.webp";
const pic10841 = "../../assets/images/Result/10841.webp";
const pic10842 = "../../assets/images/Result/10842.webp";
const pic10843 = "../../assets/images/Result/10843.webp";
const pic10844 = "../../assets/images/Result/10844.webp";
const pic10845 = "../../assets/images/Result/10845.webp";
const pic10846 = "../../assets/images/Result/10846.webp";
const pic10847 = "../../assets/images/Result/10847.webp";
const pic10848 = "../../assets/images/Result/10848.webp";
const pic10849 = "../../assets/images/Result/10849.webp";
const pic10850 = "../../assets/images/Result/10850.webp";
const pic10851 = "../../assets/images/Result/10851.webp";
const pic10852 = "../../assets/images/Result/10852.webp";
const pic10853 = "../../assets/images/Result/10853.webp";
const pic10854 = "../../assets/images/Result/10854.webp";
const pic10855 = "../../assets/images/Result/10855.webp";
const pic10856 = "../../assets/images/Result/10856.webp";
const pic10857 = "../../assets/images/Result/10857.webp";
const pic10858 = "../../assets/images/Result/10858.webp";
const pic10859 = "../../assets/images/Result/10859.webp";
const pic10860 = "../../assets/images/Result/10860.webp";
const pic10861 = "../../assets/images/Result/10861.webp";
const pic10862 = "../../assets/images/Result/10862.webp";
const pic10863 = "../../assets/images/Result/10863.webp";
const pic10864 = "../../assets/images/Result/10864.webp";
const pic10865 = "../../assets/images/Result/10865.webp";
const pic10866 = "../../assets/images/Result/10866.webp";
const pic10867 = "../../assets/images/Result/10867.webp";
const pic10868 = "../../assets/images/Result/10868.webp";
const pic10869 = "../../assets/images/Result/10869.webp";
const pic10870 = "../../assets/images/Result/10870.webp";
const pic10871 = "../../assets/images/Result/10871.webp";
const pic10872 = "../../assets/images/Result/10872.webp";
const pic10873 = "../../assets/images/Result/10873.webp";
const pic10874 = "../../assets/images/Result/10874.webp";
const pic10875 = "../../assets/images/Result/10875.webp";
const pic10876 = "../../assets/images/Result/10876.webp";
const pic10877 = "../../assets/images/Result/10877.webp";
const pic10878 = "../../assets/images/Result/10878.webp";
const pic10879 = "../../assets/images/Result/10879.webp";
const pic10880 = "../../assets/images/Result/10880.webp";
const pic10881 = "../../assets/images/Result/10881.webp";
const pic10882 = "../../assets/images/Result/10882.webp";
const pic10883 = "../../assets/images/Result/10883.webp";
const pic10884 = "../../assets/images/Result/10884.webp";
const pic10885 = "../../assets/images/Result/10885.webp";
const pic10886 = "../../assets/images/Result/10886.webp";
const pic10887 = "../../assets/images/Result/10887.webp";
const pic10888 = "../../assets/images/Result/10888.webp";
const pic10889 = "../../assets/images/Result/10889.webp";
const pic10890 = "../../assets/images/Result/10890.webp";
const pic10891 = "../../assets/images/Result/10891.webp";
const pic10892 = "../../assets/images/Result/10892.webp";
const pic10893 = "../../assets/images/Result/10893.webp";
const pic10894 = "../../assets/images/Result/10894.webp";
const pic10895 = "../../assets/images/Result/10895.webp";
const pic10896 = "../../assets/images/Result/10896.webp";
const pic10897 = "../../assets/images/Result/10897.webp";
const pic10898 = "../../assets/images/Result/10898.webp";
const pic10899 = "../../assets/images/Result/10899.webp";
const pic10900 = "../../assets/images/Result/10900.webp";
const pic10901 = "../../assets/images/Result/10901.webp";
const pic10902 = "../../assets/images/Result/10902.webp";
const pic10903 = "../../assets/images/Result/10903.webp";
const pic10904 = "../../assets/images/Result/10904.webp";
const pic10905 = "../../assets/images/Result/10905.webp";
const pic10906 = "../../assets/images/Result/10906.webp";
const pic10908 = "../../assets/images/Result/10908.webp";
const pic10909 = "../../assets/images/Result/10909.webp";
const pic10910 = "../../assets/images/Result/10910.webp";
const pic10911 = "../../assets/images/Result/10911.webp";
const pic10912 = "../../assets/images/Result/10912.webp";
const pic10913 = "../../assets/images/Result/10913.webp";
const pic10914 = "../../assets/images/Result/10914.webp";
const pic10915 = "../../assets/images/Result/10915.webp";
const pic10916 = "../../assets/images/Result/10916.webp";
const pic10917 = "../../assets/images/Result/10917.webp";
const pic10918 = "../../assets/images/Result/10918.webp";
const pic10919 = "../../assets/images/Result/10919.webp";
const pic10920 = "../../assets/images/Result/10920.webp";
const pic10921 = "../../assets/images/Result/10921.webp";
const pic10922 = "../../assets/images/Result/10922.webp";
const pic10923 = "../../assets/images/Result/10923.webp";
const pic10924 = "../../assets/images/Result/10924.webp";
const pic10925 = "../../assets/images/Result/10925.webp";
const pic10926 = "../../assets/images/Result/10926.webp";
const pic10927 = "../../assets/images/Result/10927.webp";
const pic10928 = "../../assets/images/Result/10928.webp";
const pic10929 = "../../assets/images/Result/10929.webp";
const pic10930 = "../../assets/images/Result/10930.webp";
const pic10931 = "../../assets/images/Result/10931.webp";
const pic10932 = "../../assets/images/Result/10932.webp";
const pic10933 = "../../assets/images/Result/10933.webp";
const pic10934 = "../../assets/images/Result/10934.webp";
const pic10935 = "../../assets/images/Result/10935.webp";
const pic10936 = "../../assets/images/Result/10936.webp";
const pic10937 = "../../assets/images/Result/10937.webp";
const pic10938 = "../../assets/images/Result/10938.webp";
const pic10939 = "../../assets/images/Result/10939.webp";
const pic10940 = "../../assets/images/Result/10940.webp";
const pic10941 = "../../assets/images/Result/10941.webp";
const pic10942 = "../../assets/images/Result/10942.webp";
const pic10943 = "../../assets/images/Result/10943.webp";
const pic10944 = "../../assets/images/Result/10944.webp";
const pic10945 = "../../assets/images/Result/10945.webp";
const pic10946 = "../../assets/images/Result/10946.webp";
const pic10947 = "../../assets/images/Result/10947.webp";
const pic10948 = "../../assets/images/Result/10948.webp";
const pic10949 = "../../assets/images/Result/10949.webp";
const pic10950 = "../../assets/images/Result/10950.webp";
const pic10951 = "../../assets/images/Result/10951.webp";
const pic10952 = "../../assets/images/Result/10952.webp";
const pic10953 = "../../assets/images/Result/10953.webp";
const pic10954 = "../../assets/images/Result/10954.webp";
const pic10955 = "../../assets/images/Result/10955.webp";
const pic10956 = "../../assets/images/Result/10956.webp";
const pic10957 = "../../assets/images/Result/10957.webp";
const pic10958 = "../../assets/images/Result/10958.webp";
const pic10959 = "../../assets/images/Result/10959.webp";
const pic10960 = "../../assets/images/Result/10960.webp";
const pic10961 = "../../assets/images/Result/10961.webp";
const pic10962 = "../../assets/images/Result/10962.webp";
const pic10963 = "../../assets/images/Result/10963.webp";
const pic10964 = "../../assets/images/Result/10964.webp";
const pic10965 = "../../assets/images/Result/10965.webp";
const pic10966 = "../../assets/images/Result/10966.webp";
const pic10967 = "../../assets/images/Result/10967.webp";
const pic10968 = "../../assets/images/Result/10968.webp";
const pic10969 = "../../assets/images/Result/10969.webp";
const pic10970 = "../../assets/images/Result/10970.webp";
const pic10971 = "../../assets/images/Result/10971.webp";
const pic10972 = "../../assets/images/Result/10972.webp";
const pic10973 = "../../assets/images/Result/10973.webp";
const pic10974 = "../../assets/images/Result/10974.webp";
const pic10975 = "../../assets/images/Result/10975.webp";
const pic10976 = "../../assets/images/Result/10976.webp";
const pic10977 = "../../assets/images/Result/10977.webp";
const pic10978 = "../../assets/images/Result/10978.webp";
const pic10979 = "../../assets/images/Result/10979.webp";
const pic10980 = "../../assets/images/Result/10980.webp";
const pic10981 = "../../assets/images/Result/10981.webp";
const pic10982 = "../../assets/images/Result/10982.webp";
const pic10983 = "../../assets/images/Result/10983.webp";
const pic10984 = "../../assets/images/Result/10984.webp";
const pic10985 = "../../assets/images/Result/10985.webp";
const pic10986 = "../../assets/images/Result/10986.webp";
const pic10987 = "../../assets/images/Result/10987.webp";
const pic10988 = "../../assets/images/Result/10988.webp";
const pic10989 = "../../assets/images/Result/10989.webp";
const pic10990 = "../../assets/images/Result/10990.webp";
const pic10991 = "../../assets/images/Result/10991.webp";
const pic10992 = "../../assets/images/Result/10992.webp";
const pic10993 = "../../assets/images/Result/10993.webp";
const pic10994 = "../../assets/images/Result/10994.webp";
const pic10995 = "../../assets/images/Result/10995.webp";
const pic10996 = "../../assets/images/Result/10996.webp";
const pic10997 = "../../assets/images/Result/10997.webp";
const pic10998 = "../../assets/images/Result/10998.webp";
const pic10999 = "../../assets/images/Result/10999.webp";
const pic11000 = "../../assets/images/Result/11000.webp";
const pic11001 = "../../assets/images/Result/11001.webp";
const pic11002 = "../../assets/images/Result/11002.webp";
const pic11003 = "../../assets/images/Result/11003.webp";
const pic11004 = "../../assets/images/Result/11004.webp";
const pic11005 = "../../assets/images/Result/11005.webp";
const pic11006 = "../../assets/images/Result/11006.webp";
const pic11007 = "../../assets/images/Result/11007.webp";
const pic11008 = "../../assets/images/Result/11008.webp";
const pic11009 = "../../assets/images/Result/11009.webp";

// 2017
const pich1 = "../../assets/images/Result/2017/1.webp";
const pich2 = "../../assets/images/Result/2017/2.webp";
const pich3 = "../../assets/images/Result/2017/3.webp";
const pich4 = "../../assets/images/Result/2017/4.webp";
const pich5 = "../../assets/images/Result/2017/5.webp";
const pich6 = "../../assets/images/Result/2017/6.webp";
const pich7 = "../../assets/images/Result/2017/7.webp";
const pich8 = "../../assets/images/Result/2017/8.webp";
const pich9 = "../../assets/images/Result/2017/9.webp";
const pich10 = "../../assets/images/Result/2017/10.webp";
const pich11 = "../../assets/images/Result/2017/11.webp";
const pich12 = "../../assets/images/Result/2017/12.webp";
const pich13 = "../../assets/images/Result/2017/13.webp";
const pich14 = "../../assets/images/Result/2017/14.webp";
const pich15 = "../../assets/images/Result/2017/15.webp";
const pich16 = "../../assets/images/Result/2017/16.webp";
const pich17 = "../../assets/images/Result/2017/17.webp";
const pich18 = "../../assets/images/Result/2017/18.webp";
const pich19 = "../../assets/images/Result/2017/19.webp";
const pich20 = "../../assets/images/Result/2017/20.webp";
const pich21 = "../../assets/images/Result/2017/21.webp";
const pich22 = "../../assets/images/Result/2017/22.webp";
const pich23 = "../../assets/images/Result/2017/23.webp";
const pich24 = "../../assets/images/Result/2017/24.webp";
const pich25 = "../../assets/images/Result/2017/25.webp";
const pich26 = "../../assets/images/Result/2017/26.webp";
const pich27 = "../../assets/images/Result/2017/27.webp";
const pich28 = "../../assets/images/Result/2017/28.webp";
const pich29 = "../../assets/images/Result/2017/29.webp";
const pich30 = "../../assets/images/Result/2017/30.webp";
const pich31 = "../../assets/images/Result/2017/31.webp";
const pich32 = "../../assets/images/Result/2017/32.webp";
const pich33 = "../../assets/images/Result/2017/33.webp";
const pich34 = "../../assets/images/Result/2017/34.webp";
const pich35 = "../../assets/images/Result/2017/35.webp";
const pich36 = "../../assets/images/Result/2017/36.webp";
const pich37 = "../../assets/images/Result/2017/37.webp";
const pich38 = "../../assets/images/Result/2017/38.webp";
const pich39 = "../../assets/images/Result/2017/39.webp";
const pich40 = "../../assets/images/Result/2017/40.webp";
const pich41 = "../../assets/images/Result/2017/41.webp";
const pich42 = "../../assets/images/Result/2017/42.webp";
const pich43 = "../../assets/images/Result/2017/43.webp";
const pich44 = "../../assets/images/Result/2017/44.webp";
const pich45 = "../../assets/images/Result/2017/45.webp";
const pich46 = "../../assets/images/Result/2017/46.webp";
const pich47 = "../../assets/images/Result/2017/47.webp";
const pich48 = "../../assets/images/Result/2017/48.webp";
const pich49 = "../../assets/images/Result/2017/49.webp";
const pich50 = "../../assets/images/Result/2017/50.webp";
const pich51 = "../../assets/images/Result/2017/51.webp";
const pich52 = "../../assets/images/Result/2017/52.webp";
const pich53 = "../../assets/images/Result/2017/53.webp";
const pich54 = "../../assets/images/Result/2017/54.webp";
const pich55 = "../../assets/images/Result/2017/55.webp";
const pich56 = "../../assets/images/Result/2017/56.webp";
const pich57 = "../../assets/images/Result/2017/57.webp";
const pich58 = "../../assets/images/Result/2017/58.webp";
const pich59 = "../../assets/images/Result/2017/59.webp";
const pich60 = "../../assets/images/Result/2017/60.webp";
const pich61 = "../../assets/images/Result/2017/61.webp";
const pich62 = "../../assets/images/Result/2017/62.webp";
const pich63 = "../../assets/images/Result/2017/63.webp";
const pich64 = "../../assets/images/Result/2017/64.webp";
const pich65 = "../../assets/images/Result/2017/65.webp";
const pich66 = "../../assets/images/Result/2017/66.webp";
const pich67 = "../../assets/images/Result/2017/67.webp";
const pich68 = "../../assets/images/Result/2017/68.webp";
const pich69 = "../../assets/images/Result/2017/69.webp";
const pich70 = "../../assets/images/Result/2017/70.webp";
const pich71 = "../../assets/images/Result/2017/71.webp";
const pich72 = "../../assets/images/Result/2017/72.webp";
const pich73 = "../../assets/images/Result/2017/73.webp";
const pich74 = "../../assets/images/Result/2017/74.webp";
const pich75 = "../../assets/images/Result/2017/75.webp";
const pich76 = "../../assets/images/Result/2017/76.webp";
const pich77 = "../../assets/images/Result/2017/77.webp";
const pich78 = "../../assets/images/Result/2017/78.webp";
const pich79 = "../../assets/images/Result/2017/79.webp";
const pich80 = "../../assets/images/Result/2017/80.webp";
const pich81 = "../../assets/images/Result/2017/81.webp";
const pich82 = "../../assets/images/Result/2017/82.webp";
const pich83 = "../../assets/images/Result/2017/83.webp";
const pich84 = "../../assets/images/Result/2017/84.webp";

// IFS2017
const pici1 = "../../assets/images/Result/IFS 2017/1.webp";
const pici2 = "../../assets/images/Result/IFS 2017/2.webp";
const pici3 = "../../assets/images/Result/IFS 2017/3.webp";
const pici4 = "../../assets/images/Result/IFS 2017/4.webp";
const pici5 = "../../assets/images/Result/IFS 2017/5.webp";
const pici6 = "../../assets/images/Result/IFS 2017/6.webp";
const pici7 = "../../assets/images/Result/IFS 2017/7.webp";
const pici8 = "../../assets/images/Result/IFS 2017/8.webp";
const pici9 = "../../assets/images/Result/IFS 2017/9.webp";
const pici10 = "../../assets/images/Result/IFS 2017/10.webp";
const pici11 = "../../assets/images/Result/IFS 2017/11.webp";
const pici12 = "../../assets/images/Result/IFS 2017/12.webp";
const pici13 = "../../assets/images/Result/IFS 2017/13.webp";
const pici14 = "../../assets/images/Result/IFS 2017/14.webp";
const pici15 = "../../assets/images/Result/IFS 2017/15.webp";
const pici16 = "../../assets/images/Result/IFS 2017/16.webp";
const pici17 = "../../assets/images/Result/IFS 2017/17.webp";
const pici18 = "../../assets/images/Result/IFS 2017/18.webp";
const pici19 = "../../assets/images/Result/IFS 2017/19.webp";
const pici20 = "../../assets/images/Result/IFS 2017/20.webp";

// 2016
const picj1 = "../../assets/images/Result/2016/1.webp";
const picj2 = "../../assets/images/Result/2016/2.webp";
const picj3 = "../../assets/images/Result/2016/3.webp";
const picj4 = "../../assets/images/Result/2016/4.webp";
const picj5 = "../../assets/images/Result/2016/5.webp";
const picj6 = "../../assets/images/Result/2016/6.webp";
const picj7 = "../../assets/images/Result/2016/7.webp";
const picj8 = "../../assets/images/Result/2016/8.webp";
const picj9 = "../../assets/images/Result/2016/9.webp";
const picj10 = "../../assets/images/Result/2016/10.webp";
const picj11 = "../../assets/images/Result/2016/11.webp";
const picj12 = "../../assets/images/Result/2016/12.webp";
const picj13 = "../../assets/images/Result/2016/13.webp";
const picj14 = "../../assets/images/Result/2016/14.webp";
const picj15 = "../../assets/images/Result/2016/15.webp";
const picj16 = "../../assets/images/Result/2016/16.webp";
const picj17 = "../../assets/images/Result/2016/17.webp";
const picj18 = "../../assets/images/Result/2016/18.webp";
const picj19 = "../../assets/images/Result/2016/19.webp";
const picj20 = "../../assets/images/Result/2016/20.webp";
const picj21 = "../../assets/images/Result/2016/21.webp";
const picj22 = "../../assets/images/Result/2016/22.webp";
const picj23 = "../../assets/images/Result/2016/23.webp";
const picj24 = "../../assets/images/Result/2016/24.webp";
const picj25 = "../../assets/images/Result/2016/25.webp";
const picj26 = "../../assets/images/Result/2016/26.webp";
const picj27 = "../../assets/images/Result/2016/27.webp";
const picj28 = "../../assets/images/Result/2016/28.webp";
const picj29 = "../../assets/images/Result/2016/29.webp";
const picj30 = "../../assets/images/Result/2016/30.webp";
const picj31 = "../../assets/images/Result/2016/31.webp";
const picj32 = "../../assets/images/Result/2016/32.webp";
const picj33 = "../../assets/images/Result/2016/33.webp";
const picj34 = "../../assets/images/Result/2016/34.webp";
const picj35 = "../../assets/images/Result/2016/35.webp";
const picj36 = "../../assets/images/Result/2016/36.webp";
const picj37 = "../../assets/images/Result/2016/37.webp";
const picj38 = "../../assets/images/Result/2016/38.webp";
const picj39 = "../../assets/images/Result/2016/39.webp";
const picj40 = "../../assets/images/Result/2016/40.webp";
const picj41 = "../../assets/images/Result/2016/41.webp";
const picj42 = "../../assets/images/Result/2016/42.webp";
const picj43 = "../../assets/images/Result/2016/43.webp";
const picj44 = "../../assets/images/Result/2016/44.webp";
const picj45 = "../../assets/images/Result/2016/45.webp";
const picj46 = "../../assets/images/Result/2016/46.webp";
const picj47 = "../../assets/images/Result/2016/47.webp";
const picj48 = "../../assets/images/Result/2016/48.webp";
const picj49 = "../../assets/images/Result/2016/49.webp";
const picj50 = "../../assets/images/Result/2016/50.webp";
const picj51 = "../../assets/images/Result/2016/51.webp";
const picj52 = "../../assets/images/Result/2016/52.webp";
const picj53 = "../../assets/images/Result/2016/53.webp";
const picj54 = "../../assets/images/Result/2016/54.webp";
const picj55 = "../../assets/images/Result/2016/55.webp";
const picj56 = "../../assets/images/Result/2016/56.webp";
const picj57 = "../../assets/images/Result/2016/57.webp";
const picj58 = "../../assets/images/Result/2016/58.webp";
const picj59 = "../../assets/images/Result/2016/59.webp";
const picj60 = "../../assets/images/Result/2016/60.webp";
const picj61 = "../../assets/images/Result/2016/61.webp";
const picj62 = "../../assets/images/Result/2016/62.webp";
const picj63 = "../../assets/images/Result/2016/63.webp";
const picj64 = "../../assets/images/Result/2016/64.webp";
const picj65 = "../../assets/images/Result/2016/65.webp";
const picj66 = "../../assets/images/Result/2016/66.webp";
const picj67 = "../../assets/images/Result/2016/67.webp";
const picj68 = "../../assets/images/Result/2016/68.webp";
const picj69 = "../../assets/images/Result/2016/69.webp";
const picj70 = "../../assets/images/Result/2016/70.webp";
const picj71 = "../../assets/images/Result/2016/71.webp";
const picj72 = "../../assets/images/Result/2016/72.webp";
const picj73 = "../../assets/images/Result/2016/73.webp";
const picj74 = "../../assets/images/Result/2016/74.webp";
const picj75 = "../../assets/images/Result/2016/75.webp";
const picj76 = "../../assets/images/Result/2016/76.webp";
const picj77 = "../../assets/images/Result/2016/77.webp";
const picj78 = "../../assets/images/Result/2016/78.webp";
const picj79 = "../../assets/images/Result/2016/79.webp";
const picj80 = "../../assets/images/Result/2016/80.webp";
const picj81 = "../../assets/images/Result/2016/81.webp";
const picj82 = "../../assets/images/Result/2016/82.webp";
const picj83 = "../../assets/images/Result/2016/83.webp";
const picj84 = "../../assets/images/Result/2016/84.webp";
const picj85 = "../../assets/images/Result/2016/85.webp";
const picj86 = "../../assets/images/Result/2016/86.webp";
const picj87 = "../../assets/images/Result/2016/87.webp";
const picj88 = "../../assets/images/Result/2016/88.webp";
const picj89 = "../../assets/images/Result/2016/89.webp";
const picj90 = "../../assets/images/Result/2016/90.webp";
const picj91 = "../../assets/images/Result/2016/91.webp";
const picj92 = "../../assets/images/Result/2016/92.webp";
const picj93 = "../../assets/images/Result/2016/93.webp";
const picj94 = "../../assets/images/Result/2016/94.webp";
const picj95 = "../../assets/images/Result/2016/95.webp";
const picj96 = "../../assets/images/Result/2016/96.webp";
const picj97 = "../../assets/images/Result/2016/97.webp";
const picj98 = "../../assets/images/Result/2016/98.webp";
const picj99 = "../../assets/images/Result/2016/99.webp";
const picj100 = "../../assets/images/Result/2016/100.webp";
const picj101 = "../../assets/images/Result/2016/101.webp";
const picj102 = "../../assets/images/Result/2016/102.webp";
const picj103 = "../../assets/images/Result/2016/103.webp";
const picj104 = "../../assets/images/Result/2016/104.webp";

// IFS2016
const pick1 = "../../assets/images/Result/IFS 2016/1.webp";
const pick2 = "../../assets/images/Result/IFS 2016/2.webp";
const pick3 = "../../assets/images/Result/IFS 2016/3.webp";
const pick4 = "../../assets/images/Result/IFS 2016/4.webp";
const pick5 = "../../assets/images/Result/IFS 2016/5.webp";
const pick6 = "../../assets/images/Result/IFS 2016/6.webp";
const pick7 = "../../assets/images/Result/IFS 2016/7.webp";
const pick8 = "../../assets/images/Result/IFS 2016/8.webp";
const pick9 = "../../assets/images/Result/IFS 2016/9.webp";
const pick10 = "../../assets/images/Result/IFS 2016/10.webp";
const pick11 = "../../assets/images/Result/IFS 2016/11.webp";

// 2015
const pic1 = "../../assets/images/Result/1.webp";
const pic2 = "../../assets/images/Result/2.webp";
const pic3 = "../../assets/images/Result/3.webp";
const pic4 = "../../assets/images/Result/4.webp";
const pic5 = "../../assets/images/Result/5.webp";
const pic6 = "../../assets/images/Result/6.webp";
const pic7 = "../../assets/images/Result/7.webp";
const pic8 = "../../assets/images/Result/8.webp";
const pic9 = "../../assets/images/Result/9.webp";
const pic10 = "../../assets/images/Result/10.webp";
const pic11 = "../../assets/images/Result/11.webp";
const pic12 = "../../assets/images/Result/12.webp";
const pic13 = "../../assets/images/Result/13.webp";
const pic14 = "../../assets/images/Result/14.webp";
const pic15 = "../../assets/images/Result/15.webp";
const pic16 = "../../assets/images/Result/16.webp";
const pic17 = "../../assets/images/Result/17.webp";
const pic18 = "../../assets/images/Result/18.webp";
const pic19 = "../../assets/images/Result/19.webp";
const pic20 = "../../assets/images/Result/20.webp";
const pic21 = "../../assets/images/Result/21.webp";
const pic22 = "../../assets/images/Result/22.webp";
const pic23 = "../../assets/images/Result/23.webp";
const pic24 = "../../assets/images/Result/24.webp";
const pic25 = "../../assets/images/Result/25.webp";
const pic26 = "../../assets/images/Result/26.webp";
const pic27 = "../../assets/images/Result/27.webp";
const pic28 = "../../assets/images/Result/28.webp";
const pic29 = "../../assets/images/Result/29.webp";
const pic30 = "../../assets/images/Result/30.webp";
const pic31 = "../../assets/images/Result/31.webp";
const pic32 = "../../assets/images/Result/32.webp";
const pic33 = "../../assets/images/Result/33.webp";
const pic34 = "../../assets/images/Result/34.webp";
const pic35 = "../../assets/images/Result/35.webp";
const pic36 = "../../assets/images/Result/36.webp";
const pic37 = "../../assets/images/Result/37.webp";
const pic38 = "../../assets/images/Result/38.webp";
const pic39 = "../../assets/images/Result/39.webp";
const pic40 = "../../assets/images/Result/40.webp";
const pic41 = "../../assets/images/Result/41.webp";
const pic42 = "../../assets/images/Result/42.webp";
const pic43 = "../../assets/images/Result/43.webp";
const pic44 = "../../assets/images/Result/44.webp";
const pic45 = "../../assets/images/Result/45.webp";
const pic46 = "../../assets/images/Result/46.webp";
const pic47 = "../../assets/images/Result/47.webp";
const pic48 = "../../assets/images/Result/48.webp";
const pic49 = "../../assets/images/Result/49.webp";
const pic50 = "../../assets/images/Result/50.webp";
const pic51 = "../../assets/images/Result/51.webp";
const pic52 = "../../assets/images/Result/52.webp";
const pic53 = "../../assets/images/Result/53.webp";
const pic54 = "../../assets/images/Result/54.webp";
const pic55 = "../../assets/images/Result/55.webp";
const pic56 = "../../assets/images/Result/56.webp";
const pic57 = "../../assets/images/Result/57.webp";
const pic58 = "../../assets/images/Result/58.webp";
const pic59 = "../../assets/images/Result/59.webp";
const pic60 = "../../assets/images/Result/60.webp";

// IFS2015
const picg1 = "../../assets/images/Result/IFS 2015/1.webp";
const picg2 = "../../assets/images/Result/IFS 2015/2.webp";
const picg3 = "../../assets/images/Result/IFS 2015/3.webp";
const picg4 = "../../assets/images/Result/IFS 2015/4.webp";
const picg5 = "../../assets/images/Result/IFS 2015/5.webp";
const picg6 = "../../assets/images/Result/IFS 2015/6.webp";
const picg7 = "../../assets/images/Result/IFS 2015/7.webp";
const picg8 = "../../assets/images/Result/IFS 2015/8.webp";

// 2014
const pics1 = "../../assets/images/Result/2014/1.webp";
const pics2 = "../../assets/images/Result/2014/2.webp";
const pics3 = "../../assets/images/Result/2014/3.webp";
const pics4 = "../../assets/images/Result/2014/4.webp";
const pics5 = "../../assets/images/Result/2014/5.webp";
const pics6 = "../../assets/images/Result/2014/6.webp";
const pics7 = "../../assets/images/Result/2014/7.webp";
const pics8 = "../../assets/images/Result/2014/8.webp";
const pics9 = "../../assets/images/Result/2014/9.webp";
const pics10 = "../../assets/images/Result/2014/10.webp";
const pics11 = "../../assets/images/Result/2014/11.webp";
const pics12 = "../../assets/images/Result/2014/12.webp";
const pics13 = "../../assets/images/Result/2014/13.webp";
const pics14 = "../../assets/images/Result/2014/14.webp";
const pics15 = "../../assets/images/Result/2014/15.webp";
const pics16 = "../../assets/images/Result/2014/16.webp";
const pics17 = "../../assets/images/Result/2014/17.webp";
const pics18 = "../../assets/images/Result/2014/18.webp";
const pics19 = "../../assets/images/Result/2014/19.webp";
const pics20 = "../../assets/images/Result/2014/20.webp";
const pics21 = "../../assets/images/Result/2014/21.webp";
const pics22 = "../../assets/images/Result/2014/22.webp";
const pics23 = "../../assets/images/Result/2014/23.webp";
const pics24 = "../../assets/images/Result/2014/24.webp";
const pics25 = "../../assets/images/Result/2014/25.webp";
const pics26 = "../../assets/images/Result/2014/26.webp";
const pics27 = "../../assets/images/Result/2014/27.webp";
const pics28 = "../../assets/images/Result/2014/28.webp";
const pics29 = "../../assets/images/Result/2014/29.webp";
const pics30 = "../../assets/images/Result/2014/30.webp";
const pics31 = "../../assets/images/Result/2014/31.webp";
const pics32 = "../../assets/images/Result/2014/32.webp";
const pics34 = "../../assets/images/Result/2014/34.webp";
const pics35 = "../../assets/images/Result/2014/35.webp";
const pics36 = "../../assets/images/Result/2014/36.webp";
const pics37 = "../../assets/images/Result/2014/37.webp";
const pics38 = "../../assets/images/Result/2014/38.webp";
const pics39 = "../../assets/images/Result/2014/39.webp";
const pics40 = "../../assets/images/Result/2014/40.webp";
const pics41 = "../../assets/images/Result/2014/41.webp";
const pics42 = "../../assets/images/Result/2014/42.webp";
const pics43 = "../../assets/images/Result/2014/43.webp";
const pics44 = "../../assets/images/Result/2014/44.webp";
const pics45 = "../../assets/images/Result/2014/45.webp";
const pics46 = "../../assets/images/Result/2014/46.webp";
const pics47 = "../../assets/images/Result/2014/47.webp";
const pics48 = "../../assets/images/Result/2014/48.webp";
const pics49 = "../../assets/images/Result/2014/49.webp";
const pics50 = "../../assets/images/Result/2014/50.webp";
const pics51 = "../../assets/images/Result/2014/51.webp";
const pics52 = "../../assets/images/Result/2014/52.webp";
const pics53 = "../../assets/images/Result/2014/53.webp";
const pics54 = "../../assets/images/Result/2014/54.webp";
const pics55 = "../../assets/images/Result/2014/55.webp";
const pics57 = "../../assets/images/Result/2014/57.webp";
const pics58 = "../../assets/images/Result/2014/58.webp";
const pics59 = "../../assets/images/Result/2014/59.webp";
const pics60 = "../../assets/images/Result/2014/60.webp";
const pics61 = "../../assets/images/Result/2014/61.webp";
const pics62 = "../../assets/images/Result/2014/62.webp";
const pics63 = "../../assets/images/Result/2014/63.webp";
const pics64 = "../../assets/images/Result/2014/64.webp";
const pics65 = "../../assets/images/Result/2014/65.webp";
const pics66 = "../../assets/images/Result/2014/66.webp";
const pics67 = "../../assets/images/Result/2014/67.webp";
const pics68 = "../../assets/images/Result/2014/68.webp";
const pics69 = "../../assets/images/Result/2014/69.webp";
const pics70 = "../../assets/images/Result/2014/70.webp";
const pics71 = "../../assets/images/Result/2014/71.webp";
const pics72 = "../../assets/images/Result/2014/72.webp";
const pics73 = "../../assets/images/Result/2014/73.webp";
const pics74 = "../../assets/images/Result/2014/74.webp";
const pics75 = "../../assets/images/Result/2014/75.webp";
const pics76 = "../../assets/images/Result/2014/76.webp";
const pics77 = "../../assets/images/Result/2014/77.webp";
const pics78 = "../../assets/images/Result/2014/78.webp";
const pics79 = "../../assets/images/Result/2014/79.webp";
const pics80 = "../../assets/images/Result/2014/80.webp";
const pics81 = "../../assets/images/Result/2014/81.webp";
const pics82 = "../../assets/images/Result/2014/82.webp";
const pics83 = "../../assets/images/Result/2014/83.webp";
const pics84 = "../../assets/images/Result/2014/84.webp";
const pics85 = "../../assets/images/Result/2014/85.webp";
const pics86 = "../../assets/images/Result/2014/86.webp";
const pics87 = "../../assets/images/Result/2014/87.webp";
const pics88 = "../../assets/images/Result/2014/88.webp";
const pics89 = "../../assets/images/Result/2014/89.webp";
const pics91 = "../../assets/images/Result/2014/91.webp";
const pics92 = "../../assets/images/Result/2014/92.webp";
const pics93 = "../../assets/images/Result/2014/93.webp";
const pics94 = "../../assets/images/Result/2014/94.webp";
const pics95 = "../../assets/images/Result/2014/95.webp";
const pics96 = "../../assets/images/Result/2014/96.webp";
const pics98 = "../../assets/images/Result/2014/98.webp";
const pics99 = "../../assets/images/Result/2014/99.webp";
const pics100 = "../../assets/images/Result/2014/100.webp";
const pics101 = "../../assets/images/Result/2014/101.webp";
const pics102 = "../../assets/images/Result/2014/102.webp";

// IFS2014
const picss1 = "../../assets/images/Result/IFS 2014/1.webp";
const picss2 = "../../assets/images/Result/IFS 2014/2.webp";
const picss3 = "../../assets/images/Result/IFS 2014/3.webp";
const picss4 = "../../assets/images/Result/IFS 2014/4.webp";
const picss5 = "../../assets/images/Result/IFS 2014/5.webp";
const picss6 = "../../assets/images/Result/IFS 2014/6.webp";
const picss7 = "../../assets/images/Result/IFS 2014/7.webp";
const picss8 = "../../assets/images/Result/IFS 2014/8.webp";
const picss9 = "../../assets/images/Result/IFS 2014/9.webp";
const picss10 = "../../assets/images/Result/IFS 2014/10.webp";
const picss12 = "../../assets/images/Result/IFS 2014/12.webp";
const picss13 = "../../assets/images/Result/IFS 2014/13.webp";

// 2013
const picrr1 = "../../assets/images/Result/2013/1.webp";
const picrr2 = "../../assets/images/Result/2013/2.webp";
const picrr3 = "../../assets/images/Result/2013/3.webp";
const picrr4 = "../../assets/images/Result/2013/4.webp";
const picrr5 = "../../assets/images/Result/2013/5.webp";
const picrr6 = "../../assets/images/Result/2013/6.webp";
const picrr7 = "../../assets/images/Result/2013/7.webp";
const picrr8 = "../../assets/images/Result/2013/8.webp";
const picrr9 = "../../assets/images/Result/2013/9.webp";
const picrr10 = "../../assets/images/Result/2013/10.webp";
const picrr11 = "../../assets/images/Result/2013/11.webp";
const picrr12 = "../../assets/images/Result/2013/12.webp";
const picrr13 = "../../assets/images/Result/2013/13.webp";
const picrr14 = "../../assets/images/Result/2013/14.webp";
const picrr15 = "../../assets/images/Result/2013/15.webp";
const picrr16 = "../../assets/images/Result/2013/16.webp";
const picrr17 = "../../assets/images/Result/2013/17.webp";
const picrr18 = "../../assets/images/Result/2013/18.webp";
const picrr19 = "../../assets/images/Result/2013/19.webp";
const picrr20 = "../../assets/images/Result/2013/20.webp";
const picrr21 = "../../assets/images/Result/2013/21.webp";
const picrr22 = "../../assets/images/Result/2013/22.webp";
const picrr23 = "../../assets/images/Result/2013/23.webp";
const picrr24 = "../../assets/images/Result/2013/24.webp";
const picrr25 = "../../assets/images/Result/2013/25.webp";
const picrr26 = "../../assets/images/Result/2013/26.webp";
const picrr27 = "../../assets/images/Result/2013/27.webp";
const picrr28 = "../../assets/images/Result/2013/28.webp";
const picrr29 = "../../assets/images/Result/2013/29.webp";
const picrr30 = "../../assets/images/Result/2013/30.webp";
const picrr31 = "../../assets/images/Result/2013/31.webp";
const picrr32 = "../../assets/images/Result/2013/32.webp";
const picrr33 = "../../assets/images/Result/2013/33.webp";
const picrr34 = "../../assets/images/Result/2013/34.webp";
const picrr35 = "../../assets/images/Result/2013/35.webp";
const picrr36 = "../../assets/images/Result/2013/36.webp";
const picrr37 = "../../assets/images/Result/2013/37.webp";
const picrr38 = "../../assets/images/Result/2013/38.webp";
const picrr39 = "../../assets/images/Result/2013/39.webp";
const picrr40 = "../../assets/images/Result/2013/40.webp";
const picrr41 = "../../assets/images/Result/2013/41.webp";
const picrr42 = "../../assets/images/Result/2013/42.webp";
const picrr43 = "../../assets/images/Result/2013/43.webp";
const picrr44 = "../../assets/images/Result/2013/44.webp";
const picrr45 = "../../assets/images/Result/2013/45.webp";
const picrr46 = "../../assets/images/Result/2013/46.webp";
const picrr47 = "../../assets/images/Result/2013/47.webp";
const picrr48 = "../../assets/images/Result/2013/48.webp";
const picrr49 = "../../assets/images/Result/2013/49.webp";
const picrr50 = "../../assets/images/Result/2013/50.webp";
const picrr51 = "../../assets/images/Result/2013/51.webp";
const picrr52 = "../../assets/images/Result/2013/52.webp";
const picrr53 = "../../assets/images/Result/2013/53.webp";
const picrr54 = "../../assets/images/Result/2013/54.webp";
const picrr55 = "../../assets/images/Result/2013/55.webp";
const picrr56 = "../../assets/images/Result/2013/56.webp";
const picrr57 = "../../assets/images/Result/2013/57.webp";
const picrr58 = "../../assets/images/Result/2013/58.webp";
const picrr59 = "../../assets/images/Result/2013/59.webp";

// IFS2013
const picaa1 = "../../assets/images/Result/IFS 2013/1.webp";
const picaa2 = "../../assets/images/Result/IFS 2013/2.webp";
const picaa3 = "../../assets/images/Result/IFS 2013/3.webp";
const picaa4 = "../../assets/images/Result/IFS 2013/4.webp";
const picaa5 = "../../assets/images/Result/IFS 2013/5.webp";
const picaa6 = "../../assets/images/Result/IFS 2013/6.webp";
const picaa7 = "../../assets/images/Result/IFS 2013/7.webp";
const picaa8 = "../../assets/images/Result/IFS 2013/8.webp";
const picaa9 = "../../assets/images/Result/IFS 2013/9.webp";
const picaa10 = "../../assets/images/Result/IFS 2013/10.webp";
const picaa11 = "../../assets/images/Result/IFS 2013/11.webp";
const picaa12 = "../../assets/images/Result/IFS 2013/12.webp";
const picaa13 = "../../assets/images/Result/IFS 2013/13.webp";
const picaa14 = "../../assets/images/Result/IFS 2013/14.webp";
const picaa15 = "../../assets/images/Result/IFS 2013/15.webp";

// 2012
const picb1 = "../../assets/images/Result/2012/1.webp";
const picb2 = "../../assets/images/Result/2012/2.webp";
const picb3 = "../../assets/images/Result/2012/3.webp";
const picb4 = "../../assets/images/Result/2012/4.webp";
const picb5 = "../../assets/images/Result/2012/5.webp";
const picb6 = "../../assets/images/Result/2012/6.webp";
const picb7 = "../../assets/images/Result/2012/7.webp";
const picb8 = "../../assets/images/Result/2012/8.webp";
const picb9 = "../../assets/images/Result/2012/9.webp";
const picb10 = "../../assets/images/Result/2012/10.webp";
const picb11 = "../../assets/images/Result/2012/11.webp";
const picb12 = "../../assets/images/Result/2012/12.webp";
const picb13 = "../../assets/images/Result/2012/13.webp";
const picb14 = "../../assets/images/Result/2012/14.webp";
const picb15 = "../../assets/images/Result/2012/15.webp";
const picb16 = "../../assets/images/Result/2012/16.webp";
const picb17 = "../../assets/images/Result/2012/17.webp";
const picb18 = "../../assets/images/Result/2012/18.webp";
const picb19 = "../../assets/images/Result/2012/19.webp";
const picb20 = "../../assets/images/Result/2012/20.webp";
const picb21 = "../../assets/images/Result/2012/21.webp";
const picb22 = "../../assets/images/Result/2012/22.webp";
const picb23 = "../../assets/images/Result/2012/23.webp";
const picb24 = "../../assets/images/Result/2012/24.webp";
const picb25 = "../../assets/images/Result/2012/25.webp";
const picb26 = "../../assets/images/Result/2012/26.webp";
const picb27 = "../../assets/images/Result/2012/27.webp";
const picb28 = "../../assets/images/Result/2012/28.webp";
const picb29 = "../../assets/images/Result/2012/29.webp";
const picb30 = "../../assets/images/Result/2012/30.webp";
const picb31 = "../../assets/images/Result/2012/31.webp";
const picb32 = "../../assets/images/Result/2012/32.webp";
const picb33 = "../../assets/images/Result/2012/33.webp";
const picb34 = "../../assets/images/Result/2012/34.webp";
const picb35 = "../../assets/images/Result/2012/35.webp";
const picb36 = "../../assets/images/Result/2012/36.webp";
const picb37 = "../../assets/images/Result/2012/37.webp";
const picb38 = "../../assets/images/Result/2012/38.webp";
const picb39 = "../../assets/images/Result/2012/39.webp";
const picb40 = "../../assets/images/Result/2012/40.webp";
const picb41 = "../../assets/images/Result/2012/41.webp";
const picb42 = "../../assets/images/Result/2012/42.webp";
const picb43 = "../../assets/images/Result/2012/43.webp";
const picb44 = "../../assets/images/Result/2012/44.webp";
const picb45 = "../../assets/images/Result/2012/45.webp";
const picb46 = "../../assets/images/Result/2012/46.webp";
const picb47 = "../../assets/images/Result/2012/47.webp";
const picb48 = "../../assets/images/Result/2012/48.webp";
const picb49 = "../../assets/images/Result/2012/49.webp";

// 2011
const picc1 = "../../assets/images/Result/2011/1.webp";
const picc2 = "../../assets/images/Result/2011/2.webp";
const picc3 = "../../assets/images/Result/2011/3.webp";
const picc4 = "../../assets/images/Result/2011/4.webp";
const picc5 = "../../assets/images/Result/2011/5.webp";
const picc7 = "../../assets/images/Result/2011/7.webp";
const picc8 = "../../assets/images/Result/2011/8.webp";
const picc9 = "../../assets/images/Result/2011/9.webp";
const picc10 = "../../assets/images/Result/2011/10.webp";
const picc11 = "../../assets/images/Result/2011/11.webp";
const picc12 = "../../assets/images/Result/2011/12.webp";
const picc13 = "../../assets/images/Result/2011/13.webp";
const picc14 = "../../assets/images/Result/2011/14.webp";
const picc15 = "../../assets/images/Result/2011/15.webp";
const picc16 = "../../assets/images/Result/2011/16.webp";
const picc17 = "../../assets/images/Result/2011/17.webp";
const picc18 = "../../assets/images/Result/2011/18.webp";
const picc19 = "../../assets/images/Result/2011/19.webp";
const picc20 = "../../assets/images/Result/2011/20.webp";
const picc21 = "../../assets/images/Result/2011/21.webp";
const picc22 = "../../assets/images/Result/2011/22.webp";
const picc23 = "../../assets/images/Result/2011/23.webp";
const picc24 = "../../assets/images/Result/2011/24.webp";
const picc25 = "../../assets/images/Result/2011/25.webp";
const picc26 = "../../assets/images/Result/2011/26.webp";
const picc27 = "../../assets/images/Result/2011/27.webp";
const picc28 = "../../assets/images/Result/2011/28.webp";

// 2010
const picd1 = "../../assets/images/Result/2010/1.webp";
const picd2 = "../../assets/images/Result/2010/2.webp";
const picd3 = "../../assets/images/Result/2010/3.webp";
const picd4 = "../../assets/images/Result/2010/4.webp";
const picd5 = "../../assets/images/Result/2010/5.webp";
const picd6 = "../../assets/images/Result/2010/6.webp";
const picd7 = "../../assets/images/Result/2010/7.webp";
const picd8 = "../../assets/images/Result/2010/8.webp";
const picd9 = "../../assets/images/Result/2010/9.webp";
const picd10 = "../../assets/images/Result/2010/10.webp";
const picd11 = "../../assets/images/Result/2010/11.webp";
const picd12 = "../../assets/images/Result/2010/12.webp";
const picd13 = "../../assets/images/Result/2010/13.webp";
const picd14 = "../../assets/images/Result/2010/14.webp";
const picd15 = "../../assets/images/Result/2010/15.webp";
const picd16 = "../../assets/images/Result/2010/16.webp";
const picd17 = "../../assets/images/Result/2010/17.webp";
const picd18 = "../../assets/images/Result/2010/18.webp";
const picd19 = "../../assets/images/Result/2010/19.webp";
const picd20 = "../../assets/images/Result/2010/20.webp";
const picd21 = "../../assets/images/Result/2010/21.webp";
const picd22 = "../../assets/images/Result/2010/22.webp";
const picd23 = "../../assets/images/Result/2010/23.webp";
const picd24 = "../../assets/images/Result/2010/24.webp";
const picd25 = "../../assets/images/Result/2010/25.webp";
const picd26 = "../../assets/images/Result/2010/26.webp";
const picd27 = "../../assets/images/Result/2010/27.webp";
const picd28 = "../../assets/images/Result/2010/28.webp";
const picd29 = "../../assets/images/Result/2010/29.webp";
const picd30 = "../../assets/images/Result/2010/30.webp";
const picd31 = "../../assets/images/Result/2010/31.webp";
const picd32 = "../../assets/images/Result/2010/32.webp";
const picd33 = "../../assets/images/Result/2010/33.webp";
const picd34 = "../../assets/images/Result/2010/34.webp";
const picd35 = "../../assets/images/Result/2010/35.webp";
const picd36 = "../../assets/images/Result/2010/36.webp";
const picd37 = "../../assets/images/Result/2010/37.webp";
const picd38 = "../../assets/images/Result/2010/38.webp";

// 2009
const pice1 = "../../assets/images/Result/2009/1.webp";
const pice2 = "../../assets/images/Result/2009/2.webp";
const pice3 = "../../assets/images/Result/2009/3.webp";
const pice4 = "../../assets/images/Result/2009/4.webp";
const pice5 = "../../assets/images/Result/2009/5.webp";
const pice6 = "../../assets/images/Result/2009/6.webp";
const pice7 = "../../assets/images/Result/2009/7.webp";
const pice8 = "../../assets/images/Result/2009/8.webp";
const pice9 = "../../assets/images/Result/2009/9.webp";
const pice10 = "../../assets/images/Result/2009/10.webp";
const pice11 = "../../assets/images/Result/2009/11.webp";
const pice12 = "../../assets/images/Result/2009/12.webp";
const pice13 = "../../assets/images/Result/2009/13.webp";
const pice14 = "../../assets/images/Result/2009/14.webp";
const pice15 = "../../assets/images/Result/2009/15.webp";
const pice16 = "../../assets/images/Result/2009/16.webp";
const pice17 = "../../assets/images/Result/2009/17.webp";
const pice18 = "../../assets/images/Result/2009/18.webp";
const pice19 = "../../assets/images/Result/2009/19.webp";
const pice20 = "../../assets/images/Result/2009/20.webp";
const pice21 = "../../assets/images/Result/2009/21.webp";
const pice22 = "../../assets/images/Result/2009/22.webp";
const pice23 = "../../assets/images/Result/2009/23.webp";
const pice24 = "../../assets/images/Result/2009/24.webp";
const pice25 = "../../assets/images/Result/2009/25.webp";
const pice26 = "../../assets/images/Result/2009/26.webp";
const pice27 = "../../assets/images/Result/2009/27.webp";
const pice28 = "../../assets/images/Result/2009/28.webp";
const pice29 = "../../assets/images/Result/2009/29.webp";
const pice30 = "../../assets/images/Result/2009/30.webp";
const pice31 = "../../assets/images/Result/2009/31.webp";
const pice32 = "../../assets/images/Result/2009/32.webp";
const pice33 = "../../assets/images/Result/2009/33.webp";
const pice34 = "../../assets/images/Result/2009/34.webp";
const pice35 = "../../assets/images/Result/2009/35.webp";
const pice36 = "../../assets/images/Result/2009/36.webp";
const pice37 = "../../assets/images/Result/2009/37.webp";
const pice38 = "../../assets/images/Result/2009/38.webp";
const pice39 = "../../assets/images/Result/2009/39.webp";
const pice40 = "../../assets/images/Result/2009/40.webp";
const pice41 = "../../assets/images/Result/2009/41.webp";
const pice42 = "../../assets/images/Result/2009/42.webp";
const pice43 = "../../assets/images/Result/2009/43.webp";
const pice44 = "../../assets/images/Result/2009/44.webp";
const pice45 = "../../assets/images/Result/2009/45.webp";

// 2008
const picf1 = "../../assets/images/Result/2008/1.webp";
const picf2 = "../../assets/images/Result/2008/2.webp";
const picf3 = "../../assets/images/Result/2008/3.webp";
const picf4 = "../../assets/images/Result/2008/4.webp";
const picf5 = "../../assets/images/Result/2008/5.webp";
const picf6 = "../../assets/images/Result/2008/6.webp";
const picf7 = "../../assets/images/Result/2008/7.webp";
const picf8 = "../../assets/images/Result/2008/8.webp";
const picf9 = "../../assets/images/Result/2008/9.webp";
const picf10 = "../../assets/images/Result/2008/10.webp";
const picf11 = "../../assets/images/Result/2008/11.webp";
const picf12 = "../../assets/images/Result/2008/12.webp";
const picf13 = "../../assets/images/Result/2008/13.webp";

//TNPSC 2024
const tn1 = "../../assets/images/Result/TNPSC2024/1-Kathirselvi.png";
const tn2 = "../../assets/images/Result/TNPSC2024/TNR-3-Hari-Priyanka.png";
const tn3 = "../../assets/images/Result/TNPSC2024/TNR-4-KERANAPUK-LYTHIA.png";
const tn4 = "../../assets/images/Result/TNPSC2024/TNR-7-LARSON-ISRAEL.png";
const tn5 = "../../assets/images/Result/TNPSC2024/TNR-8-DUKE-PARKER.png";
const tn6 = "../../assets/images/Result/TNPSC2024/TNR-11-MATHUVARSHINI.png";
const tn7 = "../../assets/images/Result/TNPSC2024/TNR-13-HARSHA.png";
const tn8 = "../../assets/images/Result/TNPSC2024/TNR-14-SATHISH-KUMAR-R.png";
const tn9 = "../../assets/images/Result/TNPSC2024/TNR-15-Abinaya-vembar.png";
const tn10 = "../../assets/images/Result/TNPSC2024/TNR-16-MAHENDRAN.png";
const tn11 = "../../assets/images/Result/TNPSC2024/TNR-18-KARTHIKEYAN-E.png";
const tn12 = "../../assets/images/Result/TNPSC2024/TNR-19-SARAVANAN-V.png";
const tn13 = "../../assets/images/Result/TNPSC2024/TNR-21-KEERTHIKA-SR.png";
const tn14 = "../../assets/images/Result/TNPSC2024/TNR-25-PRIYANKA.png";
const tn15 = "../../assets/images/Result/TNPSC2024/TNR-31-AKASH-S.png";
const tn16 = "../../assets/images/Result/TNPSC2024/TNR-32-RAMKUMAR-C.png";
const tn17 = "../../assets/images/Result/TNPSC2024/TNR-33-KAVITHA-S.png";
const tn18 = "../../assets/images/Result/TNPSC2024/TNR-35-PAULKUMAR-P.png";
const tn19 = "../../assets/images/Result/TNPSC2024/TNR-39-DIVYA-P.png";
const tn20 = "../../assets/images/Result/TNPSC2024/TNR-42-SANTHOSHKUMAR.png";
const tn21 = "../../assets/images/Result/TNPSC2024/TNR-43-MANIYARASAN.png";
const tn22 = "../../assets/images/Result/TNPSC2024/TNR-45-VIVEKK.png";
const tn23 = "../../assets/images/Result/TNPSC2024/TNR-46-GAYATHRI-S.png";
const tn24 = "../../assets/images/Result/TNPSC2024/TNR-48-KALAIYARASI-B.png";
const tn25 = "../../assets/images/Result/TNPSC2024/TNR-49-DINESHKUMAR-C.png";
const tn26 = "../../assets/images/Result/TNPSC2024/TNR-50-DHIVYAA-PS.png";
const tn27 = "../../assets/images/Result/TNPSC2024/TNR-60-MUTHAMIZH-SELVAN.png";
const tn28 = "../../assets/images/Result/TNPSC2024/TNR-68-MATHAN-MS.png";
const tn29 = "../../assets/images/Result/TNPSC2024/TNR-71-SANDHIYA.png";
const tn30 = "../../assets/images/Result/TNPSC2024/TNR-75-RAMALINGAM-S.png";
const tn31 = "../../assets/images/Result/TNPSC2024/TNR-78-ROSHINI.png";
const tn32 = "../../assets/images/Result/TNPSC2024/TNR-79-Akila.png";
const tn33 = "../../assets/images/Result/TNPSC2024/TNR-85-THIRUMAHALAKSHMI.png";
const tn34 = "../../assets/images/Result/TNPSC2024/TNR-89-AANISH-PRADEEP.png";
const tn35 = "../../assets/images/Result/TNPSC2024/TNR-94-ABINAYA.png";
const tn36 = "../../assets/images/Result/TNPSC2024/TNR-96-PREM-KUMAR-AS.png";
const tn37 = "../../assets/images/Result/TNPSC2024/TNR-103-SARATHY-SANKAR.png";
const tn38 = "../../assets/images/Result/TNPSC2024/TNR-106-JEEVITHA.png";
const tn39 = "../../assets/images/Result/TNPSC2024/TNR-108-SIVARAJAN.png";
const tn40 = "../../assets/images/Result/TNPSC2024/TNR-109-SHANKARI-VB.png";
const tn41 = "../../assets/images/Result/TNPSC2024/TNR-112-KOWSALYA-J.png";
const tn42 = "../../assets/images/Result/TNPSC2024/TNR-121-JAGAN.png";
const tn43 = "../../assets/images/Result/TNPSC2024/TNR-124-JEEVA.png";
const tn44 = "../../assets/images/Result/TNPSC2024/TNR-126-MOUNIKA-S.png";
const tn45 = "../../assets/images/Result/TNPSC2024/TNR-129-MYTHILI.png";
const tn46 = "../../assets/images/Result/TNPSC2024/TNR-130-KABILAVATHANI.png";
const tn47 = "../../assets/images/Result/TNPSC2024/TNR-134-ARSATH-HUSSAIN.png";
const tn48 = "../../assets/images/Result/TNPSC2024/TNR-148-SATHISH-KUMAR-A.png";
const tn49 = "../../assets/images/Result/TNPSC2024/TNR-154-BUELA-VOILET.png";
const tn50 = "../../assets/images/Result/TNPSC2024/TNR-174-SUBASH-M.png";
const tn51 = "../../assets/images/Result/TNPSC2024/TNR-176-KARTHIKA.png";
const tn52 = "../../assets/images/Result/TNPSC2024/17.png";


//TNPSC 2022
const picli1 = "../../assets/images/Result/TNPSC2022/1.jpg";
const picli2 = "../../assets/images/Result/TNPSC2022/2.jpg";
const picli3 = "../../assets/images/Result/TNPSC2022/3.jpg";
const picli4 = "../../assets/images/Result/TNPSC2022/4.jpg";
const picli5 = "../../assets/images/Result/TNPSC2022/5.jpg";
const picli6 = "../../assets/images/Result/TNPSC2022/6.jpg";
const picli7 = "../../assets/images/Result/TNPSC2022/7.jpg";
const picli8 = "../../assets/images/Result/TNPSC2022/8.jpg";
const picli9 = "../../assets/images/Result/TNPSC2022/9.jpg";
const picli10 = "../../assets/images/Result/TNPSC2022/10.jpg";
const picli11 = "../../assets/images/Result/TNPSC2022/11.jpg";
const picli12 = "../../assets/images/Result/TNPSC2022/12.jpg";
const picli13 = "../../assets/images/Result/TNPSC2022/13.jpg";
const picli14 = "../../assets/images/Result/TNPSC2022/14.jpg";
const picli15 = "../../assets/images/Result/TNPSC2022/15.jpg";
const picli16 = "../../assets/images/Result/TNPSC2022/16.jpg";
const picli17 = "../../assets/images/Result/TNPSC2022/17.jpg";
const picli18 = "../../assets/images/Result/TNPSC2022/18.jpg";
const picli19 = "../../assets/images/Result/TNPSC2022/19.jpg";
const picli20 = "../../assets/images/Result/TNPSC2022/20.jpg";
const picli21 = "../../assets/images/Result/TNPSC2022/21.jpg";
const picli22 = "../../assets/images/Result/TNPSC2022/22.jpg";
const picli23 = "../../assets/images/Result/TNPSC2022/23.jpg";
const picli24 = "../../assets/images/Result/TNPSC2022/24.jpg";
const picli25 = "../../assets/images/Result/TNPSC2022/25.jpg";
const picli26 = "../../assets/images/Result/TNPSC2022/26.jpg";
const picli27 = "../../assets/images/Result/TNPSC2022/27.jpg";
const picli28 = "../../assets/images/Result/TNPSC2022/28.jpg";
const picli29 = "../../assets/images/Result/TNPSC2022/29.jpg";
const picli30 = "../../assets/images/Result/TNPSC2022/30.jpg";
const picli31= "../../assets/images/Result/TNPSC2022/31.jpg";
const picli32= "../../assets/images/Result/TNPSC2022/32.jpg";
const picli33= "../../assets/images/Result/TNPSC2022/33.jpg";
const picli34= "../../assets/images/Result/TNPSC2022/34.jpg";
const picli35= "../../assets/images/Result/TNPSC2022/35.jpg";
const picli36= "../../assets/images/Result/TNPSC2022/36.jpg";
const picli37= "../../assets/images/Result/TNPSC2022/37.jpg";
const picli38= "../../assets/images/Result/TNPSC2022/38.jpg";
const picli39= "../../assets/images/Result/TNPSC2022/39.jpg";
const picli40= "../../assets/images/Result/TNPSC2022/40.jpg";
const picli41= "../../assets/images/Result/TNPSC2022/41.jpg";
const picli42= "../../assets/images/Result/TNPSC2022/42.jpg";
const picli43= "../../assets/images/Result/TNPSC2022/43.jpg";
const picli44= "../../assets/images/Result/TNPSC2022/44.jpg";

// TNSPC Tab
const picl1 = "../../assets/images/Result/TNPSC/1.webp";
const picl2 = "../../assets/images/Result/TNPSC/2.webp";
const picl3 = "../../assets/images/Result/TNPSC/3.webp";
const picl4 = "../../assets/images/Result/TNPSC/4.webp";
const picl5 = "../../assets/images/Result/TNPSC/5.webp";
const picl6 = "../../assets/images/Result/TNPSC/6.webp";
const picl7 = "../../assets/images/Result/TNPSC/7.webp";
const picl8 = "../../assets/images/Result/TNPSC/8.webp";
const picl9 = "../../assets/images/Result/TNPSC/9.webp";
const picl10 = "../../assets/images/Result/TNPSC/10.webp";
const picl11 = "../../assets/images/Result/TNPSC/11.webp";
const picl12 = "../../assets/images/Result/TNPSC/12.webp";
const picl13 = "../../assets/images/Result/TNPSC/13.webp";
const picl14 = "../../assets/images/Result/TNPSC/14.webp";
const picl15 = "../../assets/images/Result/TNPSC/15.webp";
const picl16 = "../../assets/images/Result/TNPSC/16.webp";
const picl17 = "../../assets/images/Result/TNPSC/17.webp";
const picl18 = "../../assets/images/Result/TNPSC/18.webp";
const picl19 = "../../assets/images/Result/TNPSC/19.webp";
const picl20 = "../../assets/images/Result/TNPSC/20.webp";
const picl21 = "../../assets/images/Result/TNPSC/21.webp";
const picl22 = "../../assets/images/Result/TNPSC/22.webp";
const picl23 = "../../assets/images/Result/TNPSC/23.webp";
const picl24 = "../../assets/images/Result/TNPSC/24.webp";
const picl25 = "../../assets/images/Result/TNPSC/25.webp";
const picl26 = "../../assets/images/Result/TNPSC/26.webp";
const picl27 = "../../assets/images/Result/TNPSC/27.webp";
const picl28 = "../../assets/images/Result/TNPSC/28.webp";
const picl29 = "../../assets/images/Result/TNPSC/29.webp";
const picl30 = "../../assets/images/Result/TNPSC/30.webp";
const picl31 = "../../assets/images/Result/TNPSC/31.webp";
const picl32 = "../../assets/images/Result/TNPSC/32.webp";
const picl33 = "../../assets/images/Result/TNPSC/33.webp";
const picl34 = "../../assets/images/Result/TNPSC/34.webp";
const picl35 = "../../assets/images/Result/TNPSC/35.webp";
const picl36 = "../../assets/images/Result/TNPSC/36.webp";
const picl37 = "../../assets/images/Result/TNPSC/37.webp";
const picl38 = "../../assets/images/Result/TNPSC/38.webp";
const picl39 = "../../assets/images/Result/TNPSC/39.webp";
const picl40 = "../../assets/images/Result/TNPSC/40.webp";
const picl41 = "../../assets/images/Result/TNPSC/41.webp";
const picl42 = "../../assets/images/Result/TNPSC/42.webp";
const picl43 = "../../assets/images/Result/TNPSC/43.webp";
const picl44 = "../../assets/images/Result/TNPSC/44.webp";
const picl45 = "../../assets/images/Result/TNPSC/45.webp";
const picl46 = "../../assets/images/Result/TNPSC/46.webp";
const picl47 = "../../assets/images/Result/TNPSC/47.webp";
const picl48 = "../../assets/images/Result/TNPSC/48.webp";
const picl49 = "../../assets/images/Result/TNPSC/49.webp";
const picl50 = "../../assets/images/Result/TNPSC/50.webp";
const picl51 = "../../assets/images/Result/TNPSC/51.webp";
const picl52 = "../../assets/images/Result/TNPSC/52.webp";
const picl53 = "../../assets/images/Result/TNPSC/53.webp";
const picl54 = "../../assets/images/Result/TNPSC/54.webp";
const picl55 = "../../assets/images/Result/TNPSC/55.webp";
const picl56 = "../../assets/images/Result/TNPSC/56.webp";
const picl57 = "../../assets/images/Result/TNPSC/57.webp";
const picl58 = "../../assets/images/Result/TNPSC/58.webp";
const picl59 = "../../assets/images/Result/TNPSC/59.webp";
const picl60 = "../../assets/images/Result/TNPSC/60.webp";
const picl61 = "../../assets/images/Result/TNPSC/61.webp";
const picl62 = "../../assets/images/Result/TNPSC/62.webp";
const picl63 = "../../assets/images/Result/TNPSC/63.webp";
const picl64 = "../../assets/images/Result/TNPSC/64.webp";
const picl65 = "../../assets/images/Result/TNPSC/65.webp";
const picl66 = "../../assets/images/Result/TNPSC/66.webp";
const picl67 = "../../assets/images/Result/TNPSC/67.webp";
const picl68 = "../../assets/images/Result/TNPSC/68.webp";
const picl69 = "../../assets/images/Result/TNPSC/69.webp";
const picl70 = "../../assets/images/Result/TNPSC/70.webp";
const picl71 = "../../assets/images/Result/TNPSC/71.webp";
const picl72 = "../../assets/images/Result/TNPSC/72.webp";
const picl73 = "../../assets/images/Result/TNPSC/73.webp";
const picl74 = "../../assets/images/Result/TNPSC/74.webp";
const picl75 = "../../assets/images/Result/TNPSC/75.webp";
const picl76 = "../../assets/images/Result/TNPSC/76.webp";
const picl77 = "../../assets/images/Result/TNPSC/77.webp";
const picl78 = "../../assets/images/Result/TNPSC/78.webp";
const picl79 = "../../assets/images/Result/TNPSC/79.webp";
const picl80 = "../../assets/images/Result/TNPSC/80.webp";
const picl81 = "../../assets/images/Result/TNPSC/81.webp";
const picl82 = "../../assets/images/Result/TNPSC/82.webp";
const picl83 = "../../assets/images/Result/TNPSC/83.webp";
const picl84 = "../../assets/images/Result/TNPSC/84.webp";
const picl85 = "../../assets/images/Result/TNPSC/85.webp";
const picl86 = "../../assets/images/Result/TNPSC/86.webp";
const picl87 = "../../assets/images/Result/TNPSC/87.webp";
const picl88 = "../../assets/images/Result/TNPSC/88.webp";
const picl89 = "../../assets/images/Result/TNPSC/89.webp";
const picl90 = "../../assets/images/Result/TNPSC/90.webp";
const picl91 = "../../assets/images/Result/TNPSC/91.webp";
const picl92 = "../../assets/images/Result/TNPSC/92.webp";
const picl93 = "../../assets/images/Result/TNPSC/93.webp";
const picl94 = "../../assets/images/Result/TNPSC/94.webp";
const picl95 = "../../assets/images/Result/TNPSC/95.webp";
const picl96 = "../../assets/images/Result/TNPSC/96.webp";
const picl97 = "../../assets/images/Result/TNPSC/97.webp";
const picl98 = "../../assets/images/Result/TNPSC/98.webp";
const picl99 = "../../assets/images/Result/TNPSC/99.webp";
const picl100 = "../../assets/images/Result/TNPSC/100.webp";
const picl101 = "../../assets/images/Result/TNPSC/101.webp";
const picl102 = "../../assets/images/Result/TNPSC/102.webp";
const picl103 = "../../assets/images/Result/TNPSC/103.webp";
const picl104 = "../../assets/images/Result/TNPSC/104.webp";
const picl105 = "../../assets/images/Result/TNPSC/105.webp";
const picl106 = "../../assets/images/Result/TNPSC/106.webp";
const picl107 = "../../assets/images/Result/TNPSC/107.webp";
const picl108 = "../../assets/images/Result/TNPSC/108.webp";
const picl109 = "../../assets/images/Result/TNPSC/109.webp";
const picl110 = "../../assets/images/Result/TNPSC/110.webp";
const picl111 = "../../assets/images/Result/TNPSC/111.webp";
const picl112 = "../../assets/images/Result/TNPSC/112.webp";
const picl113 = "../../assets/images/Result/TNPSC/113.webp";
const picl114 = "../../assets/images/Result/TNPSC/114.webp";
const picl115 = "../../assets/images/Result/TNPSC/115.webp";
const picl116 = "../../assets/images/Result/TNPSC/116.webp";
const picl117 = "../../assets/images/Result/TNPSC/117.webp";
const picl118 = "../../assets/images/Result/TNPSC/118.webp";
const picl119 = "../../assets/images/Result/TNPSC/119.webp";
const picl120 = "../../assets/images/Result/TNPSC/120.webp";
const picl121 = "../../assets/images/Result/TNPSC/121.webp";
const picl122 = "../../assets/images/Result/TNPSC/122.webp";
const picl123 = "../../assets/images/Result/TNPSC/123.webp";
const picl124 = "../../assets/images/Result/TNPSC/124.webp";
const picl125 = "../../assets/images/Result/TNPSC/125.webp";
const picl126 = "../../assets/images/Result/TNPSC/126.webp";
const picl127 = "../../assets/images/Result/TNPSC/127.webp";
const picl128 = "../../assets/images/Result/TNPSC/128.webp";
const picl129 = "../../assets/images/Result/TNPSC/129.webp";
const picl130 = "../../assets/images/Result/TNPSC/130.webp";
const picl131 = "../../assets/images/Result/TNPSC/131.webp";
const picl132 = "../../assets/images/Result/TNPSC/132.webp";
const picl133 = "../../assets/images/Result/TNPSC/133.webp";
const picl134 = "../../assets/images/Result/TNPSC/134.webp";
const picl135 = "../../assets/images/Result/TNPSC/135.webp";
const picl136 = "../../assets/images/Result/TNPSC/136.webp";
const picl137 = "../../assets/images/Result/TNPSC/137.webp";
const picl138 = "../../assets/images/Result/TNPSC/138.webp";
const picl139 = "../../assets/images/Result/TNPSC/139.webp";
const picl140 = "../../assets/images/Result/TNPSC/140.webp";
const picl141 = "../../assets/images/Result/TNPSC/141.webp";
const picl142 = "../../assets/images/Result/TNPSC/142.webp";
const picl143 = "../../assets/images/Result/TNPSC/143.webp";
const picl144 = "../../assets/images/Result/TNPSC/144.webp";
const picl145 = "../../assets/images/Result/TNPSC/145.webp";
const picl146 = "../../assets/images/Result/TNPSC/146.webp";
const picl147 = "../../assets/images/Result/TNPSC/147.webp";
const picl148 = "../../assets/images/Result/TNPSC/148.webp";
const picl149 = "../../assets/images/Result/TNPSC/149.webp";
const picl150 = "../../assets/images/Result/TNPSC/150.webp";
const picl151 = "../../assets/images/Result/TNPSC/151.webp";
const picl152 = "../../assets/images/Result/TNPSC/152.webp";
const picl153 = "../../assets/images/Result/TNPSC/153.webp";
const picl154 = "../../assets/images/Result/TNPSC/154.webp";
const picl155 = "../../assets/images/Result/TNPSC/155.webp";
const picl156 = "../../assets/images/Result/TNPSC/156.webp";
const picl157 = "../../assets/images/Result/TNPSC/157.webp";
const picl158 = "../../assets/images/Result/TNPSC/158.webp";
const picl159 = "../../assets/images/Result/TNPSC/159.webp";
const picl160 = "../../assets/images/Result/TNPSC/160.webp";
const picl161 = "../../assets/images/Result/TNPSC/161.webp";
const picl162 = "../../assets/images/Result/TNPSC/162.webp";
const picl163 = "../../assets/images/Result/TNPSC/163.webp";
const picl164 = "../../assets/images/Result/TNPSC/164.webp";
const picl165 = "../../assets/images/Result/TNPSC/165.webp";
const picl166 = "../../assets/images/Result/TNPSC/166.webp";
const picl167 = "../../assets/images/Result/TNPSC/167.webp";
const picl168 = "../../assets/images/Result/TNPSC/168.webp";
const picl169 = "../../assets/images/Result/TNPSC/169.webp";
const picl170 = "../../assets/images/Result/TNPSC/170.webp";
const picl171 = "../../assets/images/Result/TNPSC/171.webp";
const picl172 = "../../assets/images/Result/TNPSC/172.webp";
const picl173 = "../../assets/images/Result/TNPSC/173.webp";
const picl174 = "../../assets/images/Result/TNPSC/174.webp";
const picl175 = "../../assets/images/Result/TNPSC/175.webp";
const picl176 = "../../assets/images/Result/TNPSC/176.webp";
const picl177 = "../../assets/images/Result/TNPSC/177.webp";
const picl178 = "../../assets/images/Result/TNPSC/178.webp";
const picl179 = "../../assets/images/Result/TNPSC/179.webp";
const picl180 = "../../assets/images/Result/TNPSC/180.webp";
const picl181 = "../../assets/images/Result/TNPSC/181.webp";
const picl182 = "../../assets/images/Result/TNPSC/182.webp";
const picl183 = "../../assets/images/Result/TNPSC/183.webp";
const picl184 = "../../assets/images/Result/TNPSC/184.webp";
const picl185 = "../../assets/images/Result/TNPSC/185.webp";
const picl186 = "../../assets/images/Result/TNPSC/186.webp";
const picl187 = "../../assets/images/Result/TNPSC/187.webp";
const picl188 = "../../assets/images/Result/TNPSC/188.webp";
const picl189 = "../../assets/images/Result/TNPSC/189.webp";
const picl190 = "../../assets/images/Result/TNPSC/190.webp";
const picl191 = "../../assets/images/Result/TNPSC/191.webp";
const picl192 = "../../assets/images/Result/TNPSC/192.webp";
const picl193 = "../../assets/images/Result/TNPSC/193.webp";
const picl194 = "../../assets/images/Result/TNPSC/194.webp";
const picl195 = "../../assets/images/Result/TNPSC/195.webp";
const picl196 = "../../assets/images/Result/TNPSC/196.webp";
const picl197 = "../../assets/images/Result/TNPSC/197.webp";
const picl198 = "../../assets/images/Result/TNPSC/198.webp";
const picl199 = "../../assets/images/Result/TNPSC/199.webp";
const picl200 = "../../assets/images/Result/TNPSC/200.webp";
const picl201 = "../../assets/images/Result/TNPSC/201.webp";
const picl202 = "../../assets/images/Result/TNPSC/202.webp";
const picl203 = "../../assets/images/Result/TNPSC/203.webp";
const picl204 = "../../assets/images/Result/TNPSC/204.webp";
const picl205 = "../../assets/images/Result/TNPSC/205.webp";
const picl206 = "../../assets/images/Result/TNPSC/206.webp";
const picl207 = "../../assets/images/Result/TNPSC/207.webp";
const picl208 = "../../assets/images/Result/TNPSC/208.webp";
const picl209 = "../../assets/images/Result/TNPSC/209.webp";
const picl210 = "../../assets/images/Result/TNPSC/210.webp";
const picl211 = "../../assets/images/Result/TNPSC/211.webp";
const picl212 = "../../assets/images/Result/TNPSC/212.webp";
const picl213 = "../../assets/images/Result/TNPSC/213.webp";
const picl214 = "../../assets/images/Result/TNPSC/214.webp";
const picl215 = "../../assets/images/Result/TNPSC/215.webp";
const picl216 = "../../assets/images/Result/TNPSC/216.webp";
const picl217 = "../../assets/images/Result/TNPSC/217.webp";
const picl218 = "../../assets/images/Result/TNPSC/218.webp";
const picl219 = "../../assets/images/Result/TNPSC/219.webp";
const picl220 = "../../assets/images/Result/TNPSC/220.webp";
const picl221 = "../../assets/images/Result/TNPSC/221.webp";
const picl222 = "../../assets/images/Result/TNPSC/222.webp";
const picl223 = "../../assets/images/Result/TNPSC/223.webp";
const picl224 = "../../assets/images/Result/TNPSC/224.webp";
const picl225 = "../../assets/images/Result/TNPSC/225.webp";
const picl226 = "../../assets/images/Result/TNPSC/226.webp";
const picl227 = "../../assets/images/Result/TNPSC/227.webp";
const picl228 = "../../assets/images/Result/TNPSC/228.webp";
const picl229 = "../../assets/images/Result/TNPSC/229.webp";
const picl230 = "../../assets/images/Result/TNPSC/230.webp";
const picl231 = "../../assets/images/Result/TNPSC/231.webp";
const picl232 = "../../assets/images/Result/TNPSC/232.webp";
const picl233 = "../../assets/images/Result/TNPSC/233.webp";
const picl234 = "../../assets/images/Result/TNPSC/234.webp";
const picl235 = "../../assets/images/Result/TNPSC/235.webp";
const picl236 = "../../assets/images/Result/TNPSC/236.webp";
const picl237 = "../../assets/images/Result/TNPSC/237.webp";
const picl238 = "../../assets/images/Result/TNPSC/238.webp";
const picl239 = "../../assets/images/Result/TNPSC/239.webp";
const picl240 = "../../assets/images/Result/TNPSC/240.webp";
const picl241 = "../../assets/images/Result/TNPSC/241.webp";
const picl242 = "../../assets/images/Result/TNPSC/242.webp";
const picl243 = "../../assets/images/Result/TNPSC/243.webp";
const picl244 = "../../assets/images/Result/TNPSC/244.webp";
const picl245 = "../../assets/images/Result/TNPSC/245.webp";
const picl246 = "../../assets/images/Result/TNPSC/246.webp";
const picl247 = "../../assets/images/Result/TNPSC/247.webp";
const picl248 = "../../assets/images/Result/TNPSC/248.webp";
const picl249 = "../../assets/images/Result/TNPSC/249.webp";
const picl250 = "../../assets/images/Result/TNPSC/250.webp";
const picl251 = "../../assets/images/Result/TNPSC/251.webp";
const picl252 = "../../assets/images/Result/TNPSC/252.webp";
const picl253 = "../../assets/images/Result/TNPSC/253.webp";
const picl254 = "../../assets/images/Result/TNPSC/254.webp";
const picl255 = "../../assets/images/Result/TNPSC/255.webp";
const picl256 = "../../assets/images/Result/TNPSC/256.webp";
const picl257 = "../../assets/images/Result/TNPSC/257.webp";
const picl258 = "../../assets/images/Result/TNPSC/258.webp";
const picl259 = "../../assets/images/Result/TNPSC/259.webp";
const picl260 = "../../assets/images/Result/TNPSC/260.webp";
const picl261 = "../../assets/images/Result/TNPSC/261.webp";
const picl262 = "../../assets/images/Result/TNPSC/262.webp";

// updated
const picu1 = "../../assets/images/Result/updated/AAYUSH-GUPTA---cse2020.webp";
const picu2 = "../../assets/images/Result/updated/abhishek-agarwal---cse-2021.webp";
const picu3 = "../../assets/images/Result/updated/ABHISHEK-SAINI--cse2019.webp";
const picu4 = "../../assets/images/Result/updated/ADITYA-S-WARRIER--cse-2019.webp";
const picu5 = "../../assets/images/Result/updated/AHINSA-JAIN--cse-2019.webp";
const picu7 = "../../assets/images/Result/updated/DIKSHA---cse2020.webp";
const picu8 = "../../assets/images/Result/updated/GAIKWAD-PIYUSH---ifs-2018.webp";
const picu9 = "../../assets/images/Result/updated/GIRI-SANKAR-R---cse-2019.webp";
const picu10 = "../../assets/images/Result/updated/JIVANI-KARTHIK-NAGJIBHAI--cse2019.webp";
const picu11 = "../../assets/images/Result/updated/KARTHIKEYAN-S--cse2019.webp";
const picu12 = "../../assets/images/Result/updated/K-A-V-S-PRASAD-REDDY---IFS2020.webp";
const picu13 = "../../assets/images/Result/updated/K-M-PRIYANKA---cse-2019.webp";
const picu14 = "../../assets/images/Result/updated/KRISHNA-KUMAR-S---cse2020.webp";
const picu15 = "../../assets/images/Result/updated/K-SHASHIKANTH---2018.webp";
const picu16 = "../../assets/images/Result/updated/madhivanan---cse2021.webp";
const picu17 = "../../assets/images/Result/updated/MUKUL-GUPTA---2015.webp";
const picu18 = "../../assets/images/Result/updated/MUKUND-TIBREWAL---cse2020.webp";
const picu19 = "../../assets/images/Result/updated/PRAJWAL--cse-2019.webp";
const picu20 = "../../assets/images/Result/updated/prashanth---cse2021.webp";
const picu21 = "../../assets/images/Result/updated/prassanna kumar - cse2020.webp";
const picu22 = "../../assets/images/Result/updated/PREKSHA-JAIN---cse2020.webp";
const picu23 = "../../assets/images/Result/updated/PRIYAMVAD--cse-2019.webp";
const picu24 = "../../assets/images/Result/updated/RAGHAVENDRA-N---2018.webp";
const picu27 = "../../assets/images/Result/updated/RAHUL-MEENA---ifs-2018.webp";
const picu28 = "../../assets/images/Result/updated/Rahul-Mishra---Ifs2021.webp";
const picu29 = "../../assets/images/Result/updated/RAVINDRA-KUMAR-GUPTA---ifs-2020.webp";
const picu30 = "../../assets/images/Result/updated/SAFNA-NAZARUDEEN---cse-2019.webp";
const picu31 = "../../assets/images/Result/updated/SANGEETHA-S--cse-2019.webp";
const picu32 = "../../assets/images/Result/updated/S-GAUTHAM-RAJ---cse2020.webp";
const picu33 = "../../assets/images/Result/updated/SUSHANT-PADHA---2018.webp";
const picu35 = "../../assets/images/Result/updated/TAPAS-MIHIR---ifs-2020.webp";
const picu36 = "../../assets/images/Result/updated/VARUN-DALIA---ifs-2018.webp";
const picu37 = "../../assets/images/Result/updated/VEENA-S-SUTHAN--cse2019.webp";
const picu38 = "../../assets/images/Result/updated/VISHNU-DAS---cse-2019.webp";
const picu39 = "../../assets/images/Result/updated/YADAV-SURYABHAN-ACHCHHELAL---ifs-2020.webp";
const picu40 = "../../assets/images/Result/updated/YASHNI-NAGARAJAN--cse2019.webp";
const picu41 = "../../assets/images/Result/updated/YASHWANT-MEENA--ifs-2020.webp";
const picu42 = "../../assets/images/Result/updated/SUSHANT-PADHA---2018.webp";
const picu43 = "../../assets/images/Result/updated/RAGHAVENDRA-N---ifs-2018.webp";
const picz1 = "../../assets/images/Result/updated/2013-vikas-kumar-55.webp";
const picz2 = "../../assets/images/Result/updated/AIR-3-A-PRABHANJAN-REDDY.webp";
const picz3 = "../../assets/images/Result/updated/814-SUSHANT-PADHA.webp";
const ph1 = "../../assets/images/Result/CSE 2022/1.webp";
const ph2 = "../../assets/images/Result/CSE 2022/2.webp";
const ph3 = "../../assets/images/Result/CSE 2022/3.webp";
const ph4 = "../../assets/images/Result/CSE 2022/4.webp";
const ph5 = "../../assets/images/Result/CSE 2022/5.webp";
const ph6 = "../../assets/images/Result/CSE 2022/6.webp";
const ph7 = "../../assets/images/Result/CSE 2022/7.webp";
const ph8 = "../../assets/images/Result/CSE 2022/8.webp";
const ph9 = "../../assets/images/Result/CSE 2022/9.webp";
const ph10 = "../../assets/images/Result/CSE 2022/10.webp";
const ph11 = "../../assets/images/Result/CSE 2022/11.webp";
const ph12 = "../../assets/images/Result/CSE 2022/12.webp";
const ph13 = "../../assets/images/Result/CSE 2022/13.webp";
const ph14 = "../../assets/images/Result/CSE 2022/14.webp";
const ph15 = "../../assets/images/Result/CSE 2022/15.webp";
const ph16 = "../../assets/images/Result/CSE 2022/16.webp";
const ph17 = "../../assets/images/Result/CSE 2022/17.webp";
const ph18 = "../../assets/images/Result/CSE 2022/18.webp";
const ph19 = "../../assets/images/Result/CSE 2022/19.webp";
const ph20 = "../../assets/images/Result/CSE 2022/20.webp";
const ph21 = "../../assets/images/Result/CSE 2022/21.webp";
const ph22 = "../../assets/images/Result/CSE 2022/22.webp";
const ph23 = "../../assets/images/Result/CSE 2022/23.webp";
const ph24 = "../../assets/images/Result/CSE 2022/24.webp";
const ph25 = "../../assets/images/Result/CSE 2022/25.webp";
const ph26 = "../../assets/images/Result/CSE 2022/26.webp";
const ph27 = "../../assets/images/Result/CSE 2022/27.webp";
const ph28 = "../../assets/images/Result/CSE 2022/28.webp";
const ph29 = "../../assets/images/Result/CSE 2022/29.webp";
const ph30 = "../../assets/images/Result/CSE 2022/30.webp";
const ph31 = "../../assets/images/Result/CSE 2022/31.webp";
const ph32 = "../../assets/images/Result/CSE 2022/32.webp";
const ph33 = "../../assets/images/Result/CSE 2022/33.webp";
const ph34 = "../../assets/images/Result/CSE 2022/34.webp";
const ph35 = "../../assets/images/Result/CSE 2022/35.webp";
const ph36 = "../../assets/images/Result/CSE 2022/36.webp";
const ph37 = "../../assets/images/Result/CSE 2022/37.webp";
const ph38 = "../../assets/images/Result/CSE 2022/38.webp";
const ph39 = "../../assets/images/Result/CSE 2022/39.webp";
const ph40 = "../../assets/images/Result/CSE 2022/40.webp";
const ph41 = "../../assets/images/Result/CSE 2022/41.webp";
const ph42 = "../../assets/images/Result/CSE 2022/42.webp";
const ph43 = "../../assets/images/Result/CSE 2022/43.webp";
const ph44 = "../../assets/images/Result/CSE 2022/44.webp";
const ph45 = "../../assets/images/Result/CSE 2022/45.webp";
const ph46 = "../../assets/images/Result/CSE 2022/46.webp";
const ph47 = "../../assets/images/Result/CSE 2022/47.webp";
const ph48 = "../../assets/images/Result/CSE 2022/48.webp";
const ph49 = "../../assets/images/Result/CSE 2022/49.webp";
const ph50 = "../../assets/images/Result/CSE 2022/50.webp";
const ph51 = "../../assets/images/Result/CSE 2022/51.webp";
const ph52 = "../../assets/images/Result/CSE 2022/52.webp";
const ph53 = "../../assets/images/Result/CSE 2022/53.webp";
const ph54 = "../../assets/images/Result/CSE 2022/54.webp";
const ph55 = "../../assets/images/Result/CSE 2022/55.webp";
const ph56 = "../../assets/images/Result/CSE 2022/56.webp";
const ph57 = "../../assets/images/Result/CSE 2022/57.webp";
const ph58 = "../../assets/images/Result/CSE 2022/58.webp";
const ph59 = "../../assets/images/Result/CSE 2022/59.webp";
const ph60 = "../../assets/images/Result/CSE 2022/60.webp";
const ph61 = "../../assets/images/Result/CSE 2022/61.webp";
const ph62 = "../../assets/images/Result/CSE 2022/62.webp";
const ph63 = "../../assets/images/Result/CSE 2022/63.webp";
const ph64 = "../../assets/images/Result/CSE 2022/64.webp";
const ph65 = "../../assets/images/Result/CSE 2022/65.webp";
const ph66 = "../../assets/images/Result/CSE 2022/66.webp";
const ph67 = "../../assets/images/Result/CSE 2022/67.webp";
const ph68 = "../../assets/images/Result/CSE 2022/68.webp";
const ph69 = "../../assets/images/Result/CSE 2022/69.webp";
const ph70 = "../../assets/images/Result/CSE 2022/70.webp";
const ph71 = "../../assets/images/Result/CSE 2022/71.webp";
const ph72 = "../../assets/images/Result/CSE 2022/72.webp";
const ph73 = "../../assets/images/Result/CSE 2022/73.webp";
const ph74 = "../../assets/images/Result/CSE 2022/74.webp";
const ph75 = "../../assets/images/Result/CSE 2022/75.webp";
const ph76 = "../../assets/images/Result/CSE 2022/76.webp";
const ph77 = "../../assets/images/Result/CSE 2022/77.webp";
const ph78 = "../../assets/images/Result/CSE 2022/78.webp";
const ph79 = "../../assets/images/Result/CSE 2022/79.webp";
const ph80 = "../../assets/images/Result/CSE 2022/80.webp";
const ph81 = "../../assets/images/Result/CSE 2022/81.webp";
const ph82 = "../../assets/images/Result/CSE 2022/82.webp";
const ph83 = "../../assets/images/Result/CSE 2022/83.webp";
const ph84 = "../../assets/images/Result/CSE 2022/84.webp";
const ph85 = "../../assets/images/Result/CSE 2022/85.webp";
const ph86 = "../../assets/images/Result/CSE 2022/86.webp";
const ph87 = "../../assets/images/Result/CSE 2022/87.webp";
const ph88 = "../../assets/images/Result/CSE 2022/88.webp";
const ph89 = "../../assets/images/Result/CSE 2022/89.webp";
const ph90 = "../../assets/images/Result/CSE 2022/90.webp";
const ph91 = "../../assets/images/Result/CSE 2022/91.webp";
const ph92 = "../../assets/images/Result/CSE 2022/92.webp";
const ph93 = "../../assets/images/Result/CSE 2022/93.webp";
const ph94 = "../../assets/images/Result/CSE 2022/94.webp";
const ph95 = "../../assets/images/Result/CSE 2022/95.webp";
const ph96 = "../../assets/images/Result/CSE 2022/96.webp";
const ph97 = "../../assets/images/Result/CSE 2022/97.webp";
const ph98 = "../../assets/images/Result/CSE 2022/98.webp";
const ph99 = "../../assets/images/Result/CSE 2022/99.webp";
const ph100 = "../../assets/images/Result/CSE 2022/100.webp";
const ph101 = "../../assets/images/Result/CSE 2022/101.webp";
const ph102 = "../../assets/images/Result/CSE 2022/102.webp";
const ph103 = "../../assets/images/Result/CSE 2022/103.webp";
const ph104 = "../../assets/images/Result/CSE 2022/104.webp";
const ph105 = "../../assets/images/Result/CSE 2022/105.webp";
const ph106 = "../../assets/images/Result/CSE 2022/106.webp";
const ph107 = "../../assets/images/Result/CSE 2022/107.webp";
const ph108 = "../../assets/images/Result/CSE 2022/108.webp";
const ph109 = "../../assets/images/Result/CSE 2022/109.webp";
const ph110 = "../../assets/images/Result/CSE 2022/110.webp";
const ph111 = "../../assets/images/Result/CSE 2022/111.webp";
const ph112 = "../../assets/images/Result/CSE 2022/112.webp";
const ph113 = "../../assets/images/Result/CSE 2022/113.webp";
const ph114 = "../../assets/images/Result/CSE 2022/114.webp";
const ph115 = "../../assets/images/Result/CSE 2022/115.webp";
const ph116 = "../../assets/images/Result/CSE 2022/116.webp";
const ph117 = "../../assets/images/Result/CSE 2022/117.webp";
const ph118 = "../../assets/images/Result/CSE 2022/118.webp";
const ph119 = "../../assets/images/Result/CSE 2022/119.webp";
const ph120 = "../../assets/images/Result/CSE 2022/120.webp";
const ph121 = "../../assets/images/Result/CSE 2022/121.webp";
const ph122 = "../../assets/images/Result/CSE 2022/122.webp";
const ph123 = "../../assets/images/Result/CSE 2022/123.webp";
const ph124 = "../../assets/images/Result/CSE 2022/124.webp";
const ph125 = "../../assets/images/Result/CSE 2022/125.webp";
const ph126 = "../../assets/images/Result/CSE 2022/126.webp";
const ph127 = "../../assets/images/Result/CSE 2022/127.webp";
const ph128 = "../../assets/images/Result/CSE 2022/128.webp";
const ph129 = "../../assets/images/Result/CSE 2022/129.webp";
const ph130 = "../../assets/images/Result/CSE 2022/130.webp";
const ph131 = "../../assets/images/Result/CSE 2022/131.webp";
const ph132 = "../../assets/images/Result/CSE 2022/132.webp";
const ph133 = "../../assets/images/Result/CSE 2022/133.webp";
const ph134 = "../../assets/images/Result/CSE 2022/134.webp";
const ph135 = "../../assets/images/Result/CSE 2022/135.webp";
const ph136 = "../../assets/images/Result/CSE 2022/136.webp";
const ph137 = "../../assets/images/Result/CSE 2022/137.webp";
const ph138 = "../../assets/images/Result/CSE 2022/138.webp";
const ph139 = "../../assets/images/Result/CSE 2022/139.webp";
const ph140 = "../../assets/images/Result/CSE 2022/140.webp";
const ph141 = "../../assets/images/Result/CSE 2022/141.webp";
const ph142 = "../../assets/images/Result/CSE 2022/142.webp";
const ph143 = "../../assets/images/Result/CSE 2022/143.webp";
const ph144 = "../../assets/images/Result/CSE 2022/144.webp";
const ph145 = "../../assets/images/Result/CSE 2022/145.webp";
const ph146 = "../../assets/images/Result/CSE 2022/146.webp";
const ph147 = "../../assets/images/Result/CSE 2022/147.webp";
const ph148 = "../../assets/images/Result/CSE 2022/148.webp";
const ph149 = "../../assets/images/Result/CSE 2022/149.webp";
const ph150 = "../../assets/images/Result/CSE 2022/150.webp";
const ph151 = "../../assets/images/Result/CSE 2022/151.webp";
const ph152 = "../../assets/images/Result/CSE 2022/152.webp";
const ph153 = "../../assets/images/Result/CSE 2022/153.webp";
const ph154 = "../../assets/images/Result/CSE 2022/154.webp";
const ph155 = "../../assets/images/Result/CSE 2022/155.webp";
const ph156 = "../../assets/images/Result/CSE 2022/156.webp";
const ph157 = "../../assets/images/Result/CSE 2022/157.webp";
const ph158 = "../../assets/images/Result/CSE 2022/158.webp";
const ph159 = "../../assets/images/Result/CSE 2022/159.webp";
const ph160 = "../../assets/images/Result/CSE 2022/160.webp";
const ph161 = "../../assets/images/Result/CSE 2022/161.webp";
const ph162 = "../../assets/images/Result/CSE 2022/162.webp";
const ph163 = "../../assets/images/Result/CSE 2022/163.webp";
const ph164 = "../../assets/images/Result/CSE 2022/164.webp";
const ph165 = "../../assets/images/Result/CSE 2022/165.webp";
const ph166 = "../../assets/images/Result/CSE 2022/166.webp";
const ph167 = "../../assets/images/Result/CSE 2022/167.webp";
const ph168 = "../../assets/images/Result/CSE 2022/168.webp";
const ph169 = "../../assets/images/Result/CSE 2022/169.webp";
const ph170 = "../../assets/images/Result/CSE 2022/170.webp";
const ph171 = "../../assets/images/Result/CSE 2022/171.webp";
const ph172 = "../../assets/images/Result/CSE 2022/172.webp";
const ph173 = "../../assets/images/Result/CSE 2022/173.webp";
const ph174 = "../../assets/images/Result/CSE 2022/174.webp";
const ph175 = "../../assets/images/Result/CSE 2022/175.webp";
const ph176 = "../../assets/images/Result/CSE 2022/176.webp";
const ph177 = "../../assets/images/Result/CSE 2022/177.webp";
const ph178 = "../../assets/images/Result/CSE 2022/178.webp";
const ph179 = "../../assets/images/Result/CSE 2022/179.webp";
const ph180 = "../../assets/images/Result/CSE 2022/180.webp";
const ph181 = "../../assets/images/Result/CSE 2022/181.webp";
const ph182 = "../../assets/images/Result/CSE 2022/182.webp";
const ph183 = "../../assets/images/Result/CSE 2022/183.webp";
const ph184 = "../../assets/images/Result/CSE 2022/184.webp";
const ph185 = "../../assets/images/Result/CSE 2022/185.webp";
const ph186 = "../../assets/images/Result/CSE 2022/186.webp";
const ph187 = "../../assets/images/Result/CSE 2022/187.webp";
const ph188 = "../../assets/images/Result/CSE 2022/188.webp";
const ph189 = "../../assets/images/Result/CSE 2022/189.webp";
const ph190 = "../../assets/images/Result/CSE 2022/190.webp";
const ph191 = "../../assets/images/Result/CSE 2022/191.webp";
const ph192 = "../../assets/images/Result/CSE 2022/192.webp";
const ph193 = "../../assets/images/Result/CSE 2022/193.webp";
const ph194 = "../../assets/images/Result/CSE 2022/194.webp";
const ph195 = "../../assets/images/Result/CSE 2022/195.webp";
const ph196 = "../../assets/images/Result/CSE 2022/196.webp";
const ph197 = "../../assets/images/Result/CSE 2022/197.webp";
const ph198 = "../../assets/images/Result/CSE 2022/198.webp";
const ph199 = "../../assets/images/Result/CSE 2022/199.webp";
const ph200 = "../../assets/images/Result/CSE 2022/200.webp";
const ph201 = "../../assets/images/Result/CSE 2022/201.webp";
const ph202 = "../../assets/images/Result/CSE 2022/202.webp";
const ph203 = "../../assets/images/Result/CSE 2022/203.webp";
const ph204 = "../../assets/images/Result/CSE 2022/204.webp";
const ph205 = "../../assets/images/Result/CSE 2022/205.webp";
const ph206 = "../../assets/images/Result/CSE 2022/206.webp";
const ph207 = "../../assets/images/Result/CSE 2022/207.webp";
const ph208 = "../../assets/images/Result/CSE 2022/208.webp";
const ph209 = "../../assets/images/Result/CSE 2022/209.webp";
const ph210 = "../../assets/images/Result/CSE 2022/210.webp";
const ph211 = "../../assets/images/Result/CSE 2022/211.webp";
const ph212 = "../../assets/images/Result/CSE 2022/212.webp";
const ph213 = "../../assets/images/Result/CSE 2022/213.webp";
const ph214 = "../../assets/images/Result/CSE 2022/214.webp";
const ph215 = "../../assets/images/Result/CSE 2022/215.webp";
const ph216 = "../../assets/images/Result/CSE 2022/216.webp";
const ph217 = "../../assets/images/Result/CSE 2022/217.webp";
const ph218 = "../../assets/images/Result/CSE 2022/218.webp";
const ph219 = "../../assets/images/Result/CSE 2022/219.webp";
const ph220 = "../../assets/images/Result/CSE 2022/220.webp";
const ph221 = "../../assets/images/Result/CSE 2022/221.webp";
const ph222 = "../../assets/images/Result/CSE 2022/222.webp";
const ph223 = "../../assets/images/Result/CSE 2022/223.webp";
const ph224 = "../../assets/images/Result/CSE 2022/224.webp";
const ph225 = "../../assets/images/Result/CSE 2022/225.webp";
const ph226 = "../../assets/images/Result/CSE 2022/226.webp";
const ph227 = "../../assets/images/Result/CSE 2022/227.webp";
const ph228 = "../../assets/images/Result/CSE 2022/228.webp";
const ph229 = "../../assets/images/Result/CSE 2022/229.webp";
const ph230 = "../../assets/images/Result/CSE 2022/230.webp";
const ph231 = "../../assets/images/Result/CSE 2022/231.webp";
const ph232 = "../../assets/images/Result/CSE 2022/232.webp";
const ph233 = "../../assets/images/Result/CSE 2022/233.webp";
const ph234 = "../../assets/images/Result/CSE 2022/234.webp";
const ph235 = "../../assets/images/Result/CSE 2022/235.webp";
const ph236 = "../../assets/images/Result/CSE 2022/236.webp";
const ph237 = "../../assets/images/Result/CSE 2022/237.webp";
const ph238 = "../../assets/images/Result/CSE 2022/238.webp";
const ph239 = "../../assets/images/Result/CSE 2022/239.webp";
const ph240 = "../../assets/images/Result/CSE 2022/240.webp";
const ph241 = "../../assets/images/Result/CSE 2022/241.webp";
const ph242 = "../../assets/images/Result/CSE 2022/242.webp";
const ph243 = "../../assets/images/Result/CSE 2022/243.webp";
const ph244 = "../../assets/images/Result/CSE 2022/244.webp";
const ph245 = "../../assets/images/Result/CSE 2022/245.webp";
const ph246 = "../../assets/images/Result/CSE 2022/246.webp";
const ph247 = "../../assets/images/Result/CSE 2022/247.webp";
const ph248 = "../../assets/images/Result/CSE 2022/248.webp";
const ph249 = "../../assets/images/Result/CSE 2022/249.webp";
const ph250 = "../../assets/images/Result/CSE 2022/250.webp";
const ph251 = "../../assets/images/Result/CSE 2022/251.webp";
const ph252 = "../../assets/images/Result/CSE 2022/252.webp";
const ph253 = "../../assets/images/Result/CSE 2022/253.webp";
const ph254 = "../../assets/images/Result/CSE 2022/254.webp";
const ph255 = "../../assets/images/Result/CSE 2022/255.webp";
const ph256 = "../../assets/images/Result/CSE 2022/256.webp";
const ph257 = "../../assets/images/Result/CSE 2022/257.webp";
const ph258 = "../../assets/images/Result/CSE 2022/258.webp";
const ph259 = "../../assets/images/Result/CSE 2022/259.webp";
const ph260 = "../../assets/images/Result/CSE 2022/260.webp";
const ph261 = "../../assets/images/Result/CSE 2022/261.webp";
const ph262 = "../../assets/images/Result/CSE 2022/262.webp";
const ph263 = "../../assets/images/Result/CSE 2022/263.webp";
const ph264 = "../../assets/images/Result/CSE 2022/264.webp";
const ph265 = "../../assets/images/Result/CSE 2022/265.webp";
const ph266 = "../../assets/images/Result/CSE 2022/266.webp";
const ph267 = "../../assets/images/Result/CSE 2022/267.webp";
const ph268 = "../../assets/images/Result/CSE 2022/268.webp";
const ph269 = "../../assets/images/Result/CSE 2022/269.webp";
const ph270 = "../../assets/images/Result/CSE 2022/270.webp";
const ph271 = "../../assets/images/Result/CSE 2022/271.webp";
const ph272 = "../../assets/images/Result/CSE 2022/272.webp";
const ph273 = "../../assets/images/Result/CSE 2022/273.webp";
const ph274 = "../../assets/images/Result/CSE 2022/274.webp";
const ph275 = "../../assets/images/Result/CSE 2022/275.webp";
const ph276 = "../../assets/images/Result/CSE 2022/276.webp";
const ph277 = "../../assets/images/Result/CSE 2022/277.webp";
const ph278 = "../../assets/images/Result/CSE 2022/278.webp";
const ph279 = "../../assets/images/Result/CSE 2022/279.webp";
const ph280 = "../../assets/images/Result/CSE 2022/280.webp";
const ph281 = "../../assets/images/Result/CSE 2022/281.webp";
const ph282 = "../../assets/images/Result/CSE 2022/282.webp";
const ph283 = "../../assets/images/Result/CSE 2022/283.webp";
const ph284 = "../../assets/images/Result/CSE 2022/284.webp";
const ph285 = "../../assets/images/Result/CSE 2022/285.webp";
const ph286 = "../../assets/images/Result/CSE 2022/286.webp";
const ph287 = "../../assets/images/Result/CSE 2022/287.webp";
const ph288 = "../../assets/images/Result/CSE 2022/288.webp";
const ph289 = "../../assets/images/Result/CSE 2022/289.webp";
const ph290 = "../../assets/images/Result/CSE 2022/290.webp";
const ph291 = "../../assets/images/Result/CSE 2022/291.webp";
const ph292 = "../../assets/images/Result/CSE 2022/292.webp";
const ph293 = "../../assets/images/Result/CSE 2022/293.webp";
const ph294 = "../../assets/images/Result/CSE 2022/294.webp";
const ph295 = "../../assets/images/Result/CSE 2022/295.webp";
const ph296 = "../../assets/images/Result/CSE 2022/296.webp";
const ph297 = "../../assets/images/Result/CSE 2022/297.webp";
const ph298 = "../../assets/images/Result/CSE 2022/298.webp";
const ph299 = "../../assets/images/Result/CSE 2022/299.webp";
const ph300 = "../../assets/images/Result/CSE 2022/300.webp";
const ph301 = "../../assets/images/Result/CSE 2022/301.webp";
const ph302 = "../../assets/images/Result/CSE 2022/302.webp";
const ph303 = "../../assets/images/Result/CSE 2022/303.webp";
const ph304 = "../../assets/images/Result/CSE 2022/304.webp";
const ph305 = "../../assets/images/Result/CSE 2022/305.webp";
const ph306 = "../../assets/images/Result/CSE 2022/306.webp";
const ph307 = "../../assets/images/Result/CSE 2022/307.webp";
const ph308 = "../../assets/images/Result/CSE 2022/308.webp";
const ph309 = "../../assets/images/Result/CSE 2022/309.webp";
const ph310 = "../../assets/images/Result/CSE 2022/310.webp";
const ph311 = "../../assets/images/Result/CSE 2022/311.webp";
const ph312 = "../../assets/images/Result/CSE 2022/312.webp";
const ph313 = "../../assets/images/Result/CSE 2022/313.webp";
const ph314 = "../../assets/images/Result/CSE 2022/314.webp";
const ph315 = "../../assets/images/Result/CSE 2022/315.webp";
const ph316 = "../../assets/images/Result/CSE 2022/316.webp";
const ph317 = "../../assets/images/Result/CSE 2022/317.webp";
const ph318 = "../../assets/images/Result/CSE 2022/318.webp";
const ph319 = "../../assets/images/Result/CSE 2022/319.webp";
const ph320 = "../../assets/images/Result/CSE 2022/320.webp";
const ph321 = "../../assets/images/Result/CSE 2022/321.webp";
const ph322 = "../../assets/images/Result/CSE 2022/322.webp";
const ph323 = "../../assets/images/Result/CSE 2022/323.webp";
const ph324 = "../../assets/images/Result/CSE 2022/324.webp";
const ph325 = "../../assets/images/Result/CSE 2022/325.webp";
const ph326 = "../../assets/images/Result/CSE 2022/326.webp";
const ph327 = "../../assets/images/Result/CSE 2022/327.webp";
const ph328 = "../../assets/images/Result/CSE 2022/328.webp";
const ph329 = "../../assets/images/Result/CSE 2022/329.webp";
const ph330 = "../../assets/images/Result/CSE 2022/330.webp";
const ph331 = "../../assets/images/Result/CSE 2022/331.webp";
const ph332 = "../../assets/images/Result/CSE 2022/332.webp";
const ph333 = "../../assets/images/Result/CSE 2022/333.webp";

// UPSC 2023 Toppers 
const ph23t1 = "../../assets/images/Result/CSE2023/14-SHAURYA-ARORA.jpg";
const ph23t2 = "../../assets/images/Result/CSE2023/15-KUNAL RASTOGI.jpg";
const ph23t3 = "../../assets/images/Result/CSE2023/16-AYANJAIN.jpg";
const ph23t4 = "../../assets/images/Result/CSE2023/19-SHIVAM KUMAR.jpg";
const ph23t5 = "../../assets/images/Result/CSE2023/23-SAURABH SHARMA.jpg";
const ph23t6 = "../../assets/images/Result/CSE2023/24-PRAJNANANDANGIRI.jpg";
const ph23t7 = "../../assets/images/Result/CSE2023/25-RITIKA VERMA.jpg";
const ph23t8 = "../../assets/images/Result/CSE2023/31-VISHNU SASIKUMAR.jpg";
const ph23t9 = "../../assets/images/Result/CSE2023/34-ZUFISHAN HAQUE.jpg";
const ph23t10 = "../../assets/images/Result/CSE2023/36-AYUSHI PRADHAN.jpg";
const ph23t11 = "../../assets/images/Result/CSE2023/40-ARCHANA P P.jpg";
const ph23t12 = "../../assets/images/Result/CSE2023/41-T BHUVANESHRAM.jpg";
const ph23t13 = "../../assets/images/Result/CSE2023/42-KHODE SAMEER PRAKASH.jpg";
const ph23t14 = "../../assets/images/Result/CSE2023/44-AKANCHHA SINGH.jpg";
const ph23t15 = "../../assets/images/Result/CSE2023/55-YOGESH DILHOR.jpg";
const ph23t16 = "../../assets/images/Result/CSE2023/60-ABHIMANYU MALIK.jpg";
const ph23t17 = "../../assets/images/Result/CSE2023/62-ATUL TYAGI.jpg";
const ph23t18 = "../../assets/images/Result/CSE2023/64-VINOTHINI C.jpg";
const ph23t19 = "../../assets/images/Result/CSE2023/66-YOGESH KUMAR MEENA.jpg";
const ph23t20 = "../../assets/images/Result/CSE2023/68-KASTURI SHA.jpg";
const ph23t21 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t22 = "../../assets/images/Result/CSE2023/71-FABI RASHEED.jpg";
const ph23t23 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t24 = "../../assets/images/Result/CSE2023/78-PRASHANTH-S.jpg";
const ph23t25 = "../../assets/images/Result/CSE2023/79-ESHANI ANAND.jpg";
const ph23t26 = "../../assets/images/Result/CSE2023/83-SUBHADHARSHINI M.jpg";
const ph23t27 = "../../assets/images/Result/CSE2023/84-MANYA CHAUHAN.jpg";
const ph23t28 = "../../assets/images/Result/CSE2023/86-DEEPESH SINGH KAIRA.jpg";
const ph23t29 = "../../assets/images/Result/CSE2023/93-ANNIE GEORGE.jpg";
const ph23t30 = "../../assets/images/Result/CSE2023/97-AAYUSHI BANSAL.jpg";
const ph23t31 = "../../assets/images/Result/CSE2023/100-VIJETA B HOSAMANI.jpg";
const ph23t32 = "../../assets/images/Result/CSE2023/103-RAJIV AGARWAL.jpg";
const ph23t33 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t34 = "../../assets/images/Result/CSE2023/110-AMRITANSHU NAYAK.jpg";
const ph23t35 = "../../assets/images/Result/CSE2023/111-ARFA USMANI.jpg";
const ph23t36 = "../../assets/images/Result/CSE2023/112-G SAHI DARSINI.jpg";
const ph23t37 = "../../assets/images/Result/CSE2023/114-SIDDHANT KUMAR.jpg";
const ph23t38 = "../../assets/images/Result/CSE2023/120-MANOJ KUMAR.jpg";
const ph23t39 = "../../assets/images/Result/CSE2023/121-SHASWAT AGARWAL.jpg";
const ph23t40 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t41 = "../../assets/images/Result/CSE2023/134-ANJNA DAHIYA.jpg";
const ph23t42 = "../../assets/images/Result/CSE2023/143-NITHILA PRIYANTHI S.jpg";
const ph23t43 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t44 = "../../assets/images/Result/CSE2023/152-VENKATESHWARAN R.jpg";
const ph23t45 = "../../assets/images/Result/CSE2023/157-SYED ADEEL MOHSIN.jpg";
const ph23t46 = "../../assets/images/Result/CSE2023/158-NITESH-KUMAR-MISHRA.jpg";
const ph23t47 = "../../assets/images/Result/CSE2023/160-NAGENDRA BABU KUMAR.jpg";
const ph23t48 = "../../assets/images/Result/CSE2023/161-RAJENDRA-BISHNOI.jpg";
const ph23t49 = "../../assets/images/Result/CSE2023/164-SHIVANSH-SINGH.jpg";
const ph23t50 = "../../assets/images/Result/CSE2023/167-RISHABH-RAJ-DEV.jpg";
const ph23t51 = "../../assets/images/Result/CSE2023/169-VINEETH LOHIDAKSHAN.jpg";
const ph23t52 = "../../assets/images/Result/CSE2023/175-NEHAA-K.jpg";
const ph23t53 = "../../assets/images/Result/CSE2023/179-AMRUTHA S KUMAR.jpg";
const ph23t54 = "../../assets/images/Result/CSE2023/186-SANKET KUMAR.jpg";
const ph23t55 = "../../assets/images/Result/CSE2023/192-MOHIT-GUPTA.jpg";
const ph23t56 = "../../assets/images/Result/CSE2023/196-G AKSHAY DEEPAK.jpg";
const ph23t57 = "../../assets/images/Result/CSE2023/201-SURBHI-PATHAK.jpg";
const ph23t58 = "../../assets/images/Result/CSE2023/204-SHUBHRA-PANDA.jpg";
const ph23t59 = "../../assets/images/Result/CSE2023/205-ANJIT A NAYAR.jpg";
const ph23t60 = "../../assets/images/Result/CSE2023/210-ANURAG-CHOPRA.jpg";
const ph23t61 = "../../assets/images/Result/CSE2023/211-MADHAV-AGARWAL.jpg";
const ph23t62 = "../../assets/images/Result/CSE2023/212-AMITEJ-PANGTEY.jpg";
const ph23t63 = "../../assets/images/Result/CSE2023/215-MANISH-BHARDWAJ.jpg";
const ph23t64 = "../../assets/images/Result/CSE2023/220-ANAKHA K VIJAY.jpg";
const ph23t65 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t66 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t67 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t68 = "../../assets/images/Result/CSE2023/230-RICKY-LOHKAR-PRADHAN.jpg";
const ph23t69 = "../../assets/images/Result/CSE2023/235-MANJIMA P.jpg";
const ph23t70 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t71 = "../../assets/images/Result/CSE2023/243-TEJAS-K.jpg";
const ph23t72 = "../../assets/images/Result/CSE2023/244-KAANCHI-SINGHAL.jpg";
const ph23t73 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t74 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t75 = "../../assets/images/Result/CSE2023/260-SHIVANSH-ASTHANA.jpg";
const ph23t76 = "../../assets/images/Result/CSE2023/267-UNHALE-ASHISH-VIDHYADHAR.jpg";
const ph23t77 = "../../assets/images/Result/CSE2023/269-TANIA-MISHRA.jpg";
const ph23t78 = "../../assets/images/Result/CSE2023/271-PRERNA-SINGH.jpg";
const ph23t79 = "../../assets/images/Result/CSE2023/272-HARSHIT-VERMA.jpg";
const ph23t80 = "../../assets/images/Result/CSE2023/279-TUSHAR-NEGI.jpg";
const ph23t81 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t82 = "../../assets/images/Result/CSE2023/289-CHANDAR-PRABHA-SHARMA.jpg";
const ph23t83 = "../../assets/images/Result/CSE2023/291-SACHIN-RAHAR.jpg";
const ph23t84 = "../../assets/images/Result/CSE2023/294-SURAJ-KUMAR.jpg";
const ph23t85 = "../../assets/images/Result/CSE2023/297-ANKIT-AGRAWAL.jpg";
const ph23t86 = "../../assets/images/Result/CSE2023/298-SHUBHANSHI-SINGH.jpg";
const ph23t87 = "../../assets/images/Result/CSE2023/299-KANALA-CHIRANJEEVI-NAGA-VENKAT.jpg";
const ph23t88 = "../../assets/images/Result/CSE2023/300-SHIVIKA-HANS.jpg";
const ph23t89 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t90 = "../../assets/images/Result/CSE2023/314-VIGNESH-T-A.jpg";
const ph23t91 = "../../assets/images/Result/CSE2023/317-FATHIMA-SHIMNA-PARAVATH.jpg";
const ph23t92 = "../../assets/images/Result/CSE2023/318-RANA-DEY.jpg";
const ph23t93 = "../../assets/images/Result/CSE2023/321-BUDDHI AKHIL.jpg";
const ph23t94 = "../../assets/images/Result/CSE2023/322-MARIANA SHARON F.jpg";
const ph23t95 = "../../assets/images/Result/CSE2023/323-SHAHIDA BEGUM S.jpg";
const ph23t96 = "../../assets/images/Result/CSE2023/324-JAHNAVI.jpg";
const ph23t97 = "../../assets/images/Result/CSE2023/326-JIGYASU AGRAWAL.jpg";
const ph23t98 = "../../assets/images/Result/CSE2023/329-KARTHIK RAJA K M.jpg";
const ph23t99 = "../../assets/images/Result/CSE2023/331-AKHIL T.jpg";
const ph23t100 = "../../assets/images/Result/CSE2023/333-DEVANSH MOHAN DWIVEDI.jpg";
const ph23t101 = "../../assets/images/Result/CSE2023/336-SINDHU N RAGHAVAN.jpg";
const ph23t102 = "../../assets/images/Result/CSE2023/339-AREEBA NOMAAN.jpg";
const ph23t103 = "../../assets/images/Result/CSE2023/346-BRATATI DUTTA.jpg";
const ph23t104 = "../../assets/images/Result/CSE2023/348-ARAVIND KUMAR T.jpg";
const ph23t105 = "../../assets/images/Result/CSE2023/349-SIVASAKTHIVEL C.jpg";
const ph23t106 = "../../assets/images/Result/CSE2023/354-LINDHIYA L AN.jpg";
const ph23t107 = "../../assets/images/Result/CSE2023/362-JHA SAMIXA SATYENDRA.jpg";
const ph23t108 = "../../assets/images/Result/CSE2023/364-JATIN KUMAR.jpg";
const ph23t109 = "../../assets/images/Result/CSE2023/371-SHIKHAR NAUTIYAL.jpg";
const ph23t110 = "../../assets/images/Result/CSE2023/374-MD TABISH HASAN.jpg";
const ph23t111 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t112 = "../../assets/images/Result/CSE2023/383-NEETI AGRAWAL.jpg";
const ph23t113 = "../../assets/images/Result/CSE2023/387-PRIYANKA PRIYADHARSHINI.jpg";
const ph23t114 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t115 = "../../assets/images/Result/CSE2023/391-GOUTAM THAKURI.jpg";
const ph23t116 = "../../assets/images/Result/CSE2023/393-VARAN AGARWAL.jpg";
const ph23t117 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t118 = "../../assets/images/Result/CSE2023/400-ARUN BALGOTRA.jpg";
const ph23t119 = "../../assets/images/Result/CSE2023/404-MUKILAN R.jpg";
const ph23t120 = "../../assets/images/Result/CSE2023/407-GAURAV SINGHAL.jpg";
const ph23t121 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t122 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t123 = "../../assets/images/Result/CSE2023/429-ROOPAK SHARMA.jpg";
const ph23t124 = "../../assets/images/Result/CSE2023/430-ISSAC JOSE.jpg";
const ph23t125 = "../../assets/images/Result/CSE2023/432-CHANDRESHKUMAR SHANKHALA.jpg";
const ph23t126 = "../../assets/images/Result/CSE2023/437-KULKARNI-ANIKET-LAXMIKANT.jpg";
const ph23t127 = "../../assets/images/Result/CSE2023/439-AKSHAY DILEEP.jpg";
const ph23t128 = "../../assets/images/Result/CSE2023/440-KRUPA-A-JAIN.jpg";
const ph23t129 = "../../assets/images/Result/CSE2023/442-PRIYANSHU-AGARWAL.jpg";
const ph23t130 = "../../assets/images/Result/CSE2023/444-GOBBILLA KRISHNASREEVASTAV.jpg";
const ph23t131 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t132 = "../../assets/images/Result/CSE2023/449-ASWINI-S.jpg";
const ph23t133 = "../../assets/images/Result/CSE2023/459-SHASHANTH-N-M.jpg";
const ph23t134 = "../../assets/images/Result/CSE2023/466-SOURAV-DAS.jpg";
const ph23t135 = "../../assets/images/Result/CSE2023/469-ZOHRA-BANU.jpg";
const ph23t136 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t137 = "../../assets/images/Result/CSE2023/481-MD ASIM MUJTEBA.jpg";
const ph23t138 = "../../assets/images/Result/CSE2023/483-VAIBHAV-JINDAL.jpg";
const ph23t139 = "../../assets/images/Result/CSE2023/488-PATOLIYA-RAJ-BHIKHUBHAI.jpg";
const ph23t140 = "../../assets/images/Result/CSE2023/489-HARSHVARDHAN PANDEY.jpg";
const ph23t141 = "../../assets/images/Result/CSE2023/492-SWATI-MOHAN-RATHOD.jpg";
const ph23t142 = "../../assets/images/Result/CSE2023/493-DONAKA-PRUDHVI-RAJ-KUMAR.jpg";
const ph23t143 = "../../assets/images/Result/CSE2023/496-PATIL-LOKESH-MANOHAR.jpg";
const ph23t144 = "../../assets/images/Result/CSE2023/501-AMIT-KUMAR.jpg";
const ph23t145 = "../../assets/images/Result/CSE2023/512-MOHAMMAD AFTAB ALAM.jpg";
const ph23t146 = "../../assets/images/Result/CSE2023/513-SATHYANANDHI-G.jpg";
const ph23t147 = "../../assets/images/Result/CSE2023/514-ANJALI-SU-GA.jpg";
const ph23t148 = "../../assets/images/Result/CSE2023/515-RAJAT-TRIPATHI.jpg";
const ph23t149 = "../../assets/images/Result/CSE2023/521-HARSHIT-SRIVASTAVA.jpg";
const ph23t150 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t151 = "../../assets/images/Result/CSE2023/533-PATIL-NEHA-NANDKUMAR.jpg";
const ph23t152 = "../../assets/images/Result/CSE2023/540-AVINASH CHOUDHARY.jpg";
const ph23t153 = "../../assets/images/Result/CSE2023/543-CAROLYN-CHINGTHIANMAWI.jpg";
const ph23t154 = "../../assets/images/Result/CSE2023/551-MOHAN-MANGAWA.jpg";
const ph23t155 = "../../assets/images/Result/CSE2023/559-DEVIKRISHNA-P.jpg";
const ph23t156 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t157 = "../../assets/images/Result/CSE2023/561-OORMILA-J-S.jpg";
const ph23t158 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t159 = "../../assets/images/Result/CSE2023/567-NAVKIRAN-KAUR.jpg";
const ph23t160 = "../../assets/images/Result/CSE2023/570-CHANDRU M.jpg";
const ph23t161 = "../../assets/images/Result/CSE2023/573-KATHIRAVAN-E.jpg";
const ph23t162 = "../../assets/images/Result/CSE2023/577-ASWANTH RAJ.jpg";
const ph23t163 = "../../assets/images/Result/CSE2023/579-KARTHIKEYAN-A-K.jpg";
const ph23t164 = "../../assets/images/Result/CSE2023/587-RAMAREDDIPETA-RAJINIKANTH.jpg";
const ph23t165 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t166 = "../../assets/images/Result/CSE2023/592-KATYAYANI-SINGH.jpg";
const ph23t167 = "../../assets/images/Result/CSE2023/593-JOSHI-VIKRAM-NARASINHA.jpg";
const ph23t168 = "../../assets/images/Result/CSE2023/594-ANKITA P.jpg";
const ph23t169 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t170 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t171 = "../../assets/images/Result/CSE2023/602-ANSHU-ABHISHEK.jpg";
const ph23t172 = "../../assets/images/Result/CSE2023/608-PRASANNA-KUMAR-M-V.jpg";
const ph23t173 = "../../assets/images/Result/CSE2023/609-HEMANT-SINGH.jpg";
const ph23t174 = "../../assets/images/Result/CSE2023/611-RAJ KUMAR JAYARAJU.jpg";
const ph23t175 = "../../assets/images/Result/CSE2023/615-Manas-Utpal.jpg";
const ph23t176 = "../../assets/images/Result/CSE2023/625-RAVI-MEENA.jpg";
const ph23t177 = "../../assets/images/Result/CSE2023/627-VADTHYAVATH-YASHWANTH-NAIK.jpg";
const ph23t178 = "../../assets/images/Result/CSE2023/629-SANSKAR-NILAKSH-GUPTA.jpg";
const ph23t179 = "../../assets/images/Result/CSE2023/632-ASHI-TOMAR.jpg";
const ph23t180 = "../../assets/images/Result/CSE2023/640-ANUPRIYA-RAI.jpg";
const ph23t181 = "../../assets/images/Result/CSE2023/643-LAXMAN-ANAND.jpg";
const ph23t182 = "../../assets/images/Result/CSE2023/645-AMAN-SAURABH.jpg";
const ph23t183 = "../../assets/images/Result/CSE2023/646-BALAJI-S.jpg";
const ph23t184 = "../../assets/images/Result/CSE2023/653-KAMLESH-KUMAWAT.jpg";
const ph23t185 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t186 = "../../assets/images/Result/CSE2023/664-ANILIN-JOBI.jpg";
const ph23t187 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t188 = "../../assets/images/Result/CSE2023/668-THEJAS-N.jpg";
const ph23t189 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t190 = "../../assets/images/Result/CSE2023/678-S-AJAY-KIRAN.jpg";
const ph23t191 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t192 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t193 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t194 = "../../assets/images/Result/CSE2023/683-VINOTH-A-R.jpg";
const ph23t195 = "../../assets/images/Result/CSE2023/694-PRAJWAL-CHAURASIA.jpg";
const ph23t196 = "../../assets/images/Result/CSE2023/695-SHYAMALA-T.jpg";
const ph23t197 = "../../assets/images/Result/CSE2023/698-JAYAVANI-M.jpg";
const ph23t198 = "../../assets/images/Result/CSE2023/700-NITIN CHANDROL.jpg";
const ph23t199 = "../../assets/images/Result/CSE2023/701-SAYANTH-K.jpg";
const ph23t200 = "../../assets/images/Result/CSE2023/707-AYUSH-JAISWAL.jpg";
const ph23t201 = "../../assets/images/Result/CSE2023/712-S SAIKIRAN.jpg";
const ph23t202 = "../../assets/images/Result/CSE2023/715-BINAY-GARG.jpg";
const ph23t203 = "../../assets/images/Result/CSE2023/731-CHANDAN B S.jpg";
const ph23t204 = "../../assets/images/Result/CSE2023/739-KOLANUPAKA-SAHANA.jpg";
const ph23t205 = "../../assets/images/Result/CSE2023/743-KOTE ANIL KUMAR.jpg";
const ph23t206 = "../../assets/images/Result/CSE2023/748-SHRISHTI-DEEP.jpg";
const ph23t207 = "../../assets/images/Result/CSE2023/753-KAJAL-CHAUHAN.jpg";
const ph23t208 = "../../assets/images/Result/CSE2023/754-ROSHNI T S.jpg";
const ph23t209 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t210 = "../../assets/images/Result/CSE2023/764-KRISHAN-TIWARI.jpg";
const ph23t211 = "../../assets/images/Result/CSE2023/770-MOHD-ASHFAQ.jpg";
const ph23t212 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t213 = "../../assets/images/Result/CSE2023/772-BIBHANSU-KUMAR-RAY.jpg";
const ph23t214 = "../../assets/images/Result/CSE2023/776-PATEL-DEEP-RAJESHKUMAR.jpg";
const ph23t215 = "../../assets/images/Result/CSE2023/779-HIMANSHU-GARG.jpg";
const ph23t216 = "../../assets/images/Result/CSE2023/785-RITU.jpg";
const ph23t217 = "../../assets/images/Result/CSE2023/787-THEJASWINI-N.jpg";
const ph23t218 = "../../assets/images/Result/CSE2023/789-DIMPLE-KAUSHIK.jpg";
const ph23t219 = "../../assets/images/Result/CSE2023/790-REKULWAR-SUBHAM.jpg";
const ph23t220 = "../../assets/images/Result/CSE2023/792-HAVISH-C.jpg";
const ph23t221 = "../../assets/images/Result/CSE2023/795-PUNEET S.jpg";
const ph23t222 = "../../assets/images/Result/CSE2023/796-OVIYA-K.jpg";
const ph23t223 = "../../assets/images/Result/CSE2023/804-RAHUL-J-PATIL.jpg";
const ph23t224 = "../../assets/images/Result/CSE2023/805-SIMRAN.jpg";
const ph23t225 = "../../assets/images/Result/CSE2023/807-MANOJ-KUMAR.jpg";
const ph23t226 = "../../assets/images/Result/CSE2023/812-PARAMITA MALAKAR.jpg";
const ph23t227 = "../../assets/images/Result/CSE2023/814-VASUNDHARA-CHAUDHRY.jpg";
const ph23t228 = "../../assets/images/Result/CSE2023/820-NAHUSH YADAV.jpg";
const ph23t229 = "../../assets/images/Result/CSE2023/821-BADABHAGNI-VINEESHA.jpg";
const ph23t230 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t231 = "../../assets/images/Result/CSE2023/827-SWATHY-S.jpg";
const ph23t232 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t233 = "../../assets/images/Result/CSE2023/830-AADHA-SANDEEP-KUMAR.jpg";
const ph23t234 = "../../assets/images/Result/CSE2023/832-INDUMATHI-K.jpg";
const ph23t235 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t236 = "../../assets/images/Result/CSE2023/851-INBA-S.jpg";
const ph23t237 = "../../assets/images/Result/CSE2023/857-SHUBHAM-KUMAR-MAHATO.jpg";
const ph23t238 = "../../assets/images/Result/CSE2023/864-HARSAVARTHAN-V.jpg";
const ph23t239 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t240 = "../../assets/images/Result/CSE2023/874-ABHYUDAI-PRATAP.jpg";
const ph23t241 = "../../assets/images/Result/CSE2023/877-SHIVAM-SINGH.jpg";
const ph23t242 = "../../assets/images/Result/CSE2023/883-ANTARIKSH-KUMAR.jpg";
const ph23t243 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t244 = "../../assets/images/Result/CSE2023/895-GOKUL KRISHNA.jpg";
const ph23t245 = "../../assets/images/Result/CSE2023/896-KIRAN.jpg";
const ph23t246 = "../../assets/images/Result/CSE2023/897-MUKUND-KUMAR.jpg";
const ph23t247 = "../../assets/images/Result/CSE2023/899-KESARAPU-MEENA.jpg";
const ph23t248 = "../../assets/images/Result/CSE2023/900-NIKHIL-CHOUHAN.jpg";
const ph23t249 = "../../assets/images/Result/CSE2023/901-ABHISHEK K H.jpg";
const ph23t250 = "../../assets/images/Result/CSE2023/903-AMIT-MEENA.jpg";
const ph23t251 = "../../assets/images/Result/CSE2023/904-A RAGHUL.jpg";
const ph23t252 = "../../assets/images/Result/CSE2023/906-SANDEEP-SINGH.jpg";
const ph23t253 = "../../assets/images/Result/CSE2023/914-ANUPRIYA-NENAVATH.jpg";
const ph23t254 = "../../assets/images/Result/CSE2023/928-SPARSH-VERMA.jpg";
const ph23t255 = "../../assets/images/Result/CSE2023/939-GOWTHAM-G.jpg";
const ph23t256 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t257 = "../../assets/images/Result/CSE2023/956-KAJAL RAJU.jpg";
const ph23t258 = "../../assets/images/Result/CSE2023/964-NEERAJ-SONGARA.jpg";
const ph23t259 = "../../assets/images/Result/CSE2023/965-SNEHA-PANNA.jpg";
const ph23t260 = "../../assets/images/Result/CSE2023/968-MAYANK-KHARE.jpg";
const ph23t261 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t262 = "../../assets/images/Result/CSE2023/980-URVI-VERMA.jpg";
const ph23t263 = "../../assets/images/Result/CSE2023/981-SHROTE SHRUTI UTTAM.jpg";
const ph23t264 = "../../assets/images/Result/CSE2023/983-LAXMAN-MEENA.jpg";
const ph23t265 = "../../assets/images/Result/CSE2023/994-DOMINIC SOMINTHANG HAOKIP.jpg";
const ph23t266 = "../../assets/images/Result/CSE2023/995-GOVADA-NAVYA-SREE.jpg";
const ph23t267 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t268 = "../../assets/images/Result/CSE2023/17.jpg";
const ph23t269 = "../../assets/images/Result/CSE2023/1002-NEHA-VERMA.jpg";
const ph23t270 = "../../assets/images/Result/CSE2023/1014-BHANU-SHARMA.jpg";
const ph23t271 = "../../assets/images/Result/CSE2023/27-NANDALA.jpg";
// UPSC 2023 Toppers End


// UPSC 2024 Toppers End
const upscpic1 = "../../assets/images/Result/UPSC2024/AIR-8-RAJ-KRISHNA.jpg";
const upscpic2 = "../../assets/images/Result/UPSC2024/AIR-9-ADITYA.jpg";
const upscpic3 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic4 = "../../assets/images/Result/UPSC2024/AIR-23-SIVACHANDRAN.jpg";
const upscpic5 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic6 = "../../assets/images/Result/UPSC2024/AIR-28-RISHABH.jpg";
const upscpic7 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic8 = "../../assets/images/Result/UPSC2024/AIR-38-ABHISHEK-SHARMA.png";
const upscpic9 = "../../assets/images/Result/UPSC2024/AIR-39-MONICA.jpg";
const upscpic10 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic11 = "../../assets/images/Result/UPSC2024/AIR-42-PAVITHRA.jpg";
const upscpic12 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic13 = "../../assets/images/Result/UPSC2024/AIR-45-MALAVIKA-NAIR.png";
const upscpic14 = "../../assets/images/Result/UPSC2024/AIR-47-NANDANAA.jpg";
const upscpic15 = "../../assets/images/Result/UPSC2024/AIR-48-RITIKA.jpg";
const upscpic16 = "../../assets/images/Result/UPSC2024/AIR-52-SRIRUSAT.jpg";
const upscpic17 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic18 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic19 = "../../assets/images/Result/UPSC2024/AIR-60-ANJU.png";
const upscpic20 = "../../assets/images/Result/UPSC2024/AIR-65-POORVA.png";
const upscpic21 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic22 = "../../assets/images/Result/UPSC2024/AIR-78-ABHISHEK-SINGH.png";
const upscpic23 = "../../assets/images/Result/UPSC2024/AIR-79-MEGHNA.jpg";
const upscpic24 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic25 = "../../assets/images/Result/UPSC2024/AIR-95-DEVIKA.jpg";
const upscpic26 = "../../assets/images/Result/UPSC2024/AIR-106-ESHANI-ANAND.jpg";
const upscpic27 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic28 = "../../assets/images/Result/UPSC2024/AIR-120-ANUPRIYASAKYA.png";
const upscpic29 = "../../assets/images/Result/UPSC2024/AIR-125-SARANYA.jpg";
const upscpic30 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic31 = "../../assets/images/Result/UPSC2024/AIR-133-Nitisha.png";
const upscpic32 = "../../assets/images/Result/UPSC2024/AIR-139-Krishna.jpg";
const upscpic33 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic34 = "../../assets/images/Result/UPSC2024/AIR-150-PRANAV-JAIN.jpg";
const upscpic35 = "../../assets/images/Result/UPSC2024/AIR-169-RAJATH.jpg";
const upscpic36 = "../../assets/images/Result/UPSC2024/AIR-178-AYUSH-JAISWAL.png";
const upscpic37 = "../../assets/images/Result/UPSC2024/AIR-189-ANUPRIYA-RAI.jpg";
const upscpic38 = "../../assets/images/Result/UPSC2024/AIR-192-APSARA.jpg";
const upscpic39 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic40 = "../../assets/images/Result/UPSC2024/AIR-204-SHATAKSHI-SINHA.png";
const upscpic41 = "../../assets/images/Result/UPSC2024/AIR-215-DHWANI.png";
const upscpic42 = "../../assets/images/Result/UPSC2024/AIR-216-SIDDHARTH-POKHARNA.png";
const upscpic43 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic44 = "../../assets/images/Result/UPSC2024/AIR-219-PRIYA.png";
const upscpic45 = "../../assets/images/Result/UPSC2024/AIR-220-ANUSHRI-SACHAN.jpg";
const upscpic46 = "../../assets/images/Result/UPSC2024/AIR-222-AMITEJ-PANGTEY.jpg";
const upscpic47 = "../../assets/images/Result/UPSC2024/AIR-223-HEMANTH.jpg";
const upscpic48 = "../../assets/images/Result/UPSC2024/AIR-229-MUKUL.jpg";
const upscpic49 = "../../assets/images/Result/UPSC2024/AIR-235-SOHAM-SHAILENDRA.png";
const upscpic50 = "../../assets/images/Result/UPSC2024/AIR-246-AKSHAY-DILEEP.jpg";
const upscpic51 = "../../assets/images/Result/UPSC2024/AIR-259-THANIGAIARASAN.jpg";
const upscpic52 = "../../assets/images/Result/UPSC2024/AIR-260-SOURABH.jpg";
const upscpic53 = "../../assets/images/Result/UPSC2024/AIR-264-Aryan.png";
const upscpic54 = "../../assets/images/Result/UPSC2024/AIR-265-VISHNOI-DINESH-HAPURAM.jpg";
const upscpic55 = "../../assets/images/Result/UPSC2024/AIR-268-SANJAY-SRINIVASAN.jpg";
const upscpic56 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic57 = "../../assets/images/Result/UPSC2024/AIR-281-WASIM-UR-RAHMAN-.jpg";
const upscpic58 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic59 = "../../assets/images/Result/UPSC2024/AIR-288-VIKAS-BELWAL.jpg";
const upscpic60 = "../../assets/images/Result/UPSC2024/AIR-289-SANCHIT-SHARMA.jpg";      
const upscpic61 = "../../assets/images/Result/UPSC2024/AIR-290-AAYUSHI-CHAUDHARY.jpg";
const upscpic62 = "../../assets/images/Result/UPSC2024/17.jpg"; 
const upscpic63 = "../../assets/images/Result/UPSC2024/AIR-298-SAI-KIRAN.jpg";
const upscpic64 = "../../assets/images/Result/UPSC2024/AIR-300-JAYKUMAR-.jpg";
const upscpic65 = "../../assets/images/Result/UPSC2024/AIR-302-MUSKAN-GUPTA.png";
const upscpic66 = "../../assets/images/Result/UPSC2024/17.jpg"; 
const upscpic67 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic68 = "../../assets/images/Result/UPSC2024/AIR-310-LAKSHMI-MENON.png";
const upscpic69 = "../../assets/images/Result/UPSC2024/AIR-318-SATYENDRA.png";
const upscpic70 = "../../assets/images/Result/UPSC2024/AIR-320-AMIT-MEENA.png";
const upscpic71 = "../../assets/images/Result/UPSC2024/AIR-325-AYUSHI-THAKUR.png";
const upscpic72 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic73 = "../../assets/images/Result/UPSC2024/AIR-334-PAWAN-KUMAR-PANDEY.png";     
const upscpic74 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic75 = "../../assets/images/Result/UPSC2024/AIR-346---TANMAY.jpg";
const upscpic76 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic77 = "../../assets/images/Result/UPSC2024/AIR-355-VIVEK-SHUKLA.jpg";
const upscpic78 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic79 = "../../assets/images/Result/UPSC2024/AIR-360-MUDITA-AGARWAL.png";
const upscpic80 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic81 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic82 = "../../assets/images/Result/UPSC2024/AIR-374-DEVANSH-SARSWAT.png";
const upscpic83 = "../../assets/images/Result/UPSC2024/17.jpg"; 
const upscpic84 = "../../assets/images/Result/UPSC2024/AIR-384-ISHA-RANI.jpg";
const upscpic85 = "../../assets/images/Result/UPSC2024/17.jpg";     
const upscpic86 = "../../assets/images/Result/UPSC2024/AIR-390-SUMEET.png"; 
const upscpic87 = "../../assets/images/Result/UPSC2024/17.jpg";  
const upscpic88 = "../../assets/images/Result/UPSC2024/AIR-407-HARIPRASATH.jpg";  
const upscpic89 = "../../assets/images/Result/UPSC2024/17.jpg";  
const upscpic90 = "../../assets/images/Result/UPSC2024/17.jpg";  
const upscpic91 = "../../assets/images/Result/UPSC2024/AIR-415-MICHAELJOM.png";
const upscpic92 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic93 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic94 = "../../assets/images/Result/UPSC2024/AIR-424-GOKUL-R-K.jpg";    
const upscpic95 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic96 = "../../assets/images/Result/UPSC2024/AIR-445-SHAMBHAVI-TIWARI.jpg";
const upscpic97 = "../../assets/images/Result/UPSC2024/AIR-446-MADHAVI.jpg";
const upscpic98 = "../../assets/images/Result/UPSC2024/AIR-447-GOWSIK.jpg";
const upscpic99 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic100 = "../../assets/images/Result/UPSC2024/17.jpg"; 
const upscpic101 = "../../assets/images/Result/UPSC2024/AIR-464-SURYAWANSHI.jpg";
const upscpic102 = "../../assets/images/Result/UPSC2024/AIR-466-AKASH-KUMAR.png";
const upscpic103 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic104 = "../../assets/images/Result/UPSC2024/AIR-473-ANSHUL-YADAV.jpg";
const upscpic105 = "../../assets/images/Result/UPSC2024/17.jpg";    
const upscpic106 = "../../assets/images/Result/UPSC2024/AIR-486-ROHIT-RAY.jpg";
const upscpic107 = "../../assets/images/Result/UPSC2024/AIR-488-SHIVAM-YADAV.jpg";
const upscpic108 = "../../assets/images/Result/UPSC2024/AIR-490-MONA-JAKHAR.jpg";
const upscpic109 = "../../assets/images/Result/UPSC2024/AIR-494-MUKUL-GABA.png";
const upscpic110 = "../../assets/images/Result/UPSC2024/AIR-499-PRINCE-SONU.jpg";
const upscpic111 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic112 = "../../assets/images/Result/UPSC2024/AIR-502-SIVANENDHARAN.jpg";
const upscpic113 = "../../assets/images/Result/UPSC2024/AIR-505-RAMLAKHAN-GURJAR.jpg";
const upscpic114 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic115 = "../../assets/images/Result/UPSC2024/AIR-516-R-VIDYADHAR.jpg";
const upscpic116 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic117 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic118 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic119 = "../../assets/images/Result/UPSC2024/AIR-537-MURUGESAN-D.jpg";
const upscpic120 = "../../assets/images/Result/UPSC2024/17.jpg";   
const upscpic121 = "../../assets/images/Result/UPSC2024/17.jpg"; 
const upscpic122 = "../../assets/images/Result/UPSC2024/AIR-544-MADHU.png";
const upscpic123 = "../../assets/images/Result/UPSC2024/AIR-546-KAVINMOZHI.jpg";
const upscpic124 = "../../assets/images/Result/UPSC2024/AIR-547-SAKSHI-NAGAR.jpg";
const upscpic125 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic126 = "../../assets/images/Result/UPSC2024/AIR-563-OORMILA.png";
const upscpic127 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic128 = "../../assets/images/Result/UPSC2024/AIR-572-SANTHOSH-KUMAR.jpg";
const upscpic129 = "../../assets/images/Result/UPSC2024/AIR-576-ASWIN.jpg";
const upscpic130 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic131 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic132 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic133 = "../../assets/images/Result/UPSC2024/AIR-594-SAYYED-MOHD.jpg";    
const upscpic134 = "../../assets/images/Result/UPSC2024/AIR-597-AYUSHI-MALVIYA.jpg";
const upscpic135 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic136 = "../../assets/images/Result/UPSC2024/AIR-602-RITWIK-RAI.png";
const upscpic137 = "../../assets/images/Result/UPSC2024/AIR-603-ANUSREE-SATHYAN.jpg";
const upscpic138 = "../../assets/images/Result/UPSC2024/AIR-606-SHUBHAM-KUMAR.jpg";        
const upscpic139 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic140 = "../../assets/images/Result/UPSC2024/AIR-609-VIRENDER-SINGH.jpg";
const upscpic141 = "../../assets/images/Result/UPSC2024/AIR-614-KAMARAJ.jpg";
const upscpic142 = "../../assets/images/Result/UPSC2024/AIR-615-DAYANANDA-SAGAR.png";
const upscpic143 = "../../assets/images/Result/UPSC2024/AIR-617-MOHANA-DEEPIKA.jpg";
const upscpic144 = "../../assets/images/Result/UPSC2024/AIR-620-SWAPNIL-BAGAL.png";
const upscpic145 = "../../assets/images/Result/UPSC2024/AIR-621-NEELESH-KUMAR.png";
const upscpic146 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic147 = "../../assets/images/Result/UPSC2024/AIR-632-PETCHI.jpg";
const upscpic148 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic149 = "../../assets/images/Result/UPSC2024/AIR-639-ARUNPRAKASH.jpg";
const upscpic150 = "../../assets/images/Result/UPSC2024/17.jpg"; 
const upscpic151 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic152 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic153 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic154 = "../../assets/images/Result/UPSC2024/AIR-655-DAWNLYN-LAL.jpg";
const upscpic155 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic156 = "../../assets/images/Result/UPSC2024/AIR-663-ANKIT-ANAND.png";
const upscpic157 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic158 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic159 = "../../assets/images/Result/UPSC2024/AIR-680-SIDDHARTH-KRISHNA.png";
const upscpic160 = "../../assets/images/Result/UPSC2024/AIR-681-Donepudi-VijayBabu.png";
const upscpic161 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic162 = "../../assets/images/Result/UPSC2024/AIR-691-KARAN-AYAPPA.png";
const upscpic163 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic164 = "../../assets/images/Result/UPSC2024/AIR-700-M-VENKATESH-PRASAD-SAGAR.png";
const upscpic165 = "../../assets/images/Result/UPSC2024/AIR-702-ANJALI-P.jpg";
const upscpic166 = "../../assets/images/Result/UPSC2024/AIR-704-ABHAY-DESHMUKH.png";
const upscpic167 = "../../assets/images/Result/UPSC2024/AIR-708-MADHU-SURYA-M.jpg";
const upscpic168 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic169 = "../../assets/images/Result/UPSC2024/AIR-714-VISHAL-MAHAR.png";
const upscpic170 = "../../assets/images/Result/UPSC2024/AIR-717-KARTIK-KANSAL.jpg";
const upscpic171 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic172 = "../../assets/images/Result/UPSC2024/AIR-724-NIKHIL.jpg";
const upscpic173 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic174 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic175 = "../../assets/images/Result/UPSC2024/AIR-730-AJAYRAJ.png";         
const upscpic176 = "../../assets/images/Result/UPSC2024/AIR-732-SURESHKUMAR.jpg"; 
const upscpic177 = "../../assets/images/Result/UPSC2024/AIR-741-SUMIT-KUMAR-SINGH.png";     
const upscpic178 = "../../assets/images/Result/UPSC2024/AIR-745-SARAVANAKUMAR.jpg";
const upscpic179 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic180 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic181 = "../../assets/images/Result/UPSC2024/AIR-755-HARIKRISHNAN.jpg";         
const upscpic182 = "../../assets/images/Result/UPSC2024/AIR-757-PANKAJ-SONI.png"; 
const upscpic183 = "../../assets/images/Result/UPSC2024/17.jpg";     
const upscpic184 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic185 = "../../assets/images/Result/UPSC2024/AIR-778-PRAVEENKUMAR.jpg";         
const upscpic186 = "../../assets/images/Result/UPSC2024/AIR-783-FELIX.jpg"; 
const upscpic187 = "../../assets/images/Result/UPSC2024/AIR-784-HARIKRISHNAN.jpg";     
const upscpic188 = "../../assets/images/Result/UPSC2024/AIR-789-RAJDEEPGHOSH.png";
const upscpic189 = "../../assets/images/Result/UPSC2024/AIR-791-RIYAZ-WATSON.jpg";
const upscpic190 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic191 = "../../assets/images/Result/UPSC2024/AIR-800-PRANAV.jpg";
const upscpic192 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic193 = "../../assets/images/Result/UPSC2024/AIR-805-VISHALI.jpg";
const upscpic194 = "../../assets/images/Result/UPSC2024/AIR-807-SANKAR.jpg";
const upscpic195 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic196 = "../../assets/images/Result/UPSC2024/AIR-808-ADITI-PATEL.png";
const upscpic197 = "../../assets/images/Result/UPSC2024/AIR-816-NAVEENASHRI.jpg";
const upscpic198 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic199 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic200 = "../../assets/images/Result/UPSC2024/AIR-827-MADHAN.jpg";
const upscpic201 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic202 = "../../assets/images/Result/UPSC2024/AIR-829-JASPREET-KAUR.jpg";
const upscpic203 = "../../assets/images/Result/UPSC2024/AIR-838-SAJEEV.jpg";
const upscpic204 = "../../assets/images/Result/UPSC2024/AIR-845-VIKAS MEENA.png";
const upscpic205 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic206 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic207 = "../../assets/images/Result/UPSC2024/AIR-854-JAI-PARMAR.png";
const upscpic208 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic209 = "../../assets/images/Result/UPSC2024/AIR-857-ANIKET-RANJAN.png";
const upscpic210 = "../../assets/images/Result/UPSC2024/AIR-861-TAMILARASI.jpg";
const upscpic211 = "../../assets/images/Result/UPSC2024/AIR-862-KIRAN.jpg";
const upscpic212 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic213 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic214 = "../../assets/images/Result/UPSC2024/AIR-885-NIHARIKA-ARYA.png";
const upscpic215 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic216 = "../../assets/images/Result/UPSC2024/AIR-897-SOUNDARIYA.jpg";
const upscpic217 = "../../assets/images/Result/UPSC2024/AIR-904-SRIKANTH-R-.jpg";
const upscpic218 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic219 = "../../assets/images/Result/UPSC2024/AIR-906-VINUTHA.jpg";
const upscpic220 = "../../assets/images/Result/UPSC2024/AIR-907-RACHANA-MEENA.png";
const upscpic221 = "../../assets/images/Result/UPSC2024/AIR-910-HANAMANTAPPA.jpg";
const upscpic222 = "../../assets/images/Result/UPSC2024/AIR-914-GOURAV-SABHARWAL.png";
const upscpic223 = "../../assets/images/Result/UPSC2024/AIR-926-PRATHAMESH-SUNDER.png";
const upscpic224 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic225 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic226 = "../../assets/images/Result/UPSC2024/AIR-935-ABHISHEK-BAINADA.jpg";
const upscpic227 = "../../assets/images/Result/UPSC2024/AIR-938-BANOTHU-SRINIKESH.jpg";
const upscpic228 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic229 = "../../assets/images/Result/UPSC2024/AIR-951-CHALAVADI-SRAVANA-SOUMYA.png";
const upscpic230 = "../../assets/images/Result/UPSC2024/AIR-954-LOKENDRA-KUMAR.png";
const upscpic231 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic232 = "../../assets/images/Result/UPSC2024/AIR-969-LAVANYA-SP.png";
const upscpic233 = "../../assets/images/Result/UPSC2024/AIR-976-RASHMI.jpg";
const upscpic234 = "../../assets/images/Result/UPSC2024/AIR-977-LAXMI.png";
const upscpic235 = "../../assets/images/Result/UPSC2024/17.jpg";
const upscpic236 = "../../assets/images/Result/UPSC2024/AIR-981-SANDIP-SINGH.jpg";
const upscpic237 = "../../assets/images/Result/UPSC2024/AIR-982-DHANYA.png";
const upscpic238 = "../../assets/images/Result/UPSC2024/AIR-992-JITIN-GUPTA.png";
const upscpic239 = "../../assets/images/Result/UPSC2024/AIR-997-ABHISHEK-NARAYAN-SINGH.png";
const upscpic240 = "../../assets/images/Result/UPSC2024/AIR-35-SHOBHIKA-PATHAK.png";


const dummy = "../../assets/images/Result/dummy.webp";
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

const resultimages1 = [
    { Image: pic10014 , alt: "YAKSH CHAUDHARY", name: "YAKSH CHAUDHARY", dept: "AIR 6", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10015 , alt: "PREETAM KUMAR", name: "PREETAM KUMAR", dept: "AIR 9", cont: "Interview Guidance Programme" },
    { Image: pic10016 , alt: "YASHARTH SHEKHAR", name: "YASHARTH SHEKHAR", dept: "AIR 12", cont: "Interview Guidance Programme" },
    { Image: dummy   , alt: "ABHINAV J JAIN",  name: "ABHINAV J JAIN", dept: "AIR 14", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10017 , alt: "C YASWANTHKUMAR REDDY", name: "C YASWANTHKUMAR REDDY", dept: "AIR 15", cont: "Interview Guidance Programme" },
    { Image: pic10018 , alt: "ANSHU PRIYA", name: "ANSHU PRIYA", dept: "AIR 16", cont: "Interview Guidance Programme" },
    { Image: dummy   , alt: "DIKSHA JOSHI", name: "DIKSHA JOSHI", dept: "AIR 19", cont: "Interview Guidance Programme" },
    { Image: pic10019 , alt: "DILIP K KAINIKKARA", name: "DILIP K KAINIKKARA", dept: "AIR 21", cont: "Interview Guidance Programme" },
    { Image: dummy   , alt: "ASHISH", name: "ASHISH", dept: "AIR 23", cont: "Socio Interview Guidance" },
    { Image: pic10020 , alt: "PUSAPATI SAHITYA", name: "PUSAPATI SAHITYA", dept: "AIR 24", cont: "Interview Guidance Programme" },
    { Image: pic10021 , alt: "SAKSHAM GOEL", name: "SAKSHAM GOEL", dept: "AIR 27", cont: "Interview Guidance Programme" },
    { Image: pic10022 , alt: "MANTRI MOURYA BHARADWAJ", name: "MANTRI MOURYA BHARADWAJ", dept: "AIR 28", cont: "Interview Guidance Programme" },
    { Image: dummy   , alt: "BHAVISHYA", name: "BHAVISHYA", dept: "AIR 29", cont: "Interview Guidance Programme" },
    { Image: pic10023 , alt: "NAMAN GOYAL", name: "NAMAN GOYAL", dept: "AIR 30", cont: "Interview Guidance Programme" },
    { Image: pic10024 , alt: "AVINASH V", name: "AVINASH V", dept: "AIR 31", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10025 , alt: "NAVANDAR ANAY NITIN", name: "NAVANDAR ANAY NITIN", dept: "AIR 32", cont: "Interview Guidance Programme" },
    { Image: pic10026 , alt: "JASPINDER SINGH", name: "JASPINDER SINGH", dept: "AIR 33", cont: "Interview Guidance Programme" },
    { Image: pic10027 , alt: "V SANJANA SIMHA", name: "V SANJANA SIMHA", dept: "AIR 37", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10028 , alt: "KUSHAL JAIN", name: "KUSHAL JAIN", dept: "AIR 40", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10029 , alt: "SWATHI SREE T", name: "SWATHI SREE T", dept: "AIR 42", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10030 , alt: "SHUBHAM SHUKLA", name: "SHUBHAM SHUKLA", dept: "AIR 43", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10031 , alt: "ANJALI SHROTRIYA", name: "ANJALI SHROTRIYA", dept: "AIR 44", cont: "Optional Test Series & Forestry Prelims Cum Mains Batch" },
    { Image: dummy   , alt: "NAMAN KUMAR SINGLA", name: "NAMAN KUMAR SINGLA", dept: "AIR 47", cont: "Interview Guidance Programme" },
    { Image: pic10032 , alt: "DIVYANSH SINGH", name: "DIVYANSH SINGH", dept: "AIR 49", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10033 , alt: "ABHIJIT RAY", name: "ABHIJIT RAY", dept: "AIR 50", cont: "Interview Guidance Programme" },
    { Image: pic10034 , alt: "ARPIT SANGAL", name: "ARPIT SANGAL", dept: "AIR 53", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10035 , alt: "DIVYA SHAKTI", name: "DIVYA SHAKTI", dept: "AIR 58", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10036 , alt: "TIRUMANI SRI POOJA", name: "TIRUMANI SRI POOJA", dept: "AIR 62", cont: "Interview Guidance Programme" },
    { Image: pic10037 , alt: "AKHIL V MENON", name: "AKHIL V MENON", dept: "AIR 66", cont: "Interview Guidance Programme" },
    { Image: pic10038 , alt: "ANENDYA RAAJSSHRE", name: "ANENDYA RAAJSSHRE", dept: "AIR 68", cont: "Interview Guidance Programme" },
    { Image: pic10039 , alt: "SHREYA SHREE", name: "SHREYA SHREE", dept: "AIR 71", cont: "Interview Guidance Programme" },
    { Image: pic10040 , alt: "NAMRATA CHOUBEY", name: "NAMRATA CHOUBEY", dept: "AIR 73", cont: "Interview Guidance Programme" },
    { Image: pic10041 , alt: "SURBHI SINGLA", name: "SURBHI SINGLA", dept: "AIR 75", cont: "Optional Test Series & Mains Test Series (Mainstorming)" },
    { Image: pic10042 , alt: "NIKHIL MAHAJAN", name: "NIKHIL MAHAJAN", dept: "AIR 80", cont: "Interview Guidance Programme" },
    { Image: pic10043 , alt: "ISHU AGRAWAL", name: "ISHU AGRAWAL", dept: "AIR 81", cont: "Interview Guidance Programme" },
    { Image: pic10044 , alt: "ASHISH KUMAR", name: "ASHISH KUMAR", dept: "AIR 85", cont: "Interview Guidance Programme" },
    { Image: pic10045 , alt: "S SIVANANDHAM", name: "S SIVANANDHAM", dept: "AIR 87", cont: "Optional Test Series" },
    { Image: dummy ,   alt: "AMAN AGARWAL", name: "AMAN AGARWAL", dept: "AIR 88", cont: "Interview Guidance Programme" },
    { Image: pic10046 , alt: "PRAGYA JAT", name: "PRAGYA JAT", dept: "AIR 91", cont: "Interview Guidance Programme" },
    { Image: pic10047 , alt: "N J BENAKA PRASAD", name: "N J BENAKA PRASAD", dept: "AIR 92", cont: "Prelims Cum Mains Batch" },
    { Image: pic10048 , alt: "INDRASHIS DATTA", name: "INDRASHIS DATTA", dept: "AIR 94", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "ANIKET DNYANESHWAR HIRDE", name: "ANIKET DNYANESHWAR HIRDE", dept: "AIR 98", cont: "Interview Guidance Programme" },
    { Image: pic10049 , alt: "AKSHAT AAYUSH", name: "AKSHAT AAYUSH", dept: "AIR 106", cont: "Interview Guidance Programme" },
    { Image: pic10050 , alt: "PANKAJ YADAV", name: "PANKAJ YADAV", dept: "AIR 107", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "SHANTANU SUNIL MALANI", name: "SHANTANU SUNIL MALANI", dept: "AIR 113", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10051 , alt: "AJEY SINGH RATHORE", name: "AJEY SINGH RATHORE", dept: "AIR 114", cont: "Interview Guidance Programme" },
    { Image: pic10052 , alt: "SHAMBHAVI MISHRA", name: "SHAMBHAVI MISHRA", dept: "AIR 116", cont: "Interview Guidance Programme" },
    { Image: pic10053 , alt: "AKUNURI NARESH", name: "AKUNURI NARESH", dept: "AIR 117", cont: "Interview Guidance Programme" },
    { Image: pic10054 , alt: "VRUSHTI JAIN", name: "VRUSHTI JAIN", dept: "AIR 119", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10055 , alt: "SARWAPRIYA SINHA", name: "SARWAPRIYA SINHA", dept: "AIR 127", cont: "Interview Guidance Programme" },
    { Image: pic10056 , alt: "ANTRIKSH JAIN", name: "ANTRIKSH JAIN", dept: "AIR 130", cont: "Mains Test Series (Mainstorming)" },
    { Image: dummy ,   alt: "MAYANK PATHAK", name: "MAYANK PATHAK", dept: "AIR 132", cont: "Interview Guidance Programme" },
    { Image: pic10057 , alt: "SAM VARGHESE", name: "SAM VARGHESE", dept: "AIR 134", cont: "Interview Guidance Programme" },
    { Image: pic10058 , alt: "TWINKLE JAIN", name: "TWINKLE JAIN", dept: "AIR 138", cont: "Mains Test Series (Mainstorming)" },
    { Image: dummy ,   alt: "ANUSHTHA KALIA", name: "ANUSHTHA KALIA", dept: "AIR 143", cont: "Interview Guidance Programme" },
    { Image: pic10059 , alt: "ABHINAV", name: "ABHINAV", dept: "AIR 146", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10060 , alt: "NEHA JAIN", name: "NEHA JAIN", dept: "AIR 152", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10061 , alt: "DIVYANSH SHUKLA", name: "DIVYANSH SHUKLA", dept: "AIR 153", cont: "Interview Guidance Programme" },
    { Image: pic10062 , alt: "V MANEESHA", name: "V MANEESHA", dept: "AIR 154", cont: "Interview Guidance Programme" },
    { Image: pic10063 , alt: "KANNEDHARA MANOJ KUMAR", name: "KANNEDHARA MANOJ KUMAR", dept: "AIR 157", cont: "Only Mock Interview" },
    { Image: pic10064 , alt: "RAJ KRISHNA", name: "RAJ KRISHNA", dept: "AIR 158", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10065 , alt: "URVI SIKRI", name: "URVI SIKRI", dept: "AIR 159", cont: "Interview Guidance Programme" },
    { Image: pic10066 , alt: "SYED MUSTAFA HASHMI", name: "SYED MUSTAFA HASHMI", dept: "AIR 162", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "UMA SHANKAR PRASAD", name: "UMA SHANKAR PRASAD", dept: "AIR 167", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10067 , alt: "KUMAR SHIVASHISH", name: "KUMAR SHIVASHISH", dept: "AIR 171", cont: "Interview Guidance Programme" },
    { Image: pic10068 , alt: "SIMRAN BHARDWAJ", name: "SIMRAN BHARDWAJ", dept: "AIR 172", cont: "Interview Guidance Programme" },
    { Image: pic10069 , alt: "AYUSH JAKHAR", name: "AYUSH JAKHAR", dept: "AIR 174", cont: "Interview Guidance Programme" },
    { Image: pic10070 , alt: "AMIT RANJAN", name: "AMIT RANJAN", dept: "AIR 175", cont: "Interview Guidance Programme" },
    { Image: pic10071 , alt: "SMRITI BHARDWAJ", name: "SMRITI BHARDWAJ", dept: "AIR 176", cont: "Interview Guidance Programme" },
    { Image: pic10072 , alt: "AYUSH JAIN", name: "AYUSH JAIN", dept: "AIR 178", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10073 , alt: "AMRIT JAIN", name: "AMRIT JAIN", dept: "AIR 179", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10074 , alt: "SHRISTI SINGH", name: "SHRISTI SINGH", dept: "AIR 180", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10075 , alt: "SAMIKSHA RATNESHCHAND JAIN", name: "SAMIKSHA RATNESHCHAND JAIN", dept: "AIR 186", cont: "Interview Guidance Programme" },
    { Image: pic10076 , alt: "APOORVA BASUR", name: "APOORVA BASUR", dept: "AIR 191", cont: "Interview Guidance Programme" },
    { Image: pic10077 , alt: "SREEKUMAR RAVINDRAKUMAR", name: "SREEKUMAR RAVINDRAKUMAR", dept: "AIR 192", cont: "Interview Guidance Programme" },
    { Image: pic10078 , alt: "MADHAN C", name: "MADHAN C", dept: "AIR 195", cont: "Prelims Cum Mains Batch & Mains Test Series (Mainstorming) & Optional Test Series" },
    { Image: pic10079 , alt: "SHRUTI", name: "SHRUTI", dept: "AIR 196", cont: "Sociology" },
    { Image: pic10080 , alt: "DONTHULA ZENITH CHANDRA", name: "DONTHULA ZENITH CHANDRA", dept: "AIR 201", cont: "Interview Guidance Programme" },
    { Image: pic10081 , alt: "RAMESHWAR SUDHAKAR SABBANWAD", name: "RAMESHWAR SUDHAKAR SABBANWAD", dept: "AIR 202", cont: "Interview Guidance Programme" },
    { Image: pic10082 , alt: "NITHYA R", name: "NITHYA R", dept: "AIR 207", cont: "Optional Test Series & Mains Test Series (Mainstorming) & ESSAY" },
    { Image: dummy ,   alt: "DINESH PRATAP SINGH RATHORE", name: "DINESH PRATAP SINGH RATHORE", dept: "AIR 208", cont: "Interview Guidance Programme" },
    { Image: pic10083 , alt: "S GAUTHAM RAJ", name: "S GAUTHAM RAJ", dept: "AIR 210", cont: "Interview Guidance Programme" },
    { Image: pic10084 , alt: "DIVYANJALI JAISWAL", name: "DIVYANJALI JAISWAL", dept: "AIR 216", cont: "Interview Guidance Programme" },
    { Image: pic10085 , alt: "ANU BENIWAL", name: "ANU BENIWAL", dept: "AIR 217", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "ABHISHEK", name: "ABHISHEK", dept: "AIR 218", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "GARIMA", name: "GARIMA", dept: "AIR 220", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10086 , alt: "VIKAS RUHELA", name: "VIKAS RUHELA", dept: "AIR 221", cont: "Interview Guidance Programme" },
    { Image: pic10087 , alt: "M P RAJESH PONNAPPA", name: "M P RAJESH PONNAPPA", dept: "AIR 222", cont: "Interview Guidance Programme" },
    { Image: pic10088 , alt: "KAANCHI SINGHAL", name: "KAANCHI SINGHAL", dept: "AIR 223", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "ADITYA RAJ", name: "ADITYA RAJ", dept: "AIR 225", cont: "Optional Test Series" },
    { Image: pic10089 , alt: "PATIL ABHIJEET RAJENDRA", name: "PATIL ABHIJEET RAJENDRA", dept: "AIR 226", cont: "Interview Guidance Programme" },
    { Image: pic10090 , alt: "PARUL YADAV", name: "PARUL YADAV", dept: "AIR 227", cont: "Interview Guidance Programme" },
    { Image: pic10091 , alt: "MAYANK MISHRA", name: "MAYANK MISHRA", dept: "AIR 228", cont: "Interview Guidance Programme" },
    { Image: pic10092 , alt: "ARPITA RAJPUT", name: "ARPITA RAJPUT", dept: "AIR 229", cont: "Interview Guidance Programme" },
    { Image: pic10093 , alt: "TANMAY KALE", name: "TANMAY KALE", dept: "AIR 230", cont: "Interview Guidance Programme" },
    { Image: pic10094 , alt: "SANCHIT GUPTA", name: "SANCHIT GUPTA", dept: "AIR 237", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10095 , alt: "GEETIKA", name: "GEETIKA", dept: "AIR 239", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10096 , alt: "UTSAV PANDEY", name: "UTSAV PANDEY", dept: "AIR 240", cont: "Optional Test Series & Mains Test Series (Mainstorming)" },
    { Image: pic10097 , alt: "PREETI KUMARI", name: "PREETI KUMARI", dept: "AIR 242", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10098 , alt: "UTKARSH KHANDAL", name: "UTKARSH KHANDAL", dept: "AIR 243", cont: "Interview Guidance Programme" },
    { Image: pic10099 , alt: "CHATHRIYA KAVIN D J", name: "CHATHRIYA KAVIN D J", dept: "AIR 244", cont: "Interview Guidance Programme" },
    { Image: pic10100 , alt: "MRIDUL SHIVHARE", name: "MRIDUL SHIVHARE", dept: "AIR 247", cont: "Interview Guidance Programme" },
    { Image: pic10101 , alt: "PRAFULL KUMAR SHARMA", name: "PRAFULL KUMAR SHARMA", dept: "AIR 249", cont: "Interview Guidance Programme" },
    { Image: pic10102 , alt: "SAHITHYA M ALADAKATTI", name: "SAHITHYA M ALADAKATTI", dept: "AIR 250", cont: "Optional Test Series" },
    { Image: dummy ,   alt: "RAHUL BANSAL", name: "RAHUL BANSAL", dept: "AIR 251", cont: "Interview Guidance Programme" },
    { Image: pic10103 , alt: "Pratik Nandkishore Mantri", name: "Pratik Nandkishore Mantri", dept: "AIR 252", cont: "Optional Test Series" },
    { Image: picu2 ,   alt: "ABHISHEK AGRAWAL", name: "ABHISHEK AGRAWAL", dept: "AIR 254", cont: "Interview Guidance Programme" },
    { Image: pic10105 , alt: "SIDDHARTH K MISRA", name: "SIDDHARTH K MISRA", dept: "AIR 255", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10106 , alt: "SHUBHAM BAJAJ", name: "SHUBHAM BAJAJ", dept: "AIR 256", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10107 , alt: "ARCHITA GOYAL", name: "ARCHITA GOYAL", dept: "AIR 257", cont: "Interview Guidance Programme" },
    { Image: pic10108 , alt: "SONIKA KUMARI", name: "SONIKA KUMARI", dept: "AIR 261", cont: "Interview Guidance Programme" },
    { Image: pic10109 , alt: "SUYASH KUMAR SINGH", name: "SUYASH KUMAR SINGH", dept: "AIR 262", cont: "Interview Guidance Programme" },
    { Image: pic10110 , alt: "Sumit Kumar Thakur", name: "SUMIT KUMAR THAKUR", dept: "AIR 263", cont: "Interview Guidance Programme" },
    {Image: pic10104 ,  alt: "PRASSANNAKUMAR V", name:"PRASSANNAKUMAR V", dept: "AIR 264", cont:"Interview Guidance Programme"},
    { Image: pic10111 , alt: "ANURADHA", name: "ANURADHA", dept: "AIR 266", cont: "Optional Test Series" },
    { Image: pic10112 , alt: "MANDHARE SOHAM SUNIL", name: "MANDHARE SOHAM SUNIL", dept: "AIR 267", cont: "Interview Guidance Programme" },
    { Image: pic10113 , alt: "ANUP GARG", name: "ANUP GARG", dept: "AIR 269", cont: "Interview Guidance Programme" },
    { Image: pic10114 , alt: "AFNAN ABDU SAMED", name: "AFNAN ABDU SAMED", dept: "AIR 274", cont: "Optional Test Series" },
    { Image: pic10115 , alt: "JITHIN KRISHNAN B", name: "JITHIN KRISHNAN B", dept: "AIR 278", cont: "Optional Test Series" },
    { Image: pic10116 , alt: "KALE SAGAR VIJAY", name: "KALE SAGAR VIJAY", dept: "AIR 280", cont: "Interview Guidance Programme" },
    { Image: pic10117 , alt: "ABHI JAIN", name: "ABHI JAIN", dept: "AIR 282", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10118 , alt: "ADITYA KUSHWAHA", name: "ADITYA KUSHWAHA", dept: "AIR 283", cont: "Interview Guidance Programme" },
    { Image: pic10119 , alt: "RACHIT KUMAR GUPTA", name: "RACHIT KUMAR GUPTA", dept: "AIR 286", cont: "Interview Guidance Programme" },
    { Image: pic10120 , alt: "CHHAYA SINGH", name: "CHHAYA SINGH", dept: "AIR 288", cont: "Interview Guidance Programme" },
    { Image: pic10121 , alt: "PRATEEK JAIN", name: "PRATEEK JAIN", dept: "AIR 290", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10122 , alt: "Kalpa Shree K R", name: "Kalpa Shree K R", dept: "AIR 291", cont: "Interview Guidance Programme" },
    { Image: pic10123 , alt: "DAKSH JAIN", name: "DAKSH JAIN", dept: "AIR 293", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10124 , alt: "ROHAN KADAM", name: "ROHAN KADAM", dept: "AIR 295", cont: "Interview Guidance Programme" },
    { Image: pic10125 , alt: "RITURAJ PRATAP SINGH", name: "RITURAJ PRATAP SINGH", dept: "AIR 296", cont: "Interview Guidance Programme" },
    { Image: pic10126 , alt: "NIDHI GOYAL", name: "NIDHI GOYAL", dept: "AIR 298", cont: "Interview Guidance Programme" },
    { Image: pic10127 , alt: "PRANJAL SRIVASTAVA", name: "PRANJAL SRIVASTAVA", dept: "AIR 299", cont: "Interview Guidance Programme" },
    { Image: pic10128 , alt: "HARDIK AGARWAL", name: "HARDIK AGARWAL", dept: "AIR 302", cont: "Interview Guidance Programme" },
    { Image: pic10129 , alt: "ASHIK ALI P", name: "ASHIK ALI P", dept: "AIR 305", cont: "Optional Test Series" },
    { Image: pic10130 , alt: "ARUNA M", name: "ARUNA M", dept: "AIR 308", cont: "Interview Guidance Programme" },
    { Image: pic10131 , alt: "SRINIVAS SADI", name: "SRINIVAS SADI", dept: "AIR 310", cont: "Interview Guidance Programme" },
    { Image: pic10132 , alt: "DEEPAK RAMACHANDRA SHET", name: "DEEPAK RAMACHANDRA SHET", dept: "AIR 311", cont: "Optional Test Series" },
    { Image: pic10133 , alt: "CHIRAG MEHTA", name: "CHIRAG MEHTA", dept: "AIR 312", cont: "Interview Guidance Programme" },
    { Image: pic10134 , alt: "GAURAV KUMAR", name: "GAURAV KUMAR", dept: "AIR 313", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10135 , alt: "YADAV RANJIT MOHAN", name: "YADAV RANJIT MOHAN", dept: "AIR 315", cont: "Interview Guidance Programme" },
    { Image: pic10136 , alt: "AAKASH SHRISHRIMAL", name: "AAKASH SHRISHRIMAL", dept: "AIR 316", cont: "Mains Test Series (Mainstorming)" },
    { Image: dummy ,   alt: "HARSHAVARDANA B J", name: "HARSHAVARDANA B J", dept: "AIR 318", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "RIJUL", name: "RIJUL", dept: "AIR 322", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10137 , alt: "DIVYA P", name: "DIVYA P", dept: "AIR 323", cont: "Optional Test Series" },
    { Image: dummy ,   alt: "AJIT KUMAR", name: "AJIT KUMAR", dept: "AIR 324", cont: "Optional Test Series" },
    { Image: pic10138 , alt: "KAJALE VAIBHAV NITIN", name: "KAJALE VAIBHAV NITIN", dept: "AIR 325", cont: "Interview Guidance Programme" },
    { Image: pic10139 , alt: "KRISHNA PAL RAJPOOT", name: "KRISHNA PAL RAJPOOT", dept: "AIR 329", cont: "Interview Guidance Programme" },
    { Image: pic10140 , alt: "PATHARE ABHIJEET BABAN", name: "PATHARE ABHIJEET BABAN", dept: "AIR 333", cont: "Interview Guidance Programme" },
    { Image: pic10141 , alt: "ANGELINE RENITA R", name: "ANGELINE RENITA R", dept: "AIR 338", cont: "Prelims Cum Mains Batch & Socio Interview Guidance" },
    { Image: pic10142 , alt: "RAGHVENDRA SHARMA", name: "RAGHVENDRA SHARMA", dept: "AIR 340", cont: "Interview Guidance Programme" },
    { Image: pic10143 , alt: "JAYVIR GADHVI", name: "JAYVIR GADHVI", dept: "AIR 341", cont: "Interview Guidance Programme" },
    { Image: pic10144 , alt: "AKARSH SONI", name: "AKARSH SONI", dept: "AIR 342", cont: "Interview Guidance Programme" },
    { Image: pic10145 , alt: "NITHYA RADHAKRISHNAN", name: "NITHYA RADHAKRISHNAN", dept: "AIR 348", cont: "Interview Guidance Programme" },
    { Image: pic10146 , alt: "VINAY KUMAR D H", name: "VINAY KUMAR D H", dept: "AIR 352", cont: "Interview Guidance Programme" },
    { Image: pic10147 , alt: "R VIDYADHAR", name: "R VIDYADHAR", dept: "AIR 353", cont: "Maths & Mains Test Series (Mainstorming)" },
    { Image: pic10148 , alt: "VIMAL KUMAR PATHAK", name: "VIMAL KUMAR PATHAK", dept: "AIR 354", cont: "Interview Guidance Programme" },
    { Image: pic10149 , alt: "RAMTEKE SUMIT SUDHAKAR", name: "RAMTEKE SUMIT SUDHAKAR", dept: "AIR 358", cont: "Interview Guidance Programme" },
    { Image: pic10150 , alt: "ASHISH KUMAR THAKUR", name: "ASHISH KUMAR THAKUR", dept: "AIR 362", cont: "Interview Guidance Programme" },
    { Image: pic10151 , alt: "S SHIVARAMAN", name: "S SHIVARAMAN", dept: "AIR 363", cont: "Interview Guidance Programme" },
    { Image: pic10152 , alt: "GAURAVJEET SINGH", name: "GAURAVJEET SINGH", dept: "AIR 372", cont: "Mains Test Series (Mainstorming)" },
    { Image: dummy ,   alt: "ADITYA PATLE", name: "ADITYA PATLE", dept: "AIR 375", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10153 , alt: "RAHUL BANSAL", name: "RAHUL BANSAL", dept: "AIR 377", cont: "Interview Guidance Programme" },
    { Image: pic10154 , alt: "ARUNKUMAR V", name: "ARUNKUMAR V", dept: "AIR 378", cont: "Interview Guidance Programme" },
    { Image: pic10155 , alt: "MANOJ KUMAR YADAV", name: "MANOJ KUMAR YADAV", dept: "AIR 381", cont: "Interview Guidance Programme" },
    { Image: pic10156 , alt: "ROHAN KESHAN", name: "ROHAN KESHAN", dept: "AIR 387", cont: "Interview Guidance Programme" },
    { Image: pic10157 , alt: "UMESH GOYAL", name: "UMESH GOYAL", dept: "AIR 388", cont: "Interview Guidance Programme" },
    { Image: pic10158 , alt: "T BHUVANESH RAM", name: "T BHUVANESH RAM", dept: "AIR 389", cont: "Interview Guidance Programme" },
    { Image: pic10159 , alt: "SISLE SWAPNIL MAHADEO", name: "SISLE SWAPNIL MAHADEO", dept: "AIR 395", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "ROHIT KUMAR", name: "ROHIT KUMAR", dept: "AIR 396", cont: "Interview Guidance Programme" },
    {Image: picu16 ,    alt: "MADHIVANAN S", name:"MADHIVANAN S",dept:"AIR 400", cont:"Interview Guidance Programme"},
    { Image: pic10160 , alt: "MANJEET KUMAR", name: "MANJEET KUMAR", dept: "AIR 405", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "GAURAV KUMAR", name: "GAURAV KUMAR", dept: "AIR 406", cont: "Mains Test Series (Mainstorming)" },
    { Image: dummy ,   alt: "NALLAMOTHU BALA KRISHNA", name: "NALLAMOTHU BALA KRISHNA", dept: "AIR 420", cont: "Interview Guidance Programme" },
    { Image: pic10161 , alt: "PRANJAL DHANDA", name: "PRANJAL DHANDA", dept: "AIR 422", cont: "Interview Guidance Programme" },
    { Image: pic10162 , alt: "MANE AJINKYA BABURAO", name: "MANE AJINKYA BABURAO", dept: "AIR 424", cont: "Interview Guidance Programme" },
    { Image: pic10163 , alt: "POLUR SREELEKHA", name: "POLUR SREELEKHA", dept: "AIR 427", cont: "Interview Guidance Programme" },
    { Image: pic10164 , alt: "AYUSH YADAV", name: "AYUSH YADAV", dept: "AIR 430", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10165 , alt: "NIRANJANA M", name: "NIRANJANA M", dept: "AIR 431", cont: "Optional Test Series" },
    { Image: pic10166 , alt: "SHINDE OMKAR RAJENDRA", name: "SHINDE OMKAR RAJENDRA", dept: "AIR 433", cont: "Interview Guidance Programme" },
    { Image: pic10167 , alt: "KESHAV GUPTA", name: "KESHAV GUPTA", dept: "AIR 439", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "VAISHALI JAIN", name: "VAISHALI JAIN", dept: "AIR 440", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10168 , alt: "AEKANT JAIN", name: "AEKANT JAIN", dept: "AIR 443", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10169 , alt: "PREETI PANCHAL", name: "PREETI PANCHAL", dept: "AIR 449", cont: "Interview Guidance Programme" },
    { Image: pic10170 , alt: "HARJIT SINGH", name: "HARJIT SINGH", dept: "AIR 452", cont: "Interview Guidance Programme" },
    { Image: pic10171 , alt: "YUVRAJ MARMAT", name: "YUVRAJ MARMAT", dept: "AIR 458", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "PATIL DEVRAJ MANISH", name: "PATIL DEVRAJ MANISH", dept: "AIR 462", cont: "Interview Guidance Programme" },
    { Image: pic10172 , alt: "ANJALI BHAVANA", name: "ANJALI BHAVANA", dept: "AIR 463", cont: "Interview Guidance Programme" },
    { Image: pic10173 , alt: "ROHIT KUMAR SHAH", name: "ROHIT KUMAR SHAH", dept: "AIR 466", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "SANYA", name: "SANYA", dept: "AIR 467", cont: "Interview Guidance Programme" },
    { Image: pic10174 , alt: "ATHIRA S KUMAR", name: "ATHIRA S KUMAR", dept: "AIR 477", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "ROHIT SINGH", name: "ROHIT SINGH", dept: "AIR 480", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "PUSHKAR VERMA", name: "PUSHKAR VERMA", dept: "AIR 481", cont: "Optional Test Series" },
    { Image: dummy ,   alt: "N SANTOSH KUMAR REDDY", name: "N SANTOSH KUMAR REDDY", dept: "AIR 488", cont: "Interview Guidance Programme" },
    { Image: pic10175 , alt: "GOPIKRISHNA B", name: "GOPIKRISHNA B", dept: "AIR 491", cont: "Interview Guidance Programme" },
    { Image: pic10176 , alt: "ABHINANDAN KUMAR", name: "ABHINANDAN KUMAR", dept: "AIR 494", cont: "Interview Guidance Programme" },
    { Image: pic10177 , alt: "DEEPU SUDHEER", name: "DEEPU SUDHEER", dept: "AIR 495", cont: "Mains Test Series (Mainstorming)" },
    { Image: dummy ,   alt: "DEEPAK KUMAR", name: "DEEPAK KUMAR", dept: "AIR 498", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10178 , alt: "MUKESH KUMAR GUPTA", name: "MUKESH KUMAR GUPTA", dept: "AIR 499", cont: "Optional Test Series & Mains Test Series (Mainstorming)" },
    { Image: pic10179 , alt: "KISHAN KUMAR S", name: "KISHAN KUMAR S", dept: "AIR 502", cont: "Optional Test Series & Mains Test Series (Mainstorming)" },
    { Image: pic10180 , alt: "SANTHOSH KUMAR S", name: "SANTHOSH KUMAR S", dept: "AIR 503", cont: "Interview Guidance Programme" },
    { Image: pic10181 , alt: "NISHA PHOGAT", name: "NISHA PHOGAT", dept: "AIR 504", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "ROHIT SINGH", name: "ROHIT SINGH", dept: "AIR 512", cont: "Interview Guidance Programme" },
    { Image: pic10182 , alt: "MOHAMMED SIDDIQ SHARIFF", name: "MOHAMMED SIDDIQ SHARIFF", dept: "AIR 516", cont: "Mains Test Series (Mainstorming)" },
    { Image: dummy ,   alt: "ASHISH", name: "ASHISH", dept: "AIR 517", cont: "Mains Test Series (Mainstorming)" },
    { Image: dummy ,   alt: "SHUBHAM KUMAR", name: "SHUBHAM KUMAR", dept: "AIR 519", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10183 , alt: "P SRAVAN KUMAR", name: "P SRAVAN KUMAR", dept: "AIR 521", cont: "Interview Guidance Programme" },
    { Image: pic10184 , alt: "PRAPANJ R", name: "PRAPANJ R", dept: "AIR 523", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "NIDHI", name: "NIDHI", dept: "AIR 524", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10185 , alt: "SHIVIN", name: "SHIVIN", dept: "AIR 525", cont: "Interview Guidance Programme" },
    { Image: pic10186 , alt: "ARUNKUMAR S", name: "ARUNKUMAR S", dept: "AIR 527", cont: "Optional Test Series & Mains Test Series (Mainstorming)" },
    { Image: pic10187 , alt: "HARSH CHOUDHARY", name: "HARSH CHOUDHARY", dept: "AIR 528", cont: "Interview Guidance Programme" },
    { Image: pic10188 , alt: "PAREEKSHIT", name: "PAREEKSHIT", dept: "AIR 529", cont: "ESSAY & Mains Test Series (Mainstorming)" },
    { Image: dummy ,   alt: "ROHIT KUMAR", name: "ROHIT KUMAR", dept: "AIR 531", cont: "Interview Guidance Programme" },
    { Image: pic10189 , alt: "SUDHA CHAUHAN", name: "SUDHA CHAUHAN", dept: "AIR 534", cont: "Interview Guidance Programme" },
    { Image: pic10190 , alt: "SOURAV RAMES", name: "SOURAV RAMES", dept: "AIR 535", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "MANOJ KUMAR", name: "MANOJ KUMAR", dept: "AIR 540", cont: "Optional Test Series & Mains Test Series (Mainstorming)" },
    { Image: pic10191 , alt: "RITESH KUMAR", name: "RITESH KUMAR", dept: "AIR 541", cont: "ESSAY & Mains Test Series (Mainstorming)" },
    { Image: pic10192 , alt: "ABHISHEK RANJAN", name: "ABHISHEK RANJAN", dept: "AIR 543", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "NEERAJ KUMAR", name: "NEERAJ KUMAR", dept: "AIR 550", cont: "Interview Guidance Programme" },
    { Image: pic10193 , alt: "SHUBHAM KUMAR SHARMA", name: "SHUBHAM KUMAR SHARMA", dept: "AIR 556", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "AMIT KUMAR", name: "AMIT KUMAR", dept: "AIR 561", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10194 , alt: "MANYALA ANIRUDH", name: "MANYALA ANIRUDH", dept: "AIR 564", cont: "Interview Guidance Programme" },
    { Image: pic10195 , alt: "ANURAG DARU", name: "ANURAG DARU", dept: "AIR 569", cont: "Interview Guidance Programme" },
    { Image: pic10196 , alt: "NIVEDITA R", name: "NIVEDITA R", dept: "AIR 572", cont: "" },
    { Image: pic10197 , alt: "REKHA MEENA", name: "REKHA MEENA", dept: "AIR 573", cont: "Interview Guidance Programme" },
    { Image: pic10198 , alt: "ROHIT KUMAR CHAUDHARY", name: "ROHIT KUMAR CHAUDHARY", dept: "AIR 580", cont: "Interview Guidance Programme" },
    { Image: pic10199 , alt: "NARENDER", name: "NARENDER", dept: "AIR 581", cont: "Interview Guidance Programme" },
    { Image: pic10200 , alt: "AKSHAT KUMAR SINGH", name: "AKSHAT KUMAR SINGH", dept: "AIR 589", cont: "Interview Guidance Programme" },
    { Image: pic10201 , alt: "RAJESH MEENA", name: "RAJESH MEENA", dept: "AIR 590", cont: "Interview Guidance Programme" },
    { Image: pic10202 , alt: "ANNU TATU", name: "ANNU TATU", dept: "AIR 591", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "ABHISHEK RANJAN", name: "ABHISHEK RANJAN", dept: "AIR 593", cont: "Interview Guidance Programme" },
    { Image: pic10203 , alt: "MEHAR PANWAR", name: "MEHAR PANWAR", dept: "AIR 595", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "ABHINAV", name: "ABHINAV", dept: "AIR 596", cont: "Optional Test Series & Mains Test Series (Mainstorming)" },
    { Image: pic10204 , alt: "AKSHESH MAHENDRABHAI", name: "AKSHESH MAHENDRABHAI", dept: "AIR 601", cont: "Interview Guidance Programme" },
    { Image: pic10205 , alt: "D KUDIARASU", name: "D KUDIARASU", dept: "AIR 604", cont: "Interview Guidance Programme" },
    { Image: pic10206 , alt: "CHANDRASHEKHAR MEHRA", name: "CHANDRASHEKHAR MEHRA", dept: "AIR 605", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "MANOJ KUMAR", name: "MANOJ KUMAR", dept: "AIR 606", cont: "Optional Test Series & Mains Test Series (Mainstorming)" },
    { Image: pic10207 , alt: "IESSD MANOJ", name: "IESSD MANOJ", dept: "AIR 615", cont: "Interview Guidance Programme" },
    { Image: pic10208 , alt: "SONARKAR ABHAY ANIL", name: "SONARKAR ABHAY ANIL", dept: "AIR 620", cont: "Interview Guidance Programme" },
    { Image: pic10209 , alt: "RAJESH KUMAR MEENA", name: "RAJESH KUMAR MEENA", dept: "AIR 622", cont: "Interview Guidance Programme" },
    { Image: pic10210 , alt: "ABHISHEK VYAS", name: "ABHISHEK VYAS", dept: "AIR 629", cont: "Interview Guidance Programme" },
    { Image: pic10211 , alt: "RAVEEN K MANOHARAN", name: "RAVEEN K MANOHARAN", dept: "AIR 631", cont: "DAF Questionnaire" },
    { Image: pic10212 , alt: "GURSIMRAT SINGH", name: "GURSIMRAT SINGH", dept: "AIR 632", cont: "Interview Guidance Programme" },
    { Image: pic10213,  alt: "YOGESH DILHOR", name: "YOGESH DILHOR", dept: "AIR 633", cont: "Interview Guidance Programme" },
    { Image: pic10214 , alt: "GAGAN GHUNAWAT", name: "GAGAN GHUNAWAT", dept: "AIR 634", cont: "Interview Guidance Programme" },
    { Image: pic10215,  alt: "SHANTANU HARSHWARDHAN", name: "SHANTANU HARSHWARDHAN", dept: "AIR 636", cont: "Mains Test Series (Mainstorming)" },
    {Image:  picu20 ,   alt:"PRASHANTH KUMAR B O", name:"PRASHANTH KUMAR B O",dept:"AIR 641",cont:"Interview Guidance Programme"},
    { Image: pic10216,  alt: "SULEKHA JAGARWAR", name: "SULEKHA JAGARWAR", dept: "AIR 642", cont: "Interview Guidance Programme" },
    { Image: pic10217,  alt: "SPARSH VERMA", name: "SPARSH VERMA", dept: "AIR 644", cont: "Interview Guidance Programme" },
    { Image: pic10218,  alt: "DHARAVATH SAI PRAKASH", name: "DHARAVATH SAI PRAKASH", dept: "AIR 650", cont: "Interview Guidance Programme" },
    { Image: pic10219,  alt: "KARTIKEY KUMAR", name: "KARTIKEY KUMAR", dept: "AIR 653", cont: "Interview Guidance Programme" },
    { Image: pic10220 , alt: "VAIBHAV MEENA", name: "VAIBHAV MEENA", dept: "AIR 654", cont: "Interview Guidance Programme" },
    { Image: pic10221 , alt: "SAPAVATH AMITHA", name: "SAPAVATH AMITHA", dept: "AIR 658", cont: "Optional Test Series" },
    { Image: pic10222,  alt: "CHETAN KUMAR B", name: "CHETAN KUMAR B", dept: "AIR 669", cont: "Interview Guidance Programme" },
    { Image: pic10223,  alt: "RAHUL KUMAR MEENA", name: "RAHUL KUMAR MEENA", dept: "AIR 671", cont: "Interview Guidance Programme" },
    { Image: pic10224 , alt: "RAKESH RANJAN ORAON", name: "RAKESH RANJAN ORAON", dept: "AIR 672", cont: "DAF QUESTIONNAIRE" },
    { Image: pic10225 , alt: "BHOOR SINGH MEENA", name: "BHOOR SINGH MEENA", dept: "AIR 673", cont: "Interview Guidance Programme" },
    { Image: pic10226 , alt: "AWATE AMOL SHANTARAM", name: "AWATE AMOL SHANTARAM", dept: "AIR 678", cont: "Interview Guidance Programme" },
    { Image: pic10227 , alt: "PUJA MANORAMA DILIP KHEDKAR", name: "PUJA MANORAMA DILIP KHEDKAR", dept: "AIR 679", cont: "Interview Guidance Programme" },
    { Image: dummy ,   alt: "DAVY GOYAL", name: "DAVY GOYAL", dept: "AIR 680", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10228 , alt: "R SHANKARAN", name: "R SHANKARAN", dept: "AIR 684", cont: "Interview Guidance Programme" },
]

const resultimages2 = [
    { Image: pic10229 , alt: "SHRUTI", name: "SHRUTI", dept: "AIR 1" },
    { Image: pic10230 , alt: "VARADARAJ GAONKAR", name: "VARADARAJ GAONKAR", dept: "AIR 2" },
    { Image: picz2   , alt: "A PRABHANJAN REDDY", name: "A PRABHANJAN REDDY", dept: "AIR 3" },
    { Image: pic10231 , alt: "HARSHIT MEHAR", name: "HARSHIT MEHAR", dept: "AIR 5" },
    { Image: pic10232 , alt: "JOJIN ABRAHAM GEORGE", name: "JOJIN ABRAHAM GEORGE", dept: "AIR 7", },
    { Image: pic10233 , alt: "VINOD JAKHAR", name: "VINOD JAKHAR", dept: "AIR 9" },
    { Image: pic10234 , alt: "GURLEEN KAUR", name: "GURLEEN KAUR", dept: "AIR 10" },
    { Image: pic10235 , alt: "APOORV DIXIT", name: "APOORV DIXIT", dept: "AIR 11" },
    { Image: pic10236 , alt: "RAMESH KUMAR", name: "RAMESH KUMAR", dept: "AIR 12" },
    { Image: pic10237 , alt: "SHAILESH MACHRA", name: "SHAILESH MACHRA", dept: "AIR 13" },
    { Image: pic10238 , alt: "URVASHI JAIN", name: "URVASHI JAIN", dept: "AIR 15" },
    { Image: pic10239 , alt: "MOHAMED AZAD A", name: "MOHAMED AZAD A", dept: "AIR 17" },
    { Image: pic10240 , alt: "KARTIKEY BHATT", name: "KARTIKEY BHATT", dept: "AIR 18" },
    { Image: pic10241 , alt: "TARUN S", name: "TARUN S", dept: "AIR 19" },
    { Image: pic10242,  alt: "VIPUL SINGHAL", name: "VIPUL SINGHAL", dept: "AIR 20" },
    { Image: pic10243,  alt: "GOLDY", name: "GOLDY", dept: "AIR 21" },
    { Image: pic10244 , alt: "YASH KALE", name: "YASH KALE", dept: "AIR 22" },
    { Image: pic10245,  alt: "GARUD SANKET SUNIL", name: "GARUD SANKET SUNIL", dept: "AIR 23" },
    { Image: pic10246 , alt: "PUSHKAR KALE", name: "PUSHKAR KALE", dept: "AIR 26" },
    { Image: pic10247,  alt: "SHIVAKUMAR GANGAL", name: "SHIVAKUMAR GANGAL", dept: "AIR 27" },
    { Image: pic10248,  alt: "NEETHU GEORGE THOPPAN", name: "NEETHU GEORGE THOPPAN", dept: "AIR 28" },
    { Image: pic10249 , alt: "MOHAMMED ABDUL RAWOOF SHAIK", name: "MOHAMMED ABDUL RAWOOF SHAIK", dept: "AIR 30" },
    { Image: pic10250 , alt: "RISHABH JAIN", name: "RISHABH JAIN", dept: "AIR 33" },
    { Image: dummy   , alt: "GV RAMANAKANTH REDDY", name: "GV RAMANAKANTH REDDY", dept: "AIR 34" },
    { Image: dummy   , alt: "ARULSELVAN K", name: "ARULSELVAN K", dept: "AIR 36" },
    { Image: pic10251,  alt: "KAAVIYA P B", name: "KAAVIYA P B", dept: "AIR 38" },
    { Image: pic10252,  alt: "K NAGARAJU", name: "K NAGARAJU", dept: "AIR 40" },
    { Image: pic10253,  alt: "ANSHUL TIWARI", name: "ANSHUL TIWARI", dept: "AIR 42" },
    { Image: pic10254,  alt: "DHRUVA SHRIVASTAVA", name: "DHRUVA SHRIVASTAVA", dept: "AIR 44" },
    { Image: pic10255,  alt: "RAHUL BANSAL", name: "RAHUL BANSAL", dept: "AIR 45" },
    { Image: pic10256,  alt: "PUSHPENDRA SINGH", name: "PUSHPENDRA SINGH", dept: "AIR 46" },
    { Image: pic10257 , alt: "DIPESH KAPIL", name: "DIPESH KAPIL", dept: "AIR 47" },
    { Image: pic10258 , alt: "CHETAN KUMAR B V", name: "CHETAN KUMAR B V", dept: "AIR 49" },
    { Image: pic10259,  alt: "DEVIPRIYA AJITH", name: "DEVIPRIYA AJITH", dept: "AIR 51" },
    { Image: pic10260 , alt: "VIKAS YADAV", name: "VIKAS YADAV", dept: "AIR 52" },
    { Image: pic10261 , alt: "SUNDARA NIVEADHAN M", name: "SUNDARA NIVEADHAN M", dept: "AIR 53" },
    { Image: pic10262 , alt: "KARTHIKEYAN V", name: "KARTHIKEYAN V", dept: "AIR 54" },
    { Image: pic10263 , alt: "MENAGA V", name: "MENAGA V", dept: "AIR 56" },
    { Image: pic10264 , alt: "SUBBURAJ G", name: "SUBBURAJ G", dept: "AIR 57" },
    { Image: pic10265 , alt: "MENAGA V", name: "MENAGA V", dept: "AIR 63" },
    { Image: pic10266 , alt: "RASHMI G", name: "RASHMI G", dept: "AIR 64" },
    { Image: pic10267 , alt: "AMIT KUMAR", name: "AMIT KUMAR", dept: "AIR 70" },
    { Image: pic10268 , alt: "STALIN FIDAL KUMAR K", name: "STALIN FIDAL KUMAR K", dept: "AIR 75" },
    { Image: pic10269 , alt: "VALLI N", name: "VALLI N", dept: "AIR 77" },
    { Image: pic10270 , alt: "PALWE GIRISH HARIBHAU", name: "PALWE GIRISH HARIBHAU", dept: "AIR 78" },
    { Image: pic10271 , alt: "KAUSHAL KISHORE", name: "KAUSHAL KISHORE", dept: "AIR 80" },
    { Image: pic10272 , alt: "DONTHULA REVANTH CHANDRA", name: "DONTHULA REVANTH CHANDRA", dept: "AIR 81" },
    { Image: pic10273 , alt: "MANISH KUMAR JHA", name: "MANISH KUMAR JHA", dept: "AIR 83" },
    { Image: pic10274 , alt: "BAVISKAR PRASHANT HIMMAT", name: "BAVISKAR PRASHANT HIMMAT", dept: "AIR 93" },
    { Image: pic10275 , alt: "VIPUL AGRAWAL", name: "VIPUL AGRAWAL", dept: "AIR 100" },
    { Image: pic10276 , alt: "ARVIND T", name: "ARVIND T", dept: "AIR 106" },
    { Image: picu28   , alt: "RAHUL MISHRA", name: "RAHUL MISHRA", dept: "AIR 107" },
]

const resultimages3 = [
    { Image: pic10277 , alt: "JAGRATI AWASTHI", name: "JAGRATI AWASTHI", dept: "AIR 2", cont: "Interview Programme" },
    { Image: pic10278 , alt: "MEERA K", name: "MEERA K", dept: "AIR 6", cont: "Optional Test Series Interview Programme" },
    { Image: pic10279 , alt: "PRAVEEN KUMAR", name: "PRAVEEN KUMAR", dept: "AIR 7", cont: "Interview Programme" },
    { Image: pic10280 , alt: "JIVANI KARTIK NAGJIBHAI", name: "JIVANI KARTIK NAGJIBHAI", dept: "AIR 8", cont: "Optional Test Series" },
    { Image: pic10281 , alt: "APALA MISHRA", name: "APALA MISHRA", dept: "AIR 9", cont: "Interview Programme" },
    { Image: pic10282 , alt: "SATYAM GANDHI", name: "SATYAM GANDHI", dept: "AIR 10", cont: "Interview Programme" },
    { Image: pic10283 , alt: "KARISHMA NAIR", name: "KARISHMA NAIR", dept: "AIR 14", cont: "Interview Programme" },
    { Image: pic10284,  alt: "ARTH JAIN", name: "ARTH JAIN", dept: "AIR 16", cont: "Mains Test Series (Mainstorming)-MATHS MAINS TEST batch" },
    { Image: pic10285 , alt: "SARTHAK AGRAWAL", name: "SARTHAK AGRAWAL", dept: "AIR 17", cont: "Interview Programme" },
    { Image: pic10286,  alt: "RADHIKA GUPTA", name: "RADHIKA GUPTA", dept: "AIR 18", cont: "Interview Programme" },
    { Image: pic10287 , alt: "P SRIJA", name: "P SRIJA", dept: "AIR 20", cont: "Interview Programme" },
    { Image: pic10288 , alt: "VAISHALI JAIN", name: "VAISHALI JAIN", dept: "AIR 21", cont: "Interview Programme" },
    { Image: pic10289 , alt: "NITESH KUMAR JAIN", name: "NITESH KUMAR JAIN", dept: "AIR 22", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10290 , alt: "KRISHAN KUMAR SINGH", name: "KRISHAN KUMAR SINGH", dept: "AIR 24", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10291,  alt: "VAIBHAV RAWAT", name: "VAIBHAV RAWAT", dept: "AIR 25", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10292 , alt: "PULKIT SINGH", name: "PULKIT SINGH", dept: "AIR 26", cont: "Interview Programme" },
    { Image: pic10293 , alt: "DIVYA MISHRA", name: "DIVYA MISHRA", dept: "AIR 28", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10294 , alt: "DIVYANSHU CHOUDHARY", name: "DIVYANSHU CHOUDHARY", dept: "AIR 30", cont: "Interview Programme" },
    { Image: pic10295 , alt: "RALLAPALLI JAGAT SAI", name: "RALLAPALLI JAGAT SAI", dept: "AIR 32", cont: "Interview Programme" },
    { Image: pic10296 , alt: "NARAYANA SARMA V S", name: "NARAYANA SARMA V S", dept: "AIR 33", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10297 , alt: "SIMRANDEEP SINGH", name: "SIMRANDEEP SINGH", dept: "AIR 34", cont: "Interview Programme" },
    { Image: pic10298 , alt: "JOSHI MRUNALEE AVINASH", name: "JOSHI MRUNALEE AVINASH", dept: "AIR 36", cont: "Interview Programme" },
    { Image: pic10299 , alt: "NARWADE VINAYAK KARBHARI", name: "NARWADE VINAYAK KARBHARI", dept: "AIR 37", cont: "Interview Programme" },
    { Image: pic10300 , alt: "VARUNA AGRAWAL", name: "VARUNA AGRAWAL", dept: "AIR 38", cont: "Interview Programme" },
    { Image: pic10301 , alt: "ASWATHY JIJI", name: "ASWATHY JIJI", dept: "AIR 41", cont: "Interview Programme" },
    { Image: pic10302 , alt: "JUBIN MOHAPATRA", name: "JUBIN MOHAPATRA", dept: "AIR 46", cont: "Mains Test Series (Mainstorming), Optional Test Series" },
    { Image: pic10303 , alt: "SAI MANASA NC", name: "SAI MANASA NC", dept: "AIR 48", cont: "Interview Programme" },
    { Image: pic10304 , alt: "NISHA", name: "NISHA", dept: "AIR 51", cont: "Interview Programme" },
    { Image: pic10305 , alt: "AHINSA JAIN", name: "AHINSA JAIN", dept: "AIR 53", cont: "Interview Programme" },
    { Image: pic10306 , alt: "VIDHU SHEKHAR", name: "VIDHU SHEKHAR", dept: "AIR 54", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10307 , alt: "UTKARSH KUMAR", name: "UTKARSH KUMAR", dept: "AIR 55", cont: "Interview Programme" },
    { Image: pic10308 , alt: "JAYANT NAHATA", name: "JAYANT NAHATA", dept: "AIR 56", cont: "Mains Test Series (Mainstorming), Essay" },
    { Image: pic10309 , alt: "VEENA S SUTHAN", name: "VEENA S SUTHAN", dept: "AIR 57", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10310 , alt: "FAIZAN AHMED", name: "FAIZAN AHMED", dept: "AIR 58", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10311 , alt: "JAYANT SINGH RATHORE", name: "JAYANT SINGH RATHORE", dept: "AIR 59", cont: "Interview Programme" },
    { Image: pic10312 , alt: "SHAILJA PANDEY", name: "SHAILJA PANDEY", dept: "AIR 61", cont: "Interview Programme" },
    { Image: pic10313 , alt: "APARNA M B", name: "APARNA M B", dept: "AIR 62", cont: "Interview Programme" },
    { Image: pic10314 , alt: "DHEENAH DASTAGEER", name: "DHEENAH DASTAGEER", dept: "AIR 63", cont: "Interview Programme" },
    { Image: pic10315 , alt: "PRANAV VIJAYVERGIYA", name: "PRANAV VIJAYVERGIYA", dept: "AIR 65", cont: "Interview Programme" },
    { Image: pic10316 , alt: "VASU JAIN", name: "VASU JAIN", dept: "AIR 67", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10317 , alt: "APURVA TRIPATHI", name: "APURVA TRIPATHI", dept: "AIR 68", cont: "Interview Programme" },
    { Image: pic10318 , alt: "SALONI VERMA", name: "SALONI VERMA", dept: "AIR 70", cont: "Interview Programme" },
    { Image: pic10319 , alt: "DHRUV KHADIA", name: "DHRUV KHADIA", dept: "AIR 72", cont: "Interview Programme" },
    { Image: dummy ,   alt: "KALPESH KUMAR SHARMA", name: "KALPESH KUMAR SHARMA", dept: "AIR 73", cont: "Interview Programme" },
    { Image: picu1 ,   alt: "AAYUSH GUPTA", name: "AAYUSH GUPTA", dept: "AIR 74", cont: "Interview Programme" },
    { Image: pic10320 , alt: "DEVAGUDI MOUNICA", name: "DEVAGUDI MOUNICA", dept: "AIR 75", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10321 , alt: "SRISHTI SINGH", name: "SRISHTI SINGH", dept: "AIR 78", cont: "Interview Programme" },
    { Image: pic10322 , alt: "KAVALI MEGHANA", name: "KAVALI MEGHANA", dept: "AIR 83", cont: "Mains Test Series (Mainstorming), Sociology test series" },
    { Image: pic10323 , alt: "RAVI KUMAR", name: "RAVI KUMAR", dept: "AIR 84", cont: "Interview Programme" },
    { Image: pic10324 , alt: "AYUSHI JAIN", name: "AYUSHI JAIN", dept: "AIR 85", cont: "Interview Programme" },
    { Image: pic10325 , alt: "RICKEY AGARWAL", name: "RICKEY AGARWAL", dept: "AIR 87", cont: "Interview Programme" },
    { Image: pic10326 , alt: "KRITI CHACHRA", name: "KRITI CHACHRA", dept: "AIR 89", cont: "Batch V" },
    { Image: pic10327 , alt: "PRAKHAR JAIN", name: "PRAKHAR JAIN", dept: "AIR 90", cont: "Essay and Batch L" },
    { Image: pic10328 , alt: "ANMOL MITTAL", name: "ANMOL MITTAL", dept: "AIR 91", cont: "Interview Programme" },
    { Image: pic10329 , alt: "ADITYA", name: "ADITYA", dept: "AIR 92", cont: "Interview Programme" },
    { Image: pic10330 , alt: "CHALLAPALLE YASWANTHKUMARREDDY", name: "CHALLAPALLE YASWANTHKUMARREDDY", dept: "AIR 93", cont: "Interview Programme" },
    { Image: pic10331 , alt: "AAKASH SHRISHRIMAL", name: "AAKASH SHRISHRIMAL", dept: "AIR 94", cont: "Essay and Batch L" },
    { Image: pic10332 , alt: "MAHAMUNI VINAYAK PRAKASHRAO", name: "MAHAMUNI VINAYAK PRAKASHRAO", dept: "AIR 95", cont: "Interview Programme" },
    { Image: pic10333 , alt: "AMRIT JAIN", name: "AMRIT JAIN", dept: "AIR 96", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10334 , alt: "AYUSH GUPTA", name: "AYUSH GUPTA", dept: "AIR 98", cont: "Interview Programme" },
    { Image: picu21 ,   alt: "PRASSANNAKUMAR V", name: "PRASSANNAKUMAR V", dept: "AIR 100", cont: "Interview Programme" },
    { Image: dummy ,   alt: "DIVYA AKHAURI", name: "DIVYA AKHAURI", dept: "AIR 101", cont: "Interview Programme" },
    { Image: pic10335 , alt: "RISHABH KUMAR REWAR", name: "RISHABH KUMAR REWAR", dept: "AIR 104", cont: "Interview Programme" },
    { Image: pic10336 , alt: "SHUNMUGA VALLI E G", name: "SHUNMUGA VALLI E G", dept: "AIR 108", cont: "Sociology optional" },
    { Image: pic10337 , alt: "ARYA R NAIR", name: "ARYA R NAIR", dept: "AIR 113", cont: "Interview Programme" },
    { Image: pic10338 , alt: "YATISH R", name: "YATISH R", dept: "AIR 115", cont: "Mains Test Series (Mainstorming) - Batch Vl" },
    { Image: pic10339 , alt: "VAIDYA VALAY ANKITKUMAR", name: "VAIDYA VALAY ANKITKUMAR", dept: "AIR 116", cont: "Interview Programme" },
    { Image: pic10340 , alt: "NISHA", name: "NISHA", dept: "AIR 117", cont: "Interview Programme" },
    { Image: pic10341 , alt: "DEEPAK AGGARWAL", name: "DEEPAK AGGARWAL", dept: "AIR 118", cont: "Interview Programme" },
    { Image: pic10342 , alt: "BADDELI CHANDRAKANTH REDDY", name: "BADDELI CHANDRAKANTH REDDY", dept: "AIR 120", cont: "Mains Test Series (Mainstorming)" },
    { Image: pic10343 , alt: "K M PRIYANKA", name: "K M PRIYANKA", dept: "AIR 121", cont: "Interview Programme" },
    { Image: pic10344 , alt: "ANSHUL JAIN", name: "ANSHUL JAIN", dept: "AIR 122", cont: "Mains Test Series (Mainstorming) - Batch L" },
    { Image: pic10345 , alt: "KARTIK SHROTRIYA", name: "KARTIK SHROTRIYA", dept: "AIR 124", cont: "Interview Programme" },
    { Image: pic10346 , alt: "SWATHI SREE T", name: "SWATHI SREE T", dept: "AIR 126", cont: "Optional Test Series" },
    { Image: pic10347 , alt: "M V N V LAKSHMI SOUJANYA", name: "M V N V LAKSHMI SOUJANYA", dept: "AIR 127", cont: "Interview Programme" },
    { Image: pic10348 , alt: "KUNWAR AKASH SINGH", name: "KUNWAR AKASH SINGH", dept: "AIR 128", cont: "Interview Programme" },
    { Image: dummy ,   alt: "SHAHID AHMED", name: "SHAHID AHMED", dept: "AIR 129", cont: "JAMIA" },
    { Image: pic10349 , alt: "NISCHAY PRASAD M", name: "NISCHAY PRASAD M", dept: "AIR 130", cont: "Mainstorming - Essay" },
    { Image: pic10350 , alt: "VIVEK ARYA", name: "VIVEK ARYA", dept: "AIR 131", cont: "Interview Programme" },
    { Image: pic10351 , alt: "SHUBHAM KUMAR KHANDELWAL", name: "SHUBHAM KUMAR KHANDELWAL", dept: "AIR 133", cont: "Interview Programme" },
    { Image: pic10352,  alt: "RICHA KULKARNI", name: "RICHA KULKARNI", dept: "AIR 134", cont: "Interview Programme" },
    { Image: pic10353 , alt: "MALINI S", name: "MALINI S", dept: "AIR 135", cont: "Mainstorming - Batch V, Prelims Fitness" },
    { Image: pic10354 , alt: "KANDARKAR KAMALKISHOR DESHBHUS", name: "KANDARKAR KAMALKISHOR DESHBHUS", dept: "AIR 137", cont: "Interview Programme" },
    { Image: pic10355 , alt: "DUGAD DARSHAN PRAKASHCHAND", name: "DUGAD DARSHAN PRAKASHCHAND", dept: "AIR 138", cont: "Mainstorming - Batch L, Essay" },
    { Image: pic10356 , alt: "MEHAK MITTAL", name: "MEHAK MITTAL", dept: "AIR 140", cont: "Interview Programme" },
    { Image: pic10357 , alt: "SHAHANSHA K S", name: "SHAHANSHA K S", dept: "AIR 142", cont: "Interview Programme" },
    { Image: pic10358 , alt: "DEVI P", name: "DEVI P", dept: "AIR 143", cont: "Interview Programme" },
    { Image: pic10359 , alt: "ANANTH CHANDRASEKHAR", name: "ANANTH CHANDRASEKHAR", dept: "AIR 145", cont: "Interview Programme" },
    { Image: pic10360 , alt: "A B SILPA", name: "A B SILPA", dept: "AIR 147", cont: "Interview Programme" },
    { Image: pic10361 , alt: "PONMANI N", name: "PONMANI N", dept: "AIR 148", cont: "Prelims Cum Mains Batch, Optional Test Series" },
    { Image: pic10362 , alt: "ADARSH KANT SHUKLA", name: "ADARSH KANT SHUKLA", dept: "AIR 149", cont: "Interview Programme" },
    { Image: pic10363 , alt: "MINNU P M", name: "MINNU P M", dept: "AIR 150", cont: "Mains Test Series (Mainstorming) - Batch V + Essay" },
    { Image: pic10364 , alt: "SHREY SHASHANK", name: "SHREY SHASHANK", dept: "AIR 151", cont: "Interview Programme" },
    { Image: pic10365 , alt: "RAHUL L NAIR", name: "RAHUL L NAIR", dept: "AIR 154", cont: "Interview Programme" },
    { Image: pic10366 , alt: "CATHERINE SARANYA A", name: "CATHERINE SARANYA A", dept: "AIR 157", cont: "Optional Test Series, Prelims Cum Mains Batch" },
    { Image: pic10367 , alt: "SREETHU S S", name: "SREETHU S S", dept: "AIR 163", cont: "Interview Programme" },
    { Image: pic10368 , alt: "AVHAD NIVRUTTI SOMNATH", name: "AVHAD NIVRUTTI SOMNATH", dept: "AIR 166", cont: "Interview Programme" },
    { Image: pic10369 , alt: "VAGISHA JOSHI", name: "VAGISHA JOSHI", dept: "AIR 168", cont: "Interview Programme" },
    { Image: pic10370 , alt: "RALLAPALLI VASANTH KUMAR", name: "RALLAPALLI VASANTH KUMAR", dept: "AIR 170", cont: "Interview Programme" },
    { Image: pic10371 , alt: "UTKARSHA", name: "UTKARSHA", dept: "AIR 172", cont: "Interview Programme" },
    { Image: pic10372 , alt: "KASHYAP PARTH JAGDISH", name: "KASHYAP PARTH JAGDISH", dept: "AIR 174", cont: "Interview Programme" },
    { Image: pic10373 , alt: "ROMIL SINGH DONK", name: "ROMIL SINGH DONK", dept: "AIR 175", cont: "Interview Programme" },
    { Image: dummy ,    alt: "SHREYA SINGHAL", name: "SHREYA SINGHAL", dept: "AIR 176", cont: "JAMIA" },
    { Image: pic10374 , alt: "JUIKAR PRATIK CHANDRASHEKHAR", name: "JUIKAR PRATIK CHANDRASHEKHAR", dept: "AIR 177", cont: "Interview Programme" },
    { Image: pic10375 , alt: "RISHI KUMAR", name: "RISHI KUMAR", dept: "AIR 179", cont: "Interview Programme" },
    { Image: pic10376 , alt: "PRIYANGA R A", name: "PRIYANGA R A", dept: "AIR 181", cont: "Interview Programme" },
    { Image: pic10377 , alt: "SANDEEP KUMAR", name: "SANDEEP KUMAR", dept: "AIR 186", cont: "Interview Programme" },
    { Image: pic10378 , alt: "ASHISH GANGWAR", name: "ASHISH GANGWAR", dept: "AIR 188", cont: "Interview Programme" },
    { Image: pic10379 , alt: "GAURAV AGRAWAL", name: "GAURAV AGRAWAL", dept: "AIR 192", cont: "Interview Programme" },
    { Image: pic10380 , alt: "RINA PRADHAN", name: "RINA PRADHAN", dept: "AIR 194", cont: "Interview Programme" },
    { Image: pic10381 , alt: "NAMAN KUMAR", name: "NAMAN KUMAR", dept: "AIR 197", cont: "Interview Programme" },
    { Image: picu18 ,   alt: "MUKUND TIBREWAL", name: "MUKUND TIBREWAL", dept: "AIR 200", cont: "Interview Programme" },
    { Image: pic10383 , alt: "DEWANSH PANDEY", name: "DEWANSH PANDEY", dept: "AIR 201", cont: "Interview Programme" },
    { Image: pic10384 , alt: "KAJAL", name: "KAJAL", dept: "AIR 202", cont: "Interview Programme" },
    { Image: dummy ,    alt: "MOHAMMAD AAQUIB", name: "MOHAMMAD AAQUIB", dept: "AIR 203", cont: "JAMIA" },   
    { Image: pic10385 , alt: "CHIRAG JAIN", name: "CHIRAG JAIN", dept: "AIR 205", cont: "Mainstorming Batch L + Essay" },
    { Image: dummy ,    alt: "DEEKSHA", name: "DEEKSHA", dept: "AIR 208", cont: "Mainstorming Batch V + Mains Crash Course" },
    { Image: pic10386 , alt: "GOBBILLA VIDYADHARI", name: "GOBBILLA VIDYADHARI", dept: "AIR 211", cont: "Prelims Cum Mains Batch" },
    { Image: pic10387 , alt: "NIRJA ANISH SHAH", name: "NIRJA ANISH SHAH", dept: "AIR 213", cont: "Interview Programme" },
    { Image: pic10388 , alt: "SHAHNAZ I", name: "SHAHNAZ I", dept: "AIR 217", cont: "Interview Programme" },
    { Image: pic10389 , alt: "KANKANALA RAHUL REDDY", name: "KANKANALA RAHUL REDDY", dept: "AIR 218", cont: "Interview Programme" },
    { Image: dummy ,   alt: "SANCHIT GANGWAR", name: "SANCHIT GANGWAR", dept: "AIR 222", cont: "Interview Programme" },
    { Image: pic10390 , alt: "DESAI TUSHAR UTTAM", name: "DESAI TUSHAR UTTAM", dept: "AIR 224", cont: "Interview Programme" },
    { Image: pic10391 , alt: "SAISHA RAJ ORKE", name: "SAISHA RAJ ORKE", dept: "AIR 228", cont: "Interview Programme" },
    { Image: pic10392 , alt: "WAGEESH SHROTRIYA", name: "WAGEESH SHROTRIYA", dept: "AIR 230", cont: "Interview Programme" },
    { Image: pic10393 , alt: "SHUBHAM BAJAJ", name: "SHUBHAM BAJAJ", dept: "AIR 232", cont: "Mainstorming Batch L + Essay" },
    { Image: pic10394 , alt: "HARSH PARASHAR", name: "HARSH PARASHAR", dept: "AIR 233", cont: "Interview Programme" },
    { Image: pic10395 , alt: "SHRINIVAS M P", name: "SHRINIVAS M P", dept: "AIR 235", cont: "Interview Programme" },
    { Image: pic10396 , alt: "DILPREET SINGH", name: "DILPREET SINGH", dept: "AIR 237", cont: "Interview Programme" },
    { Image: picu7 ,   alt: "DIKSHA", name: "DIKSHA", dept: "AIR 238", cont: "Interview Programme" },
    { Image: pic10398 , alt: "ARPIT SANGAL", name: "ARPIT SANGAL", dept: "AIR 239", cont: "Interview Programme" },
    { Image: dummy ,   alt: "ANSHUMAN YADAV", name: "ANSHUMAN YADAV", dept: "AIR 242", cont: "Mainstorming Batch L" },
    { Image: pic10399 , alt: "PURVI NANDA", name: "PURVI NANDA", dept: "AIR 244", cont: "Interview Programme" },
    { Image: pic10400 , alt: "SAUREESH SAHAI", name: "SAUREESH SAHAI", dept: "AIR 245", cont: "Interview Programme" },
    { Image: pic10401 , alt: "SHOBHIKA PATHAK", name: "SHOBHIKA PATHAK", dept: "AIR 248", cont: "Sociology test series" },
    { Image: pic10402 , alt: "RADHIKA SURI", name: "RADHIKA SURI", dept: "AIR 249", cont: "Interview Programme" },
    { Image: pic10403 , alt: "THASNI SHANAVAS", name: "THASNI SHANAVAS", dept: "AIR 250", cont: "Interview Programme" },
    { Image: pic10404,  alt: "ANIRUDH R GANGAVARAM", name: "ANIRUDH R GANGAVARAM", dept: "AIR 252", cont: "Interview Programme" },
    { Image: pic10405 , alt: "VAIBHAV JINDAL", name: "VAIBHAV JINDAL", dept: "AIR 253", cont: "Interview Programme" },
    { Image: pic10406 , alt: "AJESH SINGH SENGAR", name: "AJESH SINGH SENGAR", dept: "AIR 254", cont: "Interview Programme" },
    { Image: pic10407 , alt: "SURAJ D", name: "SURAJ D", dept: "AIR 255", cont: "Optional Test Series, Prelims Cum Mains Batch" },
    { Image: dummy ,   alt: "RESHMA A L", name: "RESHMA A L", dept: "AIR 256", cont: "Interview Programme" },
    { Image: pic10408 , alt: "ARJUN K", name: "ARJUN K", dept: "AIR 257", cont: "Interview Programme" },
    { Image: pic10409 , alt: "RINKU", name: "RINKU", dept: "AIR 259", cont: "Interview Programme" },
    { Image: dummy ,   alt: "SHIKHAR CHOUDHARY", name: "SHIKHAR CHOUDHARY", dept: "AIR 263", cont: "Optional Test Series" },
    { Image: pic10410 , alt: "ANUJ SHARMA", name: "ANUJ SHARMA", dept: "AIR 264", cont: "Interview Programme" },
    { Image: pic10411 , alt: "ANKUSH MANGAL", name: "ANKUSH MANGAL", dept: "AIR 265", cont: "Optional Test Series" },
    { Image: pic10412 , alt: "NITISH RAJORA", name: "NITISH RAJORA", dept: "AIR 268", cont: "Interview Programme" },
    { Image: pic10413 , alt: "SHREYANSH SURANA", name: "SHREYANSH SURANA", dept: "AIR 269", cont: "Mainstorming Batch L + Essay" },
    { Image: dummy ,   alt: "MD HARIS SUMAIR", name: "MD HARIS SUMAIR", dept: "AIR 270", cont: "Interview Programme" },
    { Image: pic10414 , alt: "SELVAVINODHINI V", name: "SELVAVINODHINI V", dept: "AIR 272", cont: "Interview Programme" },
    { Image: pic10415 , alt: "DHEERAJ KUNUBILLI", name: "DHEERAJ KUNUBILLI", dept: "AIR 273", cont: "Interview Programme" },
    { Image: pic10416 , alt: "ABHISHEK VASHISHTHA", name: "ABHISHEK VASHISHTHA", dept: "AIR 274", cont: "Interview Programme" },
    { Image: pic10417 , alt: "ARPIT JAIN", name: "ARPIT JAIN", dept: "AIR 279", cont: "Mainstorming Batch L + Essay" },
    { Image: pic10418 , alt: "ARUN BALGOTRA", name: "ARUN BALGOTRA", dept: "AIR 280", cont: "Optional Test Series" },
    { Image: pic10419 , alt: "RISHABH RUNWAL", name: "RISHABH RUNWAL", dept: "AIR 281", cont: "Mainstorming Batch L + Essay" },
    { Image: dummy ,   alt: "ALTAMASH GHAZI", name: "ALTAMASH GHAZI", dept: "AIR 282", cont: "Interview Programme" },
    { Image: pic10420 , alt: "AHMED HASANUZZAMAN CHOUDHURY", name: "AHMED HASANUZZAMAN CHOUDHURY", dept: "AIR 283", cont: "Interview Programme" },
    { Image: pic10421 , alt: "NIDHI", name: "NIDHI", dept: "AIR 286", cont: "Interview Programme" },
    { Image: pic10422 , alt: "NITISH GUPTA", name: "NITISH GUPTA", dept: "AIR 287", cont: "Mainstorming - RAPID" },
    { Image: pic10423 , alt: "NC B REX", name: "NC B REX", dept: "AIR 293", cont: "Interview Programme" },
    { Image: dummy ,   alt: "PRINCE KUMAR", name: "PRINCE KUMAR", dept: "AIR 295", cont: "Interview Programme" },
    { Image: pic10424 , alt: "NIKHIL AGARWAL", name: "NIKHIL AGARWAL", dept: "AIR 298", cont: "Interview Programme" },
    { Image: dummy ,   alt: "THEJAS U P", name: "THEJAS U P", dept: "AIR 300", cont: "Mainstorming Batch V + Essay" },
    { Image: pic10425 , alt: "HARSHA PRIYAMVADA", name: "HARSHA PRIYAMVADA", dept: "AIR 303", cont: "Interview Programme" },
    { Image: pic10426 , alt: "TUSHAR MEHRA", name: "TUSHAR MEHRA", dept: "AIR 306", cont: "Interview Programme" },
    { Image: pic10427 , alt: "SHELLY", name: "SHELLY", dept: "AIR 308", cont: "JATF" },
    { Image: picu22 ,   alt: "PREKSHA JAIN", name: "PREKSHA JAIN", dept: "AIR 309", cont: "Mainstorming Batch L + Essay" },
    { Image: picu32 ,   alt: "S GAUTHAM RAJ", name: "S GAUTHAM RAJ", dept: "AIR 311", cont: "Interview Programme" },
    { Image: pic10428 , alt: "ADITYA SINGH CHAUHAN", name: "ADITYA SINGH CHAUHAN", dept: "AIR 315", cont: "Interview Programme" },
    { Image: dummy ,   alt: "SARA ASHRAF", name: "SARA ASHRAF", dept: "AIR 316", cont: "Interview Programme" },
    { Image: dummy ,   alt: "INDRASHIS DATTA", name: "INDRASHIS DATTA", dept: "AIR 318", cont: "Interview Programme" },
    { Image: pic10429 , alt: "SHREYA TYAGI", name: "SHREYA TYAGI", dept: "AIR 319", cont: "Mainstorming Batch L" },
    { Image: pic10430 , alt: "ANKITA PUWAR", name: "ANKITA PUWAR", dept: "AIR 321", cont: "Interview Programme" },
    { Image: pic10431 , alt: "NETRA METI", name: "NETRA METI", dept: "AIR 326", cont: "Interview Programme" },
    { Image: pic10432 , alt: "ABHISHEK SAINI", name: "ABHISHEK SAINI", dept: "AIR 327", cont: "Interview Programme" },
    { Image: pic10433 , alt: "SANDHI JAIN", name: "SANDHI JAIN", dept: "AIR 329", cont: "Interview Programme" },
    { Image: pic10434 , alt: "JAYANTI JHA", name: "JAYANTI JHA", dept: "AIR 330", cont: "Interview Programme" },
    { Image: pic10435 , alt: "PAWANJOT KAUR", name: "PAWANJOT KAUR", dept: "AIR 332", cont: "Interview Programme" },
    { Image: pic10436 , alt: "SAMIKSHA RATNESHCHAND JAIN", name: "SAMIKSHA RATNESHCHAND JAIN", dept: "AIR 333", cont: "Interview Programme" },
    { Image: pic10437 , alt: "SAHIL SANGWAN", name: "SAHIL SANGWAN", dept: "AIR 336", cont: "Interview Programme" },
    { Image: pic10438 , alt: "SUMIT KUMAR PANDEY", name: "SUMIT KUMAR PANDEY", dept: "AIR 337", cont: "Interview Programme" },
    { Image: pic10439 , alt: "PALLAVI VERMA", name: "PALLAVI VERMA", dept: "AIR 340", cont: "Sociology test series" },
    { Image: pic10440 , alt: "ABHI JAIN", name: "ABHI JAIN", dept: "AIR 341", cont: "Mainstorming Batch L + Essay" },
    { Image: pic10441 , alt: "ARPIT R PARAKH", name: "ARPIT R PARAKH", dept: "AIR 342", cont: "Interview Programme" },
    { Image: pic10442 , alt: "PRADEEP K", name: "PRADEEP K", dept: "AIR 343", cont: "Prelims Cum Mains Batch - 2018 Batch, Optional Test Series" },
    { Image: pic10443 , alt: "ARUN PANDIANATHAN M", name: "ARUN PANDIANATHAN M", dept: "AIR 344", cont: "Mainstorming (GS+Optional) - 2018,2019 Batch" },
    { Image: dummy ,   alt: "SAURABH YADAV", name: "SAURABH YADAV", dept: "AIR 346", cont: "Interview Programme" },
    { Image: pic10444 , alt: "ROHIT NEMA", name: "ROHIT NEMA", dept: "AIR 347", cont: "Mainstorming (RAPID) - 2020 Batch" },
    { Image: pic10445 , alt: "ANAMIKA", name: "ANAMIKA", dept: "AIR 348", cont: "Interview Programme" },
    { Image: pic10446 , alt: "SIVA RAMAN N U", name: "SIVA RAMAN N U", dept: "AIR 351", cont: "Optional Test Series - 2020 Batch" },
    { Image: dummy ,   alt: "GUNJAL SURAJ BHAUSAHEB", name: "GUNJAL SURAJ BHAUSAHEB", dept: "AIR 353", cont: "Optional Test Series - 2020 Batch" },
    { Image: pic10447 , alt: "MEGHA JAIN", name: "MEGHA JAIN", dept: "AIR 354", cont: "Mainstorming Batch L + Essay" },
    { Image: dummy ,   alt: "GOKUL S", name: "GOKUL S", dept: "AIR 357", cont: "Mainstorming Batch L + Essay" },
    { Image: pic10448 , alt: "MANOJ KUMAR", name: "MANOJ KUMAR", dept: "AIR 358", cont: "Interview Programme" },
    { Image: pic10449 , alt: "CHILUMULA RAJANIKANT", name: "CHILUMULA RAJANIKANT", dept: "AIR 364", cont: "Optional Test Series - 2018 Batch" },
    { Image: pic10450 , alt: "VIMALA M", name: "VIMALA M", dept: "AIR 366", cont: "Optional Test Series" },
    { Image: pic10451 , alt: "PRAJWAL", name: "PRAJWAL", dept: "AIR 367", cont: "Interview Programme" },
    { Image: pic10452 , alt: "HEMANT KALAL", name: "HEMANT KALAL", dept: "AIR 371", cont: "Interview Programme" },
    { Image: pic10453 , alt: "ABHISHEK", name: "ABHISHEK", dept: "AIR 374", cont: "Interview Programme" },
    { Image: pic10454 , alt: "KIRITHIKA CM", name: "KIRITHIKA CM", dept: "AIR 382", cont: "Interview Programme" },
    { Image: pic10455 , alt: "ARPITA ASHOK THUBE", name: "ARPITA ASHOK THUBE", dept: "AIR 383", cont: "Interview Programme" },
    { Image: pic10456 , alt: "U VIBU KRISHNAA", name: "U VIBU KRISHNAA", dept: "AIR 384", cont: "Interview Programme" },
    { Image: pic10457 , alt: "SAGAR A WADI", name: "SAGAR A WADI", dept: "AIR 385", cont: "Mainstorming (GS) - 2018,2019 Batch" },
    { Image: pic10458 , alt: "KOWSALYA MURUGASAMY", name: "KOWSALYA MURUGASAMY", dept: "AIR 386", cont: "Interview Programme" },
    { Image: pic10459 , alt: "MOHIBULLAH ANSARI", name: "MOHIBULLAH ANSARI", dept: "AIR 389", cont: "JAMIA + Optional Test Series" },
    { Image: dummy ,   alt: "ASHISH KUMAR VERMA", name: "ASHISH KUMAR VERMA", dept: "AIR 393", cont: "Interview Programme" },
    { Image: pic10460 , alt: "BHARAT SINGH", name: "BHARAT SINGH", dept: "AIR 405", cont: "Interview Programme" },
    { Image: pic10461 , alt: "SIBIN P", name: "SIBIN P", dept: "AIR 408", cont: "Interview Programme" },
    { Image: pic10462,  alt: "PUSHKAR VERMA", name: "PUSHKAR VERMA", dept: "AIR 409", cont: "Optional Test Series" },
    { Image: dummy ,   alt: "PARICHAY KUMAR", name: "PARICHAY KUMAR", dept: "AIR 410", cont: "Interview Programme" },
    { Image: pic10463 , alt: "SAURABH SINGH", name: "SAURABH SINGH", dept: "AIR 411", cont: "Interview Programme" },
    { Image: pic10464 , alt: "NITHYA RADHAKRISHNAN", name: "NITHYA RADHAKRISHNAN", dept: "AIR 415", cont: "RAPID + Optional Test Series" },
    { Image: pic10465 , alt: "DHEERAJ YADAV", name: "DHEERAJ YADAV", dept: "AIR 417", cont: "Interview Programme" },
    { Image: pic10466,  alt: "AKSHAY PRAMOD SABADRA", name: "AKSHAY PRAMOD SABADRA", dept: "AIR 418", cont: "Mains Test Series (Mainstorming) Batch L + Essay" },
    { Image: pic10467 , alt: "HARI PRASANTH M R", name: "HARI PRASANTH M R", dept: "AIR 419", cont: "Optional Test Series - 2020 Batch" },
    { Image: pic10468 , alt: "RAVINDRA KUMAR GUPTA", name: "RAVINDRA KUMAR GUPTA", dept: "AIR 420", cont: "Interview Programme" },
    { Image: pic10469 , alt: "THAMARAI PRIYA M", name: "THAMARAI PRIYA M", dept: "AIR 424", cont: "Mains Test Series (Mainstorming), Sociology test series" },
    { Image: dummy ,   alt: "DIVYANSH SINGH", name: "DIVYANSH SINGH", dept: "AIR 425", cont: "RAPID+" },
    { Image: dummy ,   alt: "SACHIN YADAV", name: "SACHIN YADAV", dept: "AIR 428", cont: "Interview Programme" },
    { Image: pic10470 , alt: "AMIT RANJAN", name: "AMIT RANJAN", dept: "AIR 431", cont: "Interview Programme" },
    { Image: dummy ,   alt: "AMRITPAL KAUR", name: "AMRITPAL KAUR", dept: "AIR 435", cont: "Optional Test Series" },
    { Image: pic10471 , alt: "G ARAVINDH", name: "G ARAVINDH", dept: "AIR 436", cont: "Mainstorming (GS+Optional) - 2019,2020 Batch" },
    { Image: pic10472 , alt: "THIRUPATHIRAO GHANTA", name: "THIRUPATHIRAO GHANTA", dept: "AIR 441", cont: "Mains Test Series (Mainstorming) Batch L" },
    { Image: pic10473 , alt: "JAYAKRISHNAN V M", name: "JAYAKRISHNAN V M", dept: "AIR 444", cont: "Mains Test Series (Mainstorming) Batch L" },
    { Image: pic10474 , alt: "FAISAL RAZA", name: "FAISAL RAZA", dept: "AIR 447", cont: "JAMIA + Optional Test Series" },
    { Image: pic10475 , alt: "RAUT AMAR BHIMRAO", name: "RAUT AMAR BHIMRAO", dept: "AIR 449", cont: "Interview Programme" },
    { Image: dummy ,   alt: "S MOHAMMED YAKUB", name: "S MOHAMMED YAKUB", dept: "AIR 450", cont: "Interview Programme" },
    { Image: pic10476 , alt: "ARJUN G S", name: "ARJUN G S", dept: "AIR 452", cont: "Interview Programme" },
    { Image: dummy ,   alt: "NAGARGOJE SHUBHAM BHAUSAHEB", name: "NAGARGOJE SHUBHAM BHAUSAHEB", dept: "AIR 453", cont: "Interview Programme" },
    { Image: pic10477 , alt: "RISHABH", name: "RISHABH", dept: "AIR 454", cont: "Interview Programme" },
    { Image: dummy ,   alt: "PAWAR OMKAR MATHUKAR", name: "PAWAR OMKAR MATHUKAR", dept: "AIR 455", cont: "Interview Programme" },
    { Image: pic10478 , alt: "SHWETHA K SUGATHAN", name: "SHWETHA K SUGATHAN", dept: "AIR 456", cont: "Sociology test series" },
    { Image: pic10479 , alt: "RASHMI RANI", name: "RASHMI RANI", dept: "AIR 457", cont: "Interview Programme" },
    { Image: pic10480 , alt: "T PRATEEK- RAO", name: "T PRATEEK- RAO", dept: "AIR 459", cont: "Interview Programme" },
    { Image: pic10481 , alt: "MOHIT RAWAT", name: "MOHIT RAWAT", dept: "AIR 462", cont: "Interview Programme" },
    { Image: pic10482 , alt: "BABITARANI SWAIN", name: "BABITARANI SWAIN", dept: "AIR 464", cont: "Interview Programme" },
    { Image: pic10483 , alt: "BHEDA VIVEK PRAVINKUMAR", name: "BHEDA VIVEK PRAVINKUMAR", dept: "AIR 465", cont: "Interview Programme" },
    { Image: pic10484 , alt: "DHARMENDRA KUMAR", name: "DHARMENDRA KUMAR", dept: "AIR 467", cont: "Interview Programme" },
    { Image: pic10485 , alt: "BINDU MANI R N", name: "BINDU MANI R N", dept: "AIR 468", cont: "Interview Programme" },
    { Image: pic10486 , alt: "POOJA KUMARI", name: "POOJA KUMARI", dept: "AIR 472", cont: "Interview Programme" },
    { Image: pic10487 , alt: "ANITA YADAV", name: "ANITA YADAV", dept: "AIR 473", cont: "Interview Programme" },
    { Image: pic10488 , alt: "PRANAV VINOD THAKARE", name: "PRANAV VINOD THAKARE", dept: "AIR 476", cont: "Interview Programme" },
    { Image: pic10489 , alt: "MANSI", name: "MANSI", dept: "AIR 479", cont: "Interview Programme" },
    { Image: pic10490 , alt: "ASWATHY S", name: "ASWATHY S", dept: "AIR 481", cont: "Interview Programme" },
    { Image: dummy ,   alt: "DHIMAN CHAKMA", name: "DHIMAN CHAKMA", dept: "AIR 482", cont: "JAMIA" },
    { Image: pic10491 , alt: "VRUSHTI JAIN", name: "VRUSHTI JAIN", dept: "AIR 484", cont: "Interview Programme" },
    { Image: pic10492 , alt: "TUSHAR ANAND", name: "TUSHAR ANAND", dept: "AIR 486", cont: "Interview Programme" },
    { Image: dummy ,   alt: "KUMAR KESHAV", name: "KUMAR KESHAV", dept: "AIR 491", cont: "Optional Test Series" },
    { Image: pic10493 , alt: "MOHAMED JAVED A", name: "MOHAMED JAVED A", dept: "AIR 493", cont: "Interview Programme" },
    { Image: dummy ,   alt: "RAKESH RANJAN", name: "RAKESH RANJAN", dept: "AIR 494", cont: "RAPID+" },
    { Image: pic10494 , alt: "RAJDEEP SINGH", name: "RAJDEEP SINGH", dept: "AIR 495", cont: "Interview Programme" },
    { Image: pic10495 , alt: "NEENA VISWANATH", name: "NEENA VISWANATH", dept: "AIR 496", cont: "Interview Programme" },
    { Image: pic10496 , alt: "SUBRAMANIVELAN J", name: "SUBRAMANIVELAN J", dept: "AIR 497", cont: "Prelims Cum Mains Batch + Optional Test Series - 2017 Batch, Mains Test Series (Mainstorming) - 2019 , 2020 Batch" },
    { Image: pic10497 , alt: "MODAK SHRIKANT RAMRAO", name: "MODAK SHRIKANT RAMRAO", dept: "AIR 499", cont: "Interview Programme" },
    { Image: pic10498 , alt: "SUNNY RAJ", name: "SUNNY RAJ", dept: "AIR 500", cont: "Interview Programme" },
    { Image: pic10499 , alt: "WAYKOS ABHIJIT JINCHANDRA", name: "WAYKOS ABHIJIT JINCHANDRA", dept: "AIR 501", cont: "Interview Programme" },
    { Image: pic10500 , alt: "HARISH JAIN", name: "HARISH JAIN", dept: "AIR 503", cont: "Mainstorming Batch L + Essay" },
    { Image: pic10501 , alt: "MALASHREE M V", name: "MALASHREE M V", dept: "AIR 504", cont: "Mainstorming (GS) - 2018 Batch" },
    { Image: pic10502 , alt: "HARSHIL R MEENA", name: "HARSHIL R MEENA", dept: "AIR 505", cont: "Interview Programme" },
    { Image: pic10503 , alt: "MANPREET SINGH SUDAN", name: "MANPREET SINGH SUDAN", dept: "AIR 506", cont: "Interview Programme" },
    { Image: pic10504 , alt: "PRAKHAR PANDEY", name: "PRAKHAR PANDEY", dept: "AIR 507", cont: "Interview Programme" },
    { Image: pic10505 , alt: "KANKANALA ANIL KUMAR", name: "KANKANALA ANIL KUMAR", dept: "AIR 508", cont: "Mainstomring (GS) - 2018,2019 Batch" },
    { Image: dummy ,   alt: "MUSALE ANUJA ANANT", name: "MUSALE ANUJA ANANT", dept: "AIR 511", cont: "Interview Programme" },
    { Image: dummy ,   alt: "RAJESH RANJAN", name: "RAJESH RANJAN", dept: "AIR 512", cont: "Mainstomring (GS) - 2018,2019 Batch" },
    { Image: pic10506 , alt: "YADAV RANJIT MOHAN", name: "YADAV RANJIT MOHAN", dept: "AIR 513", cont: "Interview Programme" },
    { Image: pic10507 , alt: "NIVEDITHA RAJ", name: "NIVEDITHA RAJ", dept: "AIR 514", cont: "Interview Programme" },
    { Image: pic10508 , alt: "ATUL SAGAR", name: "ATUL SAGAR", dept: "AIR 515", cont: "Interview Programme" },
    { Image: pic10509 , alt: "KULKARNI ANIKET LAXMIKANT", name: "KULKARNI ANIKET LAXMIKANT", dept: "AIR 517", cont: "Interview Programme" },
    { Image: pic10510 , alt: "RAVI MEENA", name: "RAVI MEENA", dept: "AIR 518", cont: "Interview Programme" },
    { Image: dummy ,   alt: "URJA VIKAS JAIN", name: "URJA VIKAS JAIN", dept: "AIR 519", cont: "Interview Programme" },
    { Image: pic10511 , alt: "ARJIT MAHAJAN", name: "ARJIT MAHAJAN", dept: "AIR 521", cont: "Interview Programme" },
    { Image: pic10512 , alt: "KULKARNI SHRIKANT MADHAV", name: "KULKARNI SHRIKANT MADHAV", dept: "AIR 525", cont: "Interview Programme" },
    { Image: pic10513 , alt: "KISHLAY KUSHWAHA", name: "KISHLAY KUSHWAHA", dept: "AIR 526", cont: "Interview Programme" },
    { Image: pic10514 , alt: "PRANJAL PRATEEK", name: "PRANJAL PRATEEK", dept: "AIR 529", cont: "Interview Programme" },
    { Image: pic10515 , alt: "SUMIT PAUL", name: "SUMIT PAUL", dept: "AIR 530", cont: "Interview Programme" },
    { Image: dummy ,   alt: "URVASHI SENGAR", name: "URVASHI SENGAR", dept: "AIR 532", cont: "Interview Programme" },
    { Image: dummy ,   alt: "NIRANJAN KUMAR", name: "NIRANJAN KUMAR", dept: "AIR 535", cont: "Interview Programme" },
    { Image: pic10516 , alt: "HIRDESH PATEL", name: "HIRDESH PATEL", dept: "AIR 537", cont: "Interview Programme" },
    { Image: pic10517 , alt: "BASANT SINGH", name: "BASANT SINGH", dept: "AIR 539", cont: "Interview Programme" },
    { Image: pic10518 , alt: "GUNDRATHI PRUTHVINATH GOUD", name: "GUNDRATHI PRUTHVINATH GOUD", dept: "AIR 541", cont: "Interview Programme" },
    { Image: dummy ,   alt: "CHANDRASHEKHAR MEHRA", name: "CHANDRASHEKHAR MEHRA", dept: "AIR 543", cont: "Interview Programme" },
    { Image: pic10519 , alt: "BAIRY RUTHVIK", name: "BAIRY RUTHVIK", dept: "AIR 549", cont: "Interview Programme" },
    { Image: pic10520 , alt: "AYUSH YADAV", name: "AYUSH YADAV", dept: "AIR 550", cont: "Interview Programme" },
    { Image: pic10521 , alt: "RAGHAVENDRA N", name: "RAGHAVENDRA N", dept: "AIR 555", cont: "Interview Programme" },
    { Image: dummy ,   alt: "KHAN AASIM KIFAYAT KHAN", name: "KHAN AASIM KIFAYAT KHAN", dept: "AIR 558", cont: "Interview Programme" },
    { Image: pic10522 , alt: "GARUD MADHURI BHANUDAS", name: "GARUD MADHURI BHANUDAS", dept: "AIR 561", cont: "Interview Programme" },
    { Image: pic10523 , alt: "SATINDER KAUR", name: "SATINDER KAUR", dept: "AIR 563", cont: "Interview Programme" },
    { Image: pic10524 , alt: "SNEHAL VASANTRAO DHOKEY", name: "SNEHAL VASANTRAO DHOKEY", dept: "AIR 564", cont: "Interview Programme" },
    { Image: pic10525 , alt: "VIKAS AGARWAL", name: "VIKAS AGARWAL", dept: "AIR 568", cont: "Interview Programme" },
    { Image: pic10526 , alt: "AASHISH KUMAR", name: "AASHISH KUMAR", dept: "AIR 570", cont: "Interview Programme" },
    { Image: picu14 ,   alt: "KRISHNA KUMAR S", name: "KRISHNA KUMAR S", dept: "AIR 571", cont: "Mainstorming (GS+Optional Test Series) - 2017,2018,2019 Batch" },
    { Image: pic10527 , alt: "SHRIDEVI B V", name: "SHRIDEVI B V", dept: "AIR 573", cont: "Interview Programme" },
    { Image: pic10528 , alt: "RISHMA B J", name: "RISHMA B J", dept: "AIR 575", cont: "Optional Test Series" },
    { Image: pic10529 , alt: "SURYA U", name: "SURYA U", dept: "AIR 576", cont: "Interview Programme" },
    { Image: pic10530 , alt: "SWAATHI RATNA S", name: "SWAATHI RATNA S", dept: "AIR 580", cont: "Mainstorming (GS+Optional) - 2018 Batch" },
    { Image: pic10531 , alt: "MANISH KUMAR", name: "MANISH KUMAR", dept: "AIR 581", cont: "Interview Programme" },
    { Image: pic10532 , alt: "MUSALE ANUJA ANANT", name: "MUSALE ANUJA ANANT", dept: "AIR 582", cont: "Interview Programme" },
    { Image: pic10533 , alt: "KOTE ANIL KUMAR", name: "KOTE ANIL KUMAR", dept: "AIR 584", cont: "Interview Programme" },
    { Image: pic10534 , alt: "ABHIJEET SINGH", name: "ABHIJEET SINGH", dept: "AIR 586", cont: "Interview Programme" },
    { Image: dummy ,   alt: "PALWE VIKAS BALASAHEB", name: "PALWE VIKAS BALASAHEB", dept: "AIR 587", cont: "Optional Test Series" },
    { Image: pic10535 , alt: "MOHAMED RISWIN I", name: "MOHAMED RISWIN I", dept: "AIR 589", cont: "Interview Programme" },
    { Image: dummy ,   alt: "VISHAL SARASWAT", name: "VISHAL SARASWAT", dept: "AIR 591", cont: "Interview Programme" },
    { Image: pic10536 , alt: "SWATHIKA R P", name: "SWATHIKA R P", dept: "AIR 593", cont: "Interview Programme" },
    { Image: pic10537 , alt: "DAMINI DIWAKAR", name: "DAMINI DIWAKAR", dept: "AIR 594", cont: "Mainstorming Batch L + Essay" },
    { Image: pic10538 , alt: "AMAN PRAKASH MEENA", name: "AMAN PRAKASH MEENA", dept: "AIR 596", cont: "Interview Programme" },
    { Image: pic10539 , alt: "DIPENDRA ADHIKARI", name: "DIPENDRA ADHIKARI", dept: "AIR 600", cont: "Interview Programme" },
    { Image: pic10540 , alt: "ADITYA KUMAR", name: "ADITYA KUMAR", dept: "AIR 605", cont: "Interview Programme" },
    { Image: pic10541 , alt: "UTHAYAKUMAR R", name: "UTHAYAKUMAR R", dept: "AIR 608", cont: "Mainstorming Batch V" },
    { Image: pic10542 , alt: "SACHIN AGRAWAL", name: "SACHIN AGRAWAL", dept: "AIR 610", cont: "Interview Programme" },
    { Image: dummy ,   alt: "IQBAL RASOOL DAR", name: "IQBAL RASOOL DAR", dept: "AIR 611", cont: "JAMIA" },
    { Image: pic10543 , alt: "VINOD KUMAR MEENA", name: "VINOD KUMAR MEENA", dept: "AIR 613", cont: "Interview Programme" },
    { Image: pic10544 , alt: "VIDYAGAR AJINKYA ANANT", name: "VIDYAGAR AJINKYA ANANT", dept: "AIR 617", cont: "Interview Programme" },
    { Image: pic10545 , alt: "KSHETRIMAYUM DEEPI CHANU", name: "KSHETRIMAYUM DEEPI CHANU", dept: "AIR 621", cont: "Interview Programme" },
    { Image: pic10546 , alt: "NIMISHI TRIPATHI", name: "NIMISHI TRIPATHI", dept: "AIR 622", cont: "Interview Programme" },
    { Image: pic10547 , alt: "DEEPAK GUPTA", name: "DEEPAK GUPTA", dept: "AIR 623", cont: "Interview Programme" },
    { Image: pic10548 , alt: "SANJEEV MANDIA", name: "SANJEEV MANDIA", dept: "AIR 624", cont: "Interview Programme" },
    { Image: dummy ,   alt: "SHUBHAM SINGH", name: "SHUBHAM SINGH", dept: "AIR 631", cont: "Interview Programme" },
    { Image: pic10549 , alt: "YOGESH MANDHAIYA", name: "YOGESH MANDHAIYA", dept: "AIR 637", cont: "Interview Programme" },
    { Image: pic10550 , alt: "KUNAL UTTAM SHROTE", name: "KUNAL UTTAM SHROTE", dept: "AIR 640", cont: "Interview Programme" },
    { Image: pic10551 , alt: "SAYALI ASHOK GAIKWAD", name: "SAYALI ASHOK GAIKWAD", dept: "AIR 641", cont: "Interview Programme" },
    { Image: pic10552 , alt: "SATYAM TIWARI", name: "SATYAM TIWARI", dept: "AIR 644", cont: "Optional Test Series" },
    { Image: pic10553 , alt: "MANISH KUMAR MEENA", name: "MANISH KUMAR MEENA", dept: "AIR 645", cont: "Interview Programme" },
    { Image: pic10554 , alt: "SULEKHA JAGARWAR", name: "SULEKHA JAGARWAR", dept: "AIR 646", cont: "Interview Programme" },
    { Image: pic10555 , alt: "SAHITYA V", name: "SAHITYA V", dept: "AIR 647", cont: "Interview Programme" },
    { Image: pic10556 , alt: "KELKAR SUBHRAMANYA BHALCHANDRA", name: "KELKAR SUBHRAMANYA BHALCHANDRA", dept: "AIR 653", cont: "Interview Programme" },
    { Image: pic10557 , alt: "K DHARAMVEER CHOWHAN", name: "K DHARAMVEER CHOWHAN", dept: "AIR 657", cont: "Prelims Cum Mains Batch (Adyar) - 2018 Batch Optional Test Series - 2018 Batch" },
    { Image: pic10558 , alt: "KAMAL SHARMA", name: "KAMAL SHARMA", dept: "AIR 659", cont: "Interview Programme" },
    { Image: pic10559 , alt: "DHOTRE SUMITKUMAR DATTAHARI", name: "DHOTRE SUMITKUMAR DATTAHARI", dept: "AIR 660", cont: "Interview Programme" },
    { Image: pic10560 , alt: "VISHAL CHAUDHARY", name: "VISHAL CHAUDHARY", dept: "AIR 665", cont: "Interview Programme" },
    { Image: pic10561 , alt: "A RAGHUL", name: "A RAGHUL", dept: "AIR 672", cont: "Prelims Cum Mains Batch - 2018 Batch Optional Test Series - 2018 Batch Mainstorming (GS + Optional) - 2019 Batch" },
    { Image: dummy ,   alt: "HATCHINGHOI HAOKIP", name: "HATCHINGHOI HAOKIP", dept: "AIR 673", cont: "Interview Programme" },
    { Image: pic10562 , alt: "D KUDIARASU", name: "D KUDIARASU", dept: "AIR 676", cont: "Interview Programme" },
    { Image: pic10563 , alt: "KRISHNA GOPAL MEENA", name: "KRISHNA GOPAL MEENA", dept: "AIR 677", cont: "Interview Programme" },
    { Image: dummy ,   alt: "STANZIN WANGYAL", name: "STANZIN WANGYAL", dept: "AIR 678", cont: "JAMIA" },
    { Image: pic10564 , alt: "POOLICHARLA RAMANAIAH", name: "POOLICHARLA RAMANAIAH", dept: "AIR 681", cont: "Interview Programme" },
    { Image: pic10565 , alt: "DONEPUDI VIJAY BABU", name: "DONEPUDI VIJAY BABU", dept: "AIR 682", cont: "Sociology Optional Test Series 202" },
    { Image: pic10566 , alt: "ANURAG MEENA", name: "ANURAG MEENA", dept: "AIR 684", cont: "Interview Programme" },
    { Image: dummy ,   alt: "GAUTAM RAI", name: "GAUTAM RAI", dept: "AIR 685", cont: "Interview Programme" },
    { Image: pic10567 , alt: "EADULA VEGINI", name: "EADULA VEGINI", dept: "AIR 686", cont: "Interview Programme" },
    { Image: pic10568 , alt: "SUMIT KUMAR", name: "SUMIT KUMAR", dept: "AIR 687", cont: "Interview Programme" },
    { Image: pic10569 , alt: "R PRABHU", name: "R PRABHU", dept: "AIR 689", cont: "Interview Programme" },
    { Image: pic10570 , alt: "RAVINDER KUMAR", name: "RAVINDER KUMAR", dept: "AIR 695", cont: "Interview Programme" },
    { Image: pic10571 , alt: "RAJKUMAR MEENA", name: "RAJKUMAR MEENA", dept: "AIR 696", cont: "Interview Programme" },
    { Image: pic10572 , alt: "SHLOK WAIKAR", name: "SHLOK WAIKAR", dept: "AIR 699", cont: "Interview Programme" },
    { Image: pic10573 , alt: "NELLI HARIKA", name: "NELLI HARIKA", dept: "AIR 700", cont: "Interview Programme" },
    { Image: pic10574 , alt: "ABISHEK B N", name: "ABISHEK B N", dept: "AIR 708", cont: "Interview Programme" },
    { Image: pic10575 , alt: "SWAPNIL PRABHAKAR NISARGAN", name: "SWAPNIL PRABHAKAR NISARGAN", dept: "AIR 714", cont: "Interview Programme" },
    { Image: pic10576 , alt: "HEMANT KUMAR", name: "HEMANT KUMAR", dept: "AIR 716", cont: "Interview Programme" },
    { Image: pic10577 , alt: "PANKAJ KUMAR MEENA", name: "PANKAJ KUMAR MEENA", dept: "AIR 719", cont: "Interview Programme" },
    { Image: pic10578 , alt: "VIKAS MEENA", name: "VIKAS MEENA", dept: "AIR 720", cont: "Interview Programme" },
    { Image: pic10579 , alt: "SOURABH K", name: "SOURABH K", dept: "AIR 722", cont: "Interview Programme" },
    { Image: pic10580 , alt: "DIVYANSHI SINGH", name: "DIVYANSHI SINGH", dept: "AIR 726", cont: "Interview Programme" },
    { Image: pic10581 , alt: "VINOD C", name: "VINOD C", dept: "AIR 731", cont: "Optional Test Series" },
    { Image: pic10582 , alt: "GAJENDRA KUMAR MEENA", name: "GAJENDRA KUMAR MEENA", dept: "AIR 733", cont: "Interview Programme" },
    { Image: pic10583 , alt: "AMANDEEP KAUR", name: "AMANDEEP KAUR", dept: "AIR 734", cont: "Interview Programme" },
    { Image: pic10584 , alt: "MAJID IQBAL KHAN", name: "MAJID IQBAL KHAN", dept: "AIR 738", cont: "Interview Programme" },
    { Image: pic10585 , alt: "UTKARSH NARAYAN", name: "UTKARSH NARAYAN", dept: "AIR 740", cont: "Interview Programme" },
    { Image: pic10586 , alt: "PRIYANSHU KHATI", name: "PRIYANSHU KHATI", dept: "AIR 745", cont: "Interview Programme" },
    { Image: dummy ,   alt: "KUMAR SAUMYA", name: "KUMAR SAUMYA", dept: "AIR 746", cont: "Interview Programme" },
    { Image: pic10587 , alt: "RANJITH D", name: "RANJITH D", dept: "AIR 750", cont: "Prelims Cum Mains Batch + Mains Test Series (Mainstorming)- Trust student" },
    { Image: pic10588 , alt: "SANTHOSHA H", name: "SANTHOSHA H", dept: "AIR 751", cont: "Interview Programme" },
    { Image: pic10589 , alt: "AMRUTH HV", name: "AMRUTH HV", dept: "AIR 752", cont: "Interview Programme" },
    { Image: pic10590 , alt: "ARADHANA GUPTA", name: "ARADHANA GUPTA", dept: "AIR 760", cont: "Interview Programme" }
]

const resultimages4 = [
    { Image: pic10591 , alt: "SOORAJ BEN K R", name: "SOORAJ BEN K R", dept: "AIR 1" },
    { Image: pic10592 , alt: "GOBBILLA VIDYADHARI", name: "GOBBILLA VIDYADHARI", dept: "AIR 2" },
    { Image: picu12 ,   alt: "K A V S PRASAD REDDY", name: "K A V S PRASAD REDDY", dept: "AIR 4" },
    { Image: pic10593 , alt: "JONG PAVANKUMAR APPASAHEB", name: "JONG PAVANKUMAR APPASAHEB", dept: "AIR 6" }, 
    { Image: pic10594 , alt: "GURHARSH SINGH", name: "GURHARSH SINGH", dept: "AIR 7" },
    { Image: pic10595 , alt: "GAURAV JAIN", name: "GAURAV JAIN", dept: "AIR 8" },
    { Image: pic10596 , alt: "SHREYAS SRIVASTAVA", name: "SHREYAS SRIVASTAVA", dept: "AIR 9" },
    { Image: pic10597 , alt: "DHIVYA N", name: "DHIVYA N", dept: "AIR 10" },
    { Image: pic10598 , alt: "CHAVAN SUHAS MADHUKAR", name: "CHAVAN SUHAS MADHUKAR", dept: "AIR 11" },
    { Image: pic10599 , alt: "RAMKRISHNA SARAN", name: "RAMKRISHNA SARAN", dept: "AIR 12" },
    { Image: pic10600 , alt: "VIKALPA N VISHWAKARMA", name: "VIKALPA N VISHWAKARMA", dept: "AIR 14" },
    { Image: pic10601 , alt: "MRIDULA SINGH", name: "MRIDULA SINGH", dept: "AIR 15" },
    { Image: pic10602 , alt: "R VIDYADHAR", name: "R VIDYADHAR", dept: "AIR 16" },
    { Image: pic10603 , alt: "DILIP K KAINIKKARA", name: "DILIP K KAINIKKARA", dept: "AIR 18" },
    { Image: picu35 ,   alt: "TAPAS MIHIR", name: "TAPAS MIHIR", dept: "AIR 19" },
    { Image: pic10604 , alt: "AKSHAT JAIN", name: "AKSHAT JAIN", dept: "AIR 20" },
    { Image: pic10605 , alt: "MOHAMMED FATAHUN AZEEZ KHAN", name: "MOHAMMED FATAHUN AZEEZ KHAN", dept: "AIR 24" },
    { Image: pic10606 , alt: "ABHISHEK V", name: "ABHISHEK V", dept: "AIR 27" },
    { Image: pic10607 , alt: "VANDNA", name: "VANDNA", dept: "AIR 28" },
    { Image: pic10608 , alt: "RAHUL KUMAR AGARWAL", name: "RAHUL KUMAR AGARWAL", dept: "AIR 30" },
    { Image: pic10609 , alt: "KUMAR SUBHAM", name: "KUMAR SUBHAM", dept: "AIR 31" },
    { Image: pic10610 , alt: "GAURAV GARG", name: "GAURAV GARG", dept: "AIR 34" },
    { Image: pic10611 , alt: "BALASUBRAMANI N", name: "BALASUBRAMANI N", dept: "AIR 35" },
    { Image: pic10612 , alt: "NIKHIL AGRAWAL", name: "NIKHIL AGRAWAL", dept: "AIR 37" },
    { Image: pic10613 , alt: "ALEKH SAXENA", name: "ALEKH SAXENA", dept: "AIR 38" },
    { Image: picu29 ,   alt: "RAVINDRA KUMAR GUPTA", name: "RAVINDRA KUMAR GUPTA", dept: "AIR 39" },
    { Image: pic10614 , alt: "DHEERAJ YADAV", name: "DHEERAJ YADAV", dept: "AIR 42" },
    { Image: pic10615 , alt: "BEERENDRA KUMAR PATEL", name: "BEERENDRA KUMAR PATEL", dept: "AIR 44" },
    { Image: pic10616 , alt: "NITISH KUMAR", name: "NITISH KUMAR", dept: "AIR 46" },
    { Image: pic10617 , alt: "PAKHALE PRITESH MANOHARRAO", name: "PAKHALE PRITESH MANOHARRAO", dept: "AIR 49" },
    { Image: pic10618 , alt: "INDRA BHUSHAN", name: "INDRA BHUSHAN", dept: "AIR 50" },
    { Image: pic10619 , alt: "SANTHOSH KUMAR R", name: "SANTHOSH KUMAR R", dept: "AIR 51" },
    { Image: pic10620 , alt: "RISHABH JAIN", name: "RISHABH JAIN", dept: "AIR 59" },
    { Image: pic10621 , alt: "SWATI", name: "SWATI", dept: "AIR 60" },
    { Image: pic10622 , alt: "DHOTRE SUMITKUMAR DATTAHARI", name: "DHOTRE SUMITKUMAR DATTAHARI", dept: "AIR 62" },
    { Image: pic10623 , alt: "BHAISARE SHUBHAM ASHOK", name: "BHAISARE SHUBHAM ASHOK", dept: "AIR 63" },
    { Image: pic10624 , alt: "MADHAVI YADAV", name: "MADHAVI YADAV", dept: "AIR 64" },
    { Image: pic10625 , alt: "HIMANSHU DONGRE", name: "HIMANSHU DONGRE", dept: "AIR 65" },
    { Image: picu39 ,   alt: "YADAV SURYABHAN ACHCHHELAL", name: "YADAV SURYABHAN ACHCHHELAL", dept: "AIR 67" },
    { Image: pic10626 , alt: "DHEERAJ KUMAR", name: "DHEERAJ KUMAR", dept: "AIR 68" },
    { Image: pic10627 , alt: "GANESAN C", name: "GANESAN C", dept: "AIR 69" },
    { Image: pic10628 , alt: "RAHUL KUMAR", name: "RAHUL KUMAR", dept: "AIR 70" },
    { Image: pic10629 , alt: "ABHINAV KUMAR", name: "ABHINAV KUMAR", dept: "AIR 71" },
    { Image: pic10630 , alt: "SANGITA ABA KHATAL", name: "SANGITA ABA KHATAL", dept: "AIR 73" },
    { Image: pic10631 , alt: "NAMRATA BIJORIA", name: "NAMRATA BIJORIA", dept: "AIR 76" },
    { Image: pic10632 , alt: "AMOL RAOSAHEB BORHADE", name: "AMOL RAOSAHEB BORHADE", dept: "AIR 78" },
    { Image: picu41 , alt: "YASHWANT MEENA", name: "YASHWANT MEENA", dept: "AIR 81" },
    { Image: pic10634 , alt: "CHANAP DEVID VYANKATRAO", name: "CHANAP DEVID VYANKATRAO", dept: "AIR 83" },
    { Image: pic10635 , alt: "PARIDHI VARMA", name: "PARIDHI VARMA", dept: "AIR 84" },
    { Image: pic10636 , alt: "JHALKAR UYAKE", name: "JHALKAR UYAKE", dept: "AIR 85" }
]

const resultimages5 = [
    { Image: pic10637 , alt: "GANESH KUMAR BASKAR", name: "GANESH KUMAR BASKAR", dept: "AIR 7", cont: "Prelims Test Series Interview Programme" },
    { Image: pic10638 , alt: "BHOSLE NEHA PRAKASH", name: "BHOSLE NEHA PRAKASH", dept: "AIR 15", cont: "Classroom Programme" },
    { Image: pic10639 , alt: "LAVISH ORDIA", name: "LAVISH ORDIA", dept: "AIR 18", cont: "Interview Programme" },
    { Image: pic10640 , alt: "PATKI MANDAR JAYANTRAOAIR 22", name: "PATKI MANDAR JAYANTRAOAIR", dept: "AIR 22", cont: "Interview Programme" },
    { Image: pic10641 , alt: "SARANYA R", name: "SARANYA R", dept: "AIR 36", cont: "Classroom Programme" },
    { Image: pic10642 , alt: "ASWATHY SRINIVAS", name: "ASWATHY SRINIVAS", dept: "AIR 40", cont: "Interview Programme" },
    { Image: picu30 ,   alt: "SAFNA NAZARUDEEN", name: "SAFNA NAZARUDEEN", dept: "AIR 45", cont: "Classroom Programme" },
    { Image: pic10644 , alt: "ISHWARYA R", name: "ISHWARYA R", dept: "AIR 47", cont: "Classroom Programme" },
    { Image: pic10645 , alt: "SHISHIR GUPTA", name: "SHISHIR GUPTA", dept: "AIR 50", cont: "Interview Programme" },
    { Image: pic10646 , alt: "ARUN S NAIR", name: "ARUN S NAIR", dept: "AIR 55", cont: "Classroom Programme" },
    { Image: picu40 ,   alt: "YASHNI NAGARAJAN", name: "YASHNI NAGARAJAN", dept: "AIR 57", cont: "Classroom Programme" },
    { Image: pic10647 , alt: "PRIYANKA S", name: "PRIYANKA S", dept: "AIR 68", cont: "Classroom Programme" },
    { Image: pic10648 , alt: "YASHASWINI B", name: "YASHASWINI B", dept: "AIR 71", cont: "Classroom Programme" },
    { Image: pic10649 , alt: "SRUTANJAY NARAYANAN", name: "SRUTANJAY NARAYANAN", dept: "AIR 75", cont: "Classroom Programme" },
    { Image: pic10650 , alt: "MALLAVARAPU SURYATEJA", name: "MALLAVARAPU SURYATEJA", dept: "AIR 76", cont: "Classroom Programme" },
    { Image: picu10 ,   alt: "JIVANI KARTHIK NAGJIBHAI", name: "JIVANI KARTHIK NAGJIBHAI", dept: "AIR 84", cont: "Classroom Programme" },
    { Image: pic10651 , alt: "MUSKAN JINDAL", name: "MUSKAN JINDAL", dept: "AIR 87", cont: "Classroom Programme" },
    { Image: pic10652 , alt: "NIDHIN K BIJU", name: "NIDHIN K BIJU", dept: "AIR 89", cont: "Classroom Programme" },
    { Image: pic10653 , alt: "SHIKHAR CHOUDHARY", name: "SHIKHAR CHOUDHARY", dept: "AIR 97", cont: "Classroom Programme" },
    { Image: pic10654 , alt: "M V SATYA SAI KARTHIK", name: "M V SATYA SAI KARTHIK", dept: "AIR 103", cont: "Classroom Programme" },
    { Image: pic10655 , alt: "MANOJ MADHAV S", name: "MANOJ MADHAV S", dept: "AIR 105", cont: "Interview Programme" },
    { Image: pic10656 , alt: "KUMAR SHIVASHISH", name: "KUMAR SHIVASHISH", dept: "AIR 108", cont: "Classroom Programme" },
    { Image: pic10657 , alt: "SARATH SANKAR", name: "SARATH SANKAR", dept: "AIR 113", cont: "Classroom Programme" },
    { Image: dummy ,   alt: "R ANAMIKA", name: "R ANAMIKA", dept: "AIR 116", cont: "Classroom Programme" },
    { Image: pic10658 , alt: "MALAVIKA G NAIR", name: "MALAVIKA G NAIR", dept: "AIR 118", cont: "Classroom Programme" },
    { Image: pic10659 , alt: "MURUGANANTHAM M", name: "MURUGANANTHAM M", dept: "AIR 119", cont: "Classroom Programme" },
    { Image: picu37 ,   alt: "VEENA S SUTHAN", name: "VEENA S SUTHAN", dept: "AIR 124", cont: "Classroom Programme" },
    { Image: pic10660 , alt: "VIPUL KHANNA", name: "VIPUL KHANNA", dept: "AIR 129", cont: "Interview Programme" },
    { Image: pic10661 , alt: "VINODHPATIL H", name: "VINODHPATIL H", dept: "AIR 132", cont: "Classroom Programme" },
    { Image: picu11 ,   alt: "KARTHIKEYAN S", name: "KARTHIKEYAN S", dept: "AIR 136", cont: "Classroom Programme" },
    { Image: dummy ,   alt: "DESAI NEHA DIWAKAR", name: "DESAI NEHA DIWAKAR", dept: "AIR 137", cont: "Classroom Programme" },
    { Image: pic10662 , alt: "AMMU J", name: "AMMU J", dept: "AIR 141", cont: "Classroom Programme" },
    { Image: pic10663 , alt: "ABHISEK OSWAL", name: "ABHISEK OSWAL", dept: "AIR 154", cont: "Classroom Programme" },
    { Image: pic10664 , alt: "SIDDHARTH PALANICHAMY S", name: "SIDDHARTH PALANICHAMY S", dept: "AIR 155", cont: "Interview Programme" },
    { Image: picu23 ,   alt: "PRIYAMVAD", name: "PRIYAMVAD", dept: "AIR 157", cont: "Interview Programme" },
    { Image: pic10666 , alt: "CHIRAG JAIN", name: "CHIRAG JAIN", dept: "AIR 160", cont: "Classroom Programme" },
    { Image: picu5 ,   alt: "AHINSA JAIN", name: "AHINSA JAIN", dept: "AIR 164", cont: "Interview Programme" },
    {Image:  dummy,     alt: "KEERTHANA H ", name:"KEERTHANA H S",dept:"AIR 167", cont:"Classroom Programme"},
    { Image: pic10667 , alt: "RAHUL GOEL", name: "RAHUL GOEL", dept: "AIR 168", cont: "Interview Programme" },
    { Image: pic10668 , alt: "KESARAPU PREM SAGAR", name: "KESARAPU PREM SAGAR", dept: "AIR 170", cont: "Classroom Programme" },
    { Image: pic10669 , alt: "PRITHIKA RANI M", name: "PRITHIKA RANI M", dept: "AIR 171", cont: "Classroom Programme" },
    { Image: pic10670 , alt: "MOOMAL RAJPUROHIT", name: "MOOMAL RAJPUROHIT", dept: "AIR 173", cont: "Interview Programme" },
    { Image: pic10671 , alt: "NIKHIL AGARWAL", name: "NIKHIL AGARWAL", dept: "AIR 181", cont: "Interview Programme" },
    { Image: pic10672 , alt: "KUMAR BISWARANJAN", name: "KUMAR BISWARANJAN", dept: "AIR 182", cont: "Interview Programme" },
    { Image: pic10673 , alt: "RUMAIZA FATHIMA R V", name: "RUMAIZA FATHIMA R V", dept: "AIR 185", cont: "Interview Programme" },
    { Image: pic10674 , alt: "RAMYA R", name: "RAMYA R", dept: "AIR 186", cont: "Interview Programme" },
    { Image: pic10675 , alt: "VIDHU SHEKHAR", name: "VIDHU SHEKHAR", dept: "AIR 191", cont: "Classroom Programme" },
    { Image: pic10676 , alt: "K AMAN CHANDRAN", name: "K AMAN CHANDRAN", dept: "AIR 197", cont: "Classroom Programme" },
    { Image: pic10677 , alt: "SHASHANK SHEKHAR SINGH", name: "SHASHANK SHEKHAR SINGH", dept: "AIR 208", cont: "Classroom Programme" },
    { Image: pic10678 , alt: "SUTHAN ABDULLAH", name: "SUTHAN ABDULLAH", dept: "AIR 209", cont: "Interview Programme" },
    { Image: pic10679 , alt: "GAUTAM GOEL", name: "GAUTAM GOEL", dept: "AIR 212", cont: "Interview Programme" },
    { Image: pic10680 , alt: "SACHIN HIREMATH S", name: "SACHIN HIREMATH S", dept: "AIR 213", cont: "Classroom Programme" },
    { Image: pic10681 , alt: "CHIRAG JAIN", name: "CHIRAG JAIN", dept: "AIR 215", cont: "Interview Programme" },
    { Image: pic10682 , alt: "UTHARA MARY REJI", name: "UTHARA MARY REJI", dept: "AIR 217", cont: "Interview Programme" },
    { Image: pic10683 , alt: "HEMA NAYAK", name: "HEMA NAYAK", dept: "AIR 225", cont: "Classroom Programme" },
    { Image: pic10684 , alt: "EGNA CLEETUS", name: "EGNA CLEETUS", dept: "AIR 228", cont: "Classroom Programme" },
    { Image: picu9 ,   alt: "GIRI SANKAR R", name: "GIRI SANKAR R", dept: "AIR 230", cont: "Interview Programme" },
    { Image: pic10685 , alt: "MANJEET KUMAR YADAV", name: "MANJEET KUMAR YADAV", dept: "AIR 239", cont: "Classroom Programme" },
    { Image: pic10686 , alt: "PARTH GUPTA", name: "PARTH GUPTA", dept: "AIR 240", cont: "Classroom Programme" },
    { Image: pic10687 , alt: "PINNANI SANDEEP KUMAR", name: "PINNANI SANDEEP KUMAR", dept: "AIR 244", cont: "Interview Programme" },
    { Image: pic10688 , alt: "SWETHAA S", name: "SWETHAA S", dept: "AIR 251", cont: "Classroom Programme" },
    { Image: pic10689 , alt: "NOORUL QUAMER", name: "NOORUL QUAMER", dept: "AIR 252", cont: "Interview Programme" },
    { Image: picu13 ,   alt: "K M PRIYANKA", name: "K M PRIYANKA", dept: "AIR 257", cont: "Classroom Programme" },
    { Image: pic10690 , alt: "ANU JOSHY", name: "ANU JOSHY", dept: "AIR 264", cont: "Interview Programme" },
    { Image: pic10691 , alt: "N RAVISANKAR SARMA", name: "N RAVISANKAR SARMA", dept: "AIR 265", cont: "Classroom Programme" },
    { Image: pic10692 , alt: "ASHISH JOON", name: "ASHISH JOON", dept: "AIR 271", cont: "Interview Programme" },
    { Image: pic10693 , alt: "SHUBHAM BAJAJ", name: "SHUBHAM BAJAJ", dept: "AIR 280", cont: "Interview Programme" },
    { Image: pic10694 , alt: "GORIJALA MOHANA KRISHNA", name: "GORIJALA MOHANA KRISHNA", dept: "AIR 283", cont: "Classroom Programme" },
    { Image: pic10695 , alt: "PURANASUNTHARI M", name: "PURANASUNTHARI M", dept: "AIR 286", cont: "Classroom Programme" },
    { Image: pic10696 , alt: "SHINDE PRASAD SITARAM", name: "SHINDE PRASAD SITARAM", dept: "AIR 287", cont: "Classroom Programme" },
    { Image: pic10697 , alt: "B KRUTI", name: "B KRUTI", dept: "AIR 297", cont: "Interview Programme" },
    { Image: pic10698 , alt: "JAYANT NAHATA", name: "JAYANT NAHATA", dept: "AIR 298", cont: "Interview Programme" },
    { Image: pic10699 , alt: "ANOOP S", name: "ANOOP S", dept: "AIR 299", cont: "Interview Programme" },
    { Image: pic10700 , alt: "VIVEK KV", name: "VIVEK KV", dept: "AIR 301", cont: "Interview Programme" },
    { Image: picu38 ,   alt: "VISHNU DAS", name: "VISHNU DAS", dept: "AIR 304", cont: "Classroom Programme" },
    { Image: pic10701 , alt: "DIVYA MISHRA", name: "DIVYA MISHRA", dept: "AIR 312", cont: "Interview Programme" },
    { Image: pic10702 , alt: "NIDHINRAJ P", name: "NIDHINRAJ P", dept: "AIR 319", cont: "Classroom Programme" },
    { Image: pic10703 , alt: "ABISHEK S", name: "ABISHEK S", dept: "AIR 331", cont: "Classroom Programme" },
    { Image: pic10704 , alt: "VENKATAKRISHNA S", name: "VENKATAKRISHNA S", dept: "AIR 336", cont: "Interview Programme" },
    { Image: pic10705 , alt: "KRISHNA PRASAD R", name: "KRISHNA PRASAD R", dept: "AIR 337", cont: "Classroom Programme" },
    { Image: pic10706 , alt: "GOPU R UNNITHAN", name: "GOPU R UNNITHAN", dept: "AIR 346", cont: "Interview Programme" },
    { Image: pic10707 , alt: "ARJUN C", name: "ARJUN C", dept: "AIR 349", cont: "Classroom Programme" },
    { Image: pic10708 , alt: "SAHIL T GEORGE", name: "SAHIL T GEORGE", dept: "AIR 357", cont: "Classroom Programme" },
    { Image: pic10709 , alt: "MITHUN H N", name: "MITHUN H N", dept: "AIR 359", cont: "Interview Programme" },
    { Image: pic10710 , alt: "VENKATRAMAN KAVADIKERI", name: "VENKATRAMAN KAVADIKERI", dept: "AIR 363", cont: "Classroom Programme" },
    { Image: pic10711 , alt: "ASHIK ALI P I", name: "ASHIK ALI P I", dept: "AIR 367", cont: "Classroom Programme" },
    { Image: pic10712 , alt: "JUBIN MOHAPATRA", name: "JUBIN MOHAPATRA", dept: "AIR 379", cont: "Interview Programme" },
    { Image: pic10713 , alt: "KOUSHIK H R", name: "KOUSHIK H R", dept: "AIR 380", cont: "Classroom Programme" },
    { Image: pic10714 , alt: "KIRDAK NEHA LAXMAN", name: "KIRDAK NEHA LAXMAN", dept: "AIR 383", cont: "Interview Programme" },
    { Image: pic10715 , alt: "VISHNUSANKAR", name: "VISHNUSANKAR", dept: "AIR 384", cont: "Classroom Programme" },
    { Image: pic10716 , alt: "S MOHAMMED YAKUB", name: "S MOHAMMED YAKUB", dept: "AIR 385", cont: "Classroom Programme" },
    { Image: pic10717 , alt: "SHAHUL HAMEED A", name: "SHAHUL HAMEED A", dept: "AIR 388", cont: "Interview Programme" },
    { Image: pic10718 , alt: "RAGHUPATHI B", name: "RAGHUPATHI B", dept: "AIR 392", cont: "Classroom Programme" },
    { Image: pic10719 , alt: "NAVNEET SEHARA", name: "NAVNEET SEHARA", dept: "AIR 394", cont: "Interview Programme" },
    { Image: pic10720 , alt: "VARUN B R", name: "VARUN B R", dept: "AIR 395", cont: "Interview Programme" },
    { Image: pic10721 , alt: "SHAHEEN C", name: "SHAHEEN C", dept: "AIR 396", cont: "Interview Programme" },
    { Image: pic10722 , alt: "GITE MAHESH BABASAHEB", name: "GITE MAHESH BABASAHEB", dept: "AIR 399", cont: "Interview Programme" },
    { Image: pic10723 , alt: "GOKUL RAJ G", name: "GOKUL RAJ G", dept: "AIR 402", cont: "Interview Programme" },
    { Image: pic10724 , alt: "ADHARSH RAJEENDRAN", name: "ADHARSH RAJEENDRAN", dept: "AIR 405", cont: "Interview Programme" },
    { Image: pic10725 , alt: "MANJUNATH R", name: "MANJUNATH R", dept: "AIR 406", cont: "Classroom Programme" },
    {Image: dummy ,    alt: "PATIL KANTILAL SUBHAS", name:"PATIL KANTILAL SUBHASH",dept:"AIR 418",cont:"Classroom Programme"},
    { Image: pic10726 , alt: "YATISH R", name: "YATISH R", dept: "AIR 419", cont: "Classroom Programme" },
    { Image: pic10727 , alt: "SHIYAZ K M", name: "SHIYAZ K M", dept: "AIR 422", cont: "Interview Programme" },
    { Image: pic10728 , alt: "VIVEK CHANDRA YADAV", name: "VIVEK CHANDRA YADAV", dept: "AIR 425", cont: "Classroom Programme" },
    { Image: pic10729 , alt: "SEDHU MADHAVAN S", name: "SEDHU MADHAVAN S", dept: "AIR 426", cont: "Classroom Programme" },
    { Image: pic10730 , alt: "ANKUSH KOTHARI", name: "ANKUSH KOTHARI", dept: "AIR 429", cont: "Interview Programme" },
    { Image: pic10731 , alt: "LOGESH KUMAR P", name: "LOGESH KUMAR P", dept: "AIR 431", cont: "Classroom Programme" },
    { Image: pic10732 , alt: "SANDIP KUMAR", name: "SANDIP KUMAR", dept: "AIR 435", cont: "Interview Programme" },
    { Image: pic10733 , alt: "GOWRISANKAR D", name: "GOWRISANKAR D", dept: "AIR 436", cont: "Classroom Programme" },
    { Image: pic10734 , alt: "B SARAVANAN", name: "B SARAVANAN", dept: "AIR 438", cont: "Interview Programme" },
    { Image: pic10735 , alt: "JAGADEESH ADAHALLI", name: "JAGADEESH ADAHALLI", dept: "AIR 440", cont: "Classroom Programme" },
    { Image: pic10736 , alt: "VIVEK H B", name: "VIVEK H B", dept: "AIR 444", cont: "Classroom Programme" },
    { Image: pic10737 , alt: "PRABINA P", name: "PRABINA P", dept: "AIR 445", cont: "Classroom Programme" },
    { Image: pic10738 , alt: "ANAND KALADAGI", name: "ANAND KALADAGI", dept: "AIR 446", cont: "Interview Programme" },
    { Image: pic10739 , alt: "SARATH R S", name: "SARATH R S", dept: "AIR 447", cont: "Classroom Programme" },
    { Image: pic10740 , alt: "JAYA CHITRA K", name: "JAYA CHITRA K", dept: "AIR 449", cont: "Interview Programme" },
    { Image: pic10741 , alt: "VIKRAM SIHAG", name: "VIKRAM SIHAG", dept: "AIR 450", cont: "Interview Programme" },
    { Image: pic10742 , alt: "GARIMA", name: "GARIMA", dept: "AIR 459", cont: "Interview Programme" },
    { Image: pic10743 , alt: "AHAMED ASHIK O S", name: "AHAMED ASHIK O S", dept: "AIR 460", cont: "Classroom Programme" },
    { Image: pic10744 , alt: "AMIT RANJAN", name: "AMIT RANJAN", dept: "AIR 462", cont: "Classroom Programme" },
    { Image: pic10745 , alt: "MEGHANA K T", name: "MEGHANA K T", dept: "AIR 465", cont: "Classroom Programme" },
    { Image: pic10746 , alt: "SUDARSHAN G", name: "SUDARSHAN G", dept: "AIR 469", cont: "Classroom Programme" },
    { Image: pic10747 , alt: "MOURYAKRISHNA CHANDRASEKAR", name: "MOURYAKRISHNA CHANDRASEKAR", dept: "AIR 470", cont: "Interview Programme" },
    { Image: pic10748 , alt: "SAKTHIVEL T", name: "SAKTHIVEL T", dept: "AIR 471", cont: "Classroom Programme" },
    { Image: pic10749 , alt: "U VIBUKRISHNAA", name: "U VIBUKRISHNAA", dept: "AIR 473", cont: "Classroom Programme" },
    { Image: pic10750 , alt: "SHUBHAM JAISWAL", name: "SHUBHAM JAISWAL", dept: "AIR 482", cont: "Interview Programme" },
    { Image: pic10751 , alt: "VIVEK REDDY N", name: "VIVEK REDDY N", dept: "AIR 485", cont: "Classroom Programme" },
    { Image: pic10752 , alt: "NAKUL RAJENDRA DESHMUKH", name: "NAKUL RAJENDRA DESHMUKH", dept: "AIR 489", cont: "Interview Programme" },
    { Image: pic10753 , alt: "T M YAMINI", name: "T M YAMINI", dept: "AIR 491", cont: "Classroom Programme" },
    { Image: pic10754 , alt: "R ANJALI", name: "R ANJALI", dept: "AIR 494", cont: "Classroom Programme" },
    { Image: pic10755 , alt: "T BHUVANESH RAM", name: "T BHUVANESH RAM", dept: "AIR 496", cont: "Classroom Programme" },
    { Image: pic10756 , alt: "KELKAR SUBHRAMANYA BHALCHANDRA", name: "KELKAR SUBHRAMANYA BHALCHANDRA", dept: "AIR 497", cont: "Classroom Programme" },
    { Image: pic10757 , alt: "HEMANTH N", name: "HEMANTH N", dept: "AIR 498", cont: "Classroom Programme" },
    { Image: picu31 ,   alt: "SANGEETHA S", name: "SANGEETHA S", dept: "AIR 499", cont: "Classroom Programme" },
    { Image: pic10758 , alt: "SHOBIKA S S", name: "SHOBIKA S S", dept: "AIR 504", cont: "Classroom Programme" },
    { Image: pic10759 , alt: "KORUPOLU SATYA DHARMA PRATAP", name: "KORUPOLU SATYA DHARMA PRATAP", dept: "AIR 510", cont: "Interview Programme" },
    { Image: pic10760 , alt: "KRISHNA PRIYA S", name: "KRISHNA PRIYA S", dept: "AIR 514", cont: "Classroom Programme" },
    { Image: picu4 ,   alt: "ADITYA S WARRIER", name: "ADITYA S WARRIER", dept: "AIR 522", cont: "Interview Programme" },
    { Image: pic10762 , alt: "MANE NAVANATH SHIVAJI", name: "MANE NAVANATH SHIVAJI", dept: "AIR 527", cont: "Interview Programme" },
    { Image: pic10763 , alt: "VARUN K GOWDA", name: "VARUN K GOWDA", dept: "AIR 528", cont: "Interview Programme" },
    { Image: pic10764 , alt: "PRAFUL DESAI", name: "PRAFUL DESAI", dept: "AIR 532", cont: "Classroom Programme" },
    { Image: pic10521 , alt: "RAGHAVENDRA N", name: "RAGHAVENDRA N", dept: "AIR 536", cont: "Classroom Programme" },
    { Image: pic10766 , alt: "VIVEKKANNAN L D", name: "VIVEKKANNAN L D", dept: "AIR 537", cont: "Classroom Programme" },
    { Image: pic10767 , alt: "BAROT HIREN JITENDRABHAI", name: "BAROT HIREN JITENDRABHAI", dept: "AIR 538", cont: "Classroom Programme" },
    { Image: pic10768 , alt: "Y V R SASHI SEKHAR", name: "Y V R SASHI SEKHAR", dept: "AIR 539", cont: "Interview Programme" },
    { Image: pic10769 , alt: "HASSAN USAID N A", name: "HASSAN USAID N A", dept: "AIR 542", cont: "Interview Programme" },
    { Image: pic10770 , alt: "BHARATH K R", name: "BHARATH K R", dept: "AIR 545", cont: "Classroom Programme" },
    { Image: pic10771 , alt: "HARSHIL R MEENA", name: "HARSHIL R MEENA", dept: "AIR 548", cont: "Interview Programme" },
    { Image: pic10772 , alt: "KHODE SAMEER PRAKASH", name: "KHODE SAMEER PRAKASH", dept: "AIR 551", cont: "Interview Programme" },
    { Image: pic10773 , alt: "MANJU CHANDRAN A R", name: "MANJU CHANDRAN A R", dept: "AIR 553", cont: "Interview Programme" },
    { Image: pic10774 , alt: "RAJENDRA CHAUDHARY", name: "RAJENDRA CHAUDHARY", dept: "AIR 554", cont: "Classroom Programme" },
    { Image: pic10775 , alt: "ABINAYA S", name: "ABINAYA S", dept: "AIR 559", cont: "Classroom Programme" },
    { Image: pic10776 , alt: "KAVITHA M", name: "KAVITHA M", dept: "AIR 571", cont: "Classroom Programme" },
    {Image: dummy ,    alt: "ANUGRAHA V", name:"ANUGRAHA V", dept:"AIR 580", cont: "Classroom Programme"},
    { Image: pic10777 , alt: "PRUTHVI S HULLATTI", name: "PRUTHVI S HULLATTI", dept: "AIR 582", cont: "Classroom Programme" },
    { Image: pic10778 , alt: "SUHAS R", name: "SUHAS R", dept: "AIR 583", cont: "Interview Programme" },
    { Image: pic10779 , alt: "KAMBHAM SAMUEL PRAVEEN GOWTHAM", name: "KAMBHAM SAMUEL PRAVEEN GOWTHAM", dept: "AIR 584", cont: "Interview Programme" },
    { Image: pic10780 , alt: "DARSHANA KUMAR H G", name: "DARSHANA KUMAR H G", dept: "AIR 594", cont: "Classroom Programme" },
    { Image: pic10781 , alt: "DEEPU SUDHEER", name: "DEEPU SUDHEER", dept: "AIR 599", cont: "Classroom Programme" },
    { Image: pic10782 , alt: "PARICHAY KUMAR", name: "PARICHAY KUMAR", dept: "AIR 600", cont: "Interview Programme" },
    { Image: pic10783 , alt: "DHIYA R", name: "DHIYA R", dept: "AIR 601", cont: "Classroom Programme" },
    { Image: pic10784 , alt: "C SAMEER RAJA", name: "C SAMEER RAJA", dept: "AIR 603", cont: "Classroom Programme" },
    { Image: pic10785 , alt: "RAM CHANDRA JAKHAR", name: "RAM CHANDRA JAKHAR", dept: "AIR 605", cont: "Classroom Programme" },
    { Image: pic10786 , alt: "PRAPANJ R", name: "PRAPANJ R", dept: "AIR 606", cont: "Interview Programme" },
    { Image: pic10787 , alt: "R AISHWARYA", name: "R AISHWARYA", dept: "AIR 608", cont: "Classroom Programme" },
    { Image: pic10788 , alt: "SONIKA KUMARI", name: "SONIKA KUMARI", dept: "AIR 610", cont: "Interview Programme" },
    { Image: pic10789 , alt: "JUVVANAPUDI MAHESH", name: "JUVVANAPUDI MAHESH", dept: "AIR 612", cont: "Interview Programme" },
    { Image: pic10790 , alt: "JOHN GEORGE DCOUTHO", name: "JOHN GEORGE DCOUTHO", dept: "AIR 614", cont: "Interview Programme" },
    { Image: pic10791 , alt: "KUMARI MANISHA", name: "KUMARI MANISHA", dept: "AIR 617", cont: "Classroom Programme" },
    { Image: pic10792 , alt: "MALLIGA S", name: "MALLIGA S", dept: "AIR 621", cont: "Classroom Programme" },
    { Image: pic10793 , alt: "MRIDUL DARSAN", name: "MRIDUL DARSAN", dept: "AIR 622", cont: "Interview Programme" },
    { Image: pic10794 , alt: "SAVITA GOTYAL", name: "SAVITA GOTYAL", dept: "AIR 626", cont: "Classroom Programme" },
    { Image: picu3 ,   alt: "ABHISHEK SAINI", name: "ABHISHEK SAINI", dept: "AIR 627", cont: "Interview Programme" },
    { Image: pic10795 , alt: "VIDYASAGAR", name: "VIDYASAGAR", dept: "AIR 634", cont: "Classroom Programme" },
    { Image: picu19 ,   alt: "PRAJWAL", name: "PRAJWAL", dept: "AIR 636", cont: "Interview Programme" },
    { Image: pic10796 , alt: "DUDHAL ABHISHEK DILIP", name: "DUDHAL ABHISHEK DILIP", dept: "AIR 637", cont: "Interview Programme" },
    {Image: dummy ,    alt: "STALIN R", name:"STALIN R", dept:"AIR 639", cont:"Classroom Programme"},
    { Image: pic10797 , alt: "MALKARAJ P", name: "MALKARAJ P", dept: "AIR 640", cont: "Classroom Programme" },
    { Image: pic10798 , alt: "SWATI SINGH", name: "SWATI SINGH", dept: "AIR 644", cont: "Classroom Programme" },
    {Image: dummy ,    alt: "ANKIT MISHRA", name:"ANKIT MISHRA", dept:"AIR 650", cont:"Classroom Programme"},
    { Image: pic10799 , alt: "BALANAGENDRAN D", name: "BALANAGENDRAN D", dept: "AIR 659", cont: "Interview Programme" },
    {Image: dummy ,    alt: "GAJANAN BAL", name: "GAJANAN BALE",dept:"AIR 663",cont:"Classroom Programme"},
    {Image: dummy ,    alt: "JAGHADEESHWARAN ", name: "JAGHADEESHWARAN R",dept:"AIR 673",cont:"Classroom Programme"},
    { Image: pic10800 , alt: "ARVIND MEENA", name: "ARVIND MEENA", dept: "AIR 676", cont: "Classroom Programme" },
    { Image: pic10801 , alt: "DEEPAK KUMAR", name: "DEEPAK KUMAR", dept: "AIR 684", cont: "Interview Programme" },
    { Image: pic10802 , alt: "DARIPELLI RAMESH", name: "DARIPELLI RAMESH", dept: "AIR 690", cont: "Interview Programme" },
    { Image: pic10803 , alt: "PRAKHAR JAIN", name: "PRAKHAR JAIN", dept: "AIR 693", cont: "Classroom Programme" },
    { Image: pic10804 , alt: "PRABAL GARG", name: "PRABAL GARG", dept: "AIR 703", cont: "Interview Programme" },
    { Image: pic10805 , alt: "BHOSALE AKSHAY DINKAR", name: "BHOSALE AKSHAY DINKAR", dept: "AIR 704", cont: "Classroom Programme" },
    {Image: dummy ,    alt: "HAVANE SANKET GOKU", name:"DHAVANE SANKET GOKUL",dept:"AIR 727",cont:"Classroom Programme"},
    { Image: pic10806 , alt: "J PRANAV", name: "J PRANAV", dept: "AIR 730", cont: "Interview Programme" },
    { Image: pic10807 , alt: "NIKHIL DUBEY", name: "NIKHIL DUBEY", dept: "AIR 733", cont: "Classroom Programme" },
    { Image: pic10808 , alt: "BHOOR SINGH MEENA", name: "BHOOR SINGH MEENA", dept: "AIR 737", cont: "Interview Programme" },
    { Image: pic10809 , alt: "VENGATESH PRABHU N", name: "VENGATESH PRABHU N", dept: "AIR 751", cont: "Classroom Programme" },
    { Image: pic10810 , alt: "K SHASHIKANTH", name: "K SHASHIKANTH", dept: "AIR 764", cont: "Classroom Programme" },
    { Image: pic10811 , alt: "KUNAL UTTAM SHROTE", name: "KUNAL UTTAM SHROTE", dept: "AIR 765", cont: "Interview Programme" },
    {Image: dummy ,    alt: "ADITHYA SHASIKANTH NAI", name:"VADITHYA SHASIKANTH NAIK",dept:"AIR 780",cont:"Classroom Programme"},
    { Image: pic10812 , alt: "AKUNURI NARESH", name: "AKUNURI NARESH", dept: "AIR 782", cont: "Classroom Programme" },
    { Image: pic10813 , alt: "KISHORE SUTRADHAR", name: "KISHORE SUTRADHAR", dept: "AIR 784", cont: "Interview Programme" },
    { Image: pic10814 , alt: "RAHUL R", name: "RAHUL R", dept: "AIR 803", cont: "Classroom Programme" },
    { Image: pic10815 , alt: "KARANBIR SINGH CHOHAN", name: "KARANBIR SINGH CHOHAN", dept: "AIR 807", cont: "Interview Programme" },
    { Image: pic10816 , alt: "BHARATH KUMAR V", name: "BHARATH KUMAR V", dept: "AIR 811", cont: "Classroom Programme" },
    { Image:  picz3 ,   alt: "SUSHANT PADHA", name: "SUSHANT PADHA", dept: "AIR 814", cont: "Interview Programme" },
    { Image: pic10817 , alt: "DIXIT SWAROOP RAVINDRA", name: "DIXIT SWAROOP RAVINDRA", dept: "AIR 827", cont: "Classroom Programme" }
]

const resultimages6 = [
    { Image: pic10818 , alt: "RISHI KUMAR", name: "RISHI KUMAR", dept: "AIR 1" },
    { Image: pic10819 , alt: "LAVISH ORDIA", name: "LAVISH ORDIA", dept: "AIR 2" },
    { Image: pic10820 , alt: "KHATRI VISHAL DINANATH", name: "KHATRI VISHAL DINANATH", dept: "AIR 5" },
    { Image: pic10821 , alt: "VARUN B R", name: "VARUN B R", dept: "AIR 7" },
    { Image: pic10822 , alt: "KANKANALA ANIL KUMAR", name: "KANKANALA ANIL KUMAR", dept: "AIR 8" },
    { Image: pic10823 , alt: "SHIKHAR CHOUDHARY", name: "SHIKHAR CHOUDHARY", dept: "AIR 9" },
    { Image: pic10824 , alt: "SHINDE PRASAD SITARAM", name: "SHINDE PRASAD SITARAM", dept: "AIR 10" },
    { Image: pic10825 , alt: "PRANAV JAIN", name: "PRANAV JAIN", dept: "AIR 12" },
    { Image: pic10826 , alt: "YOGEESHA C K", name: "YOGEESHA C K", dept: "AIR 14" },
    { Image: pic10827 , alt: "RAMYA R", name: "RAMYA R", dept: "AIR 15" },
    { Image: pic10828 , alt: "VISHNU DAS", name: "VISHNU DAS", dept: "AIR 16" },
    { Image: pic10829 , alt: "SACHIN HANAMAPPA NADAGADDI", name: "SACHIN HANAMAPPA NADAGADDI", dept: "AIR 17" },
    { Image: pic10830 , alt: "S KRITHIGA", name: "S KRITHIGA", dept: "AIR 18" },
    { Image: pic10831 , alt: "MANDAR UMESH JEWARE", name: "MANDAR UMESH JEWARE", dept: "AIR 19" },
    { Image: pic10832 , alt: "DEVARAJ P", name: "DEVARAJ P", dept: "AIR 21" },
    { Image: pic10833 , alt: "MUTHU S", name: "MUTHU S", dept: "AIR 23" },
    { Image: pic10834 , alt: "ABHISHEK AGRAWAL", name: "ABHISHEK AGRAWAL", dept: "AIR 27" },
    { Image: pic10835 , alt: "EBIN BENNY ABRAHAM", name: "EBIN BENNY ABRAHAM", dept: "AIR 29" },
    { Image: pic10836 , alt: "T SHESHIDHAR REDDY", name: "T SHESHIDHAR REDDY", dept: "AIR 31" },
    { Image: pic10837 , alt: "MUKUL JAIN", name: "MUKUL JAIN", dept: "AIR 33" },
    { Image: pic10838 , alt: "KRISHNA KUMAR S", name: "KRISHNA KUMAR S", dept: "AIR 37" },
    { Image: dummy ,   alt: "SHIKHAR PRADHAN", name: "SHIKHAR PRADHAN", dept: "AIR 38" },
    { Image: dummy ,   alt: "BHOSALE AKSHAY DINKAR", name: "BHOSALE AKSHAY DINKAR", dept: "AIR 39" },
    { Image: pic10839 , alt: "KALAIVANAN R", name: "KALAIVANAN R", dept: "AIR 41" },
    { Image: pic10840 , alt: "AMITHA K B", name: "AMITHA K B", dept: "AIR 43" },
    { Image: pic10841 , alt: "SHUBHAM SINGH", name: "SHUBHAM SINGH", dept: "AIR 44" },
    { Image: pic10842 , alt: "MEENA AVDHESHKUMAR SHIVKUMAR", name: "MEENA AVDHESHKUMAR SHIVKUMAR", dept: "AIR 45" },
    { Image: pic10843 , alt: "KARMVEER KESHAV", name: "KARMVEER KESHAV", dept: "AIR 48" },
    { Image: pic10844 , alt: "GITANJALI J", name: "GITANJALI J", dept: "AIR 49" },
    { Image: pic10845 , alt: "DIGANTH NAYAK", name: "DIGANTH NAYAK", dept: "AIR 55" },
    { Image: pic10846 , alt: "RAJESH KANNA T", name: "RAJESH KANNA T", dept: "AIR 56" },
    { Image: pic10847 , alt: "ARYA V S", name: "ARYA V S", dept: "AIR 57" },
    { Image: pic10848 , alt: "S BHARANI", name: "S BHARANI", dept: "AIR 58" },
    { Image: pic10849 , alt: "SIVA SHAKTHI B", name: "SIVA SHAKTHI B", dept: "AIR 59" },
    { Image: dummy ,   alt: "ABHIJITH K V", name: "ABHIJITH K V", dept: "AIR 60" },
    { Image: pic10850 , alt: "AMIT KALER", name: "AMIT KALER", dept: "AIR 62" },
    { Image: pic10851 , alt: "SATYENDRA MAURYA", name: "SATYENDRA MAURYA", dept: "AIR 64" },
    { Image: pic10852 , alt: "PRAKHAR JAIN", name: "PRAKHAR JAIN", dept: "AIR 65" },
    { Image: dummy ,   alt: "ARVIND MEENA", name: "ARVIND MEENA", dept: "AIR 68" },
    { Image: dummy ,   alt: "SULEKHA JAGARWAR", name: "SULEKHA JAGARWAR", dept: "AIR 77" },
    { Image: pic10853 , alt: "ANURAG MEENA", name: "ANURAG MEENA", dept: "AIR 80" },
    { Image: pic10854 , alt: "THERATIPALLY THARUN KUMAR", name: "THERATIPALLY THARUN KUMAR", dept: "AIR 83" },
    { Image: pic10855 , alt: "YOGESH KUMAR GARG", name: "YOGESH KUMAR GARG", dept: "AIR 84" },
    { Image: pic10856 , alt: "RAJA M", name: "RAJA M", dept: "AIR 86" },
    { Image: pic10857 , alt: "VIVEK SINGH", name: "VIVEK SINGH", dept: "AIR 88" }
]

const resultimages7 = [
    { Image: pic10858 , alt: "SRUSHTI JAYANT DESHMUKH", name: "SRUSHTI JAYANT DESHMUKH", dept: "AIR 5" },
    { Image: pic10859 , alt: "RAHUL SHARANAPPA SANKANUR", name: "RAHUL SHARANAPPA SANKANUR", dept: "AIR 17" },
    { Image: pic10860 , alt: "RISHAB C A", name: "RISHAB C A", dept: "AIR 23" },
    { Image: pic10861 , alt: "SREELAKSHMI R", name: "SREELAKSHMI R", dept: "AIR 29" },
    { Image: pic10862 , alt: "LAKSHMI N", name: "LAKSHMI N", dept: "AIR 45" },
    { Image: pic10863 , alt: "RENJINA MARY VARGHESE", name: "RENJINA MARY VARGHESE", dept: "AIR 49" },
    { Image: pic10864 , alt: "RANGASHREE T K", name: "RANGASHREE T K", dept: "AIR 50" },
    { Image: pic10865 , alt: "MOHD ABDUL SHAHID", name: "MOHD ABDUL SHAHID", dept: "AIR 57" },
    { Image: pic10866 , alt: "AKASH S", name: "AKASH S", dept: "AIR 78" },
    { Image: pic10867 , alt: "ABISHEK V", name: "ABISHEK V", dept: "AIR 79" },
    { Image: pic10868 , alt: "JIVANI KARTIK NAGJIBHAI", name: "JIVANI KARTIK NAGJIBHAI", dept: "AIR 94" },
    { Image: pic10869 , alt: "KRUTHIKA", name: "KRUTHIKA", dept: "AIR 100" },
    { Image: pic10870 , alt: "AANCHAL SRIVATSAVA", name: "AANCHAL SRIVATSAVA", dept: "AIR 110" },
    { Image: pic10871 , alt: "ABHISHEK JAIN", name: "ABHISHEK JAIN", dept: "AIR 111" },
    { Image: pic10872 , alt: "DEEPANAVISVESWARI V", name: "DEEPANAVISVESWARI V", dept: "AIR 117" },
    { Image: pic10873 , alt: "ANANDU SURESH GOVIND", name: "ANANDU SURESH GOVIND", dept: "AIR 127" },
    { Image: pic10874 , alt: "JISHNU J RAJU", name: "JISHNU J RAJU", dept: "AIR 132" },
    { Image: pic10875 , alt: "ALOK KUMAR", name: "ALOK KUMAR", dept: "AIR 135" },
    { Image: pic10876 , alt: "P PROMOTH", name: "P PROMOTH", dept: "AIR 139" },
    { Image: pic10877 , alt: "SARANYA B", name: "SARANYA B", dept: "AIR 143" },
    { Image: pic10878 , alt: "KOMMI PRATHAP SIVAKISHORE", name: "KOMMI PRATHAP SIVAKISHORE", dept: "AIR 153" },
    { Image: pic10879 , alt: "SAGAR", name: "SAGAR", dept: "AIR 168" },
    { Image: pic10880 , alt: "HANUL CHOUDHARY", name: "HANUL CHOUDHARY", dept: "AIR 191" },
    { Image: pic10881 , alt: "SHREYA GUPTA", name: "SHREYA GUPTA", dept: "AIR 194" },
    { Image: pic10882 , alt: "NIDHIN RAJ P", name: "NIDHIN RAJ P", dept: "AIR 210" },
    { Image: pic10883 , alt: "ROHAN JAGADEESH", name: "ROHAN JAGADEESH", dept: "AIR 224" },
    { Image: pic10884 , alt: "NIRAJ", name: "NIRAJ", dept: "AIR 227" },
    { Image: pic10885 , alt: "B V VIJAYA BHARATH REDDY", name: "B V VIJAYA BHARATH REDDY", dept: "AIR 228" },
    { Image: pic10886 , alt: "SUBASHINI E", name: "SUBASHINI E", dept: "AIR 229" },
    { Image: pic10887 , alt: "VISHNU RAJ P", name: "VISHNU RAJ P", dept: "AIR 234" },
    { Image: pic10888 , alt: "SHIV NEHARIKA SINGH", name: "SHIV NEHARIKA SINGH", dept: "AIR 237" },
    { Image: pic10889 , alt: "KOUSHIK H R", name: "KOUSHIK H R", dept: "AIR 240" },
    { Image: pic10890 , alt: "VIVEK HB", name: "VIVEK HB", dept: "AIR 257" },
    { Image: pic10891 , alt: "AARSHA N S", name: "AARSHA N S", dept: "AIR 258" },
    { Image: pic10892 , alt: "RAJKUMAR K V", name: "RAJKUMAR K V", dept: "AIR 263" },
    { Image: pic10893 , alt: "PRASHANT NAGAR", name: "PRASHANT NAGAR", dept: "AIR 267" },
    { Image: pic10894 , alt: "AANAND PRAKASH MEENA", name: "AANAND PRAKASH MEENA", dept: "AIR 269" },
    { Image: pic10895 , alt: "RISHI RAGHAV", name: "RISHI RAGHAV", dept: "AIR 281" },
    { Image: pic10896 , alt: "YASHASWINI B", name: "YASHASWINI B", dept: "AIR 293" },
    { Image: pic10897 , alt: "CHITRAA T", name: "CHITRAA T", dept: "AIR 296" },
    { Image: pic10898 , alt: "DEEPTI BAGGA", name: "DEEPTI BAGGA", dept: "AIR 297" },
    { Image: pic10899 , alt: "SILPA A B", name: "SILPA A B", dept: "AIR 298" },
    { Image: pic10900 , alt: "VEENA S SUTHAN", name: "VEENA S SUTHAN", dept: "AIR 299" },
    { Image: pic10901 , alt: "ARYA R NAIR", name: "ARYA R NAIR", dept: "AIR 301" },
    { Image: pic10902 , alt: "NIVEDITA S BALARADDIYAVAR", name: "NIVEDITA S BALARADDIYAVAR", dept: "AIR 303" },
    { Image: pic10903 , alt: "GIRISH DHARMARAJ KALAGONDA", name: "GIRISH DHARMARAJ KALAGONDA", dept: "AIR 307" },
    { Image: pic10904 , alt: "CHIRANJEEV P JAIN", name: "CHIRANJEEV P JAIN", dept: "AIR 313" },
    { Image: pic10905 , alt: "BHAVANA H S", name: "BHAVANA H S", dept: "AIR 314" },
    { Image: pic10906 , alt: "SOORAJ BEN K R", name: "SOORAJ BEN K R", dept: "AIR 321" },
    { Image: dummy ,   alt: "DESAI NEHA DIWAKAR", name: "DESAI NEHA DIWAKAR", dept: "AIR 322" },
    { Image: pic10908 , alt: "ASVIN CHANDRU", name: "ASVIN CHANDRU", dept: "AIR 327" },
    { Image: pic10909 , alt: "ARCHANA P P", name: "ARCHANA P P", dept: "AIR 334" },
    { Image: dummy ,   alt: "MANASVI VASHISTHA", name: "MANASVI VASHISTHA", dept: "AIR 344" },
    { Image: pic10910 , alt: "TAMIL OVIYA S", name: "TAMIL OVIYA S", dept: "AIR 345" },
    { Image: pic10911 , alt: "HARSHAVARDANA B J", name: "HARSHAVARDANA B J", dept: "AIR 352" },
    { Image: pic10912 , alt: "GAUTHAM RAJ S", name: "GAUTHAM RAJ S", dept: "AIR 353" },
    { Image: pic10913 , alt: "JEYKUMARAN N", name: "JEYKUMARAN N", dept: "AIR 354" },
    { Image: pic10914 , alt: "ABHISEK OSWAL", name: "ABHISEK OSWAL", dept: "AIR 369" },
    { Image: pic10915 , alt: "MUHAMMAD SAJAD P", name: "MUHAMMAD SAJAD P", dept: "AIR 390" },
    { Image: pic10916 , alt: "KUMAR BISWARANJAN", name: "KUMAR BISWARANJAN", dept: "AIR 391" },
    { Image: pic10917 , alt: "DIVYA CHANDRAN", name: "DIVYA CHANDRAN", dept: "AIR 397" },
    { Image: pic10918 , alt: "CHITRA VIJAYAN", name: "CHITRA VIJAYAN", dept: "AIR 399" },
    { Image: pic10919 , alt: "ALARMEL MANGAI P", name: "ALARMEL MANGAI P", dept: "AIR 408" },
    { Image: pic10920 , alt: "SREEDHANYA SURESH", name: "SREEDHANYA SURESH", dept: "AIR 410" },
    { Image: pic10921 , alt: "DHARUN KUMAR S", name: "DHARUN KUMAR S", dept: "AIR 413" },
    { Image: pic10922 , alt: "SUTHAR RAJ RAMESHCHANDRA", name: "SUTHAR RAJ RAMESHCHANDRA", dept: "AIR 415" },
    { Image: pic10923 , alt: "HITESH KUMAR MEENA", name: "HITESH KUMAR MEENA", dept: "AIR 417" },
    { Image: pic10924 , alt: "NAGARJUN B GOWDA", name: "NAGARJUN B GOWDA", dept: "AIR 418" },
    { Image: pic10925 , alt: "ARVIND B K", name: "ARVIND B K", dept: "AIR 420" },
    { Image: pic10926 , alt: "ASHWIJA B V", name: "ASHWIJA B V", dept: "AIR 423" },
    { Image: pic10927 , alt: "ANOOP BIJILY", name: "ANOOP BIJILY", dept: "AIR 435" },
    { Image: pic10928 , alt: "ASHOK KUMAR R", name: "ASHOK KUMAR R", dept: "AIR 438" },
    { Image: pic10929 , alt: "PANKAJ KUMAWAT", name: "PANKAJ KUMAWAT", dept: "AIR 443" },
    { Image: pic10930 , alt: "SOMASEKHAR APPA RAO KOTARU", name: "SOMASEKHAR APPA RAO KOTARU", dept: "AIR 454" },
    { Image: pic10931 , alt: "VIVEK CHANDRA YADAV", name: "VIVEK CHANDRA YADAV", dept: "AIR 458" },
    { Image: pic10932 , alt: "SHWETHA K SUGATHAN", name: "SHWETHA K SUGATHAN", dept: "AIR 461" },
    { Image: pic10933 , alt: "SHIVANSHU RAJPUT", name: "SHIVANSHU RAJPUT", dept: "AIR 463" },
    { Image: pic10934 , alt: "NEELAM LALITADITYA", name: "NEELAM LALITADITYA", dept: "AIR 470" },
    { Image: pic10935 , alt: "ARUN KABILAN A K", name: "ARUN KABILAN A K", dept: "AIR 472" },
    { Image: pic10936 , alt: "NAVEEN TANWAR", name: "NAVEEN TANWAR", dept: "AIR 484" },
    { Image: pic10937 , alt: "GIJI PRIYANKA G", name: "GIJI PRIYANKA G", dept: "AIR 485" },
    { Image: pic10938 , alt: "ABISKEHK S", name: "ABISKEHK S", dept: "AIR 490" },
    { Image: pic10939 , alt: "SARAVANAN T", name: "SARAVANAN T", dept: "AIR 494" },
    { Image: pic10940 , alt: "MANJUNATH R", name: "MANJUNATH R", dept: "AIR 495" },
    { Image: pic10941 , alt: "BRINDA S", name: "BRINDA S", dept: "AIR 496" },
    { Image: pic10942 , alt: "SINDHU KAVI M R", name: "SINDHU KAVI M R", dept: "AIR 504" },
    { Image: pic10943 , alt: "KARTHIKEYANI K", name: "KARTHIKEYANI K", dept: "AIR 507" },
    { Image: pic10944 , alt: "DEEPAK DEV VISWAN", name: "DEEPAK DEV VISWAN", dept: "AIR 508" },
    { Image: pic10945 , alt: "GHODKE CHANDRA SEKHAR R", name: "GHODKE CHANDRA SEKHAR R", dept: "AIR 514" },
    { Image: pic10946 , alt: "SANDIP GARAI", name: "SANDIP GARAI", dept: "AIR 516" },
    { Image: pic10947 , alt: "GOVINDARAJ A", name: "GOVINDARAJ A", dept: "AIR 521" },
    { Image: pic10948 , alt: "SAVEESH VARMA TADIKONDA", name: "SAVEESH VARMA TADIKONDA", dept: "AIR 524" },
    { Image: pic10949 , alt: "DEBRAJ DAS", name: "DEBRAJ DAS", dept: "AIR 529" },
    { Image: pic10950 , alt: "VENKATESH M", name: "VENKATESH M", dept: "AIR 534" },
    { Image: pic10951 , alt: "SAYANTAN GHOSH", name: "SAYANTAN GHOSH", dept: "AIR 539" },
    { Image: pic10952 , alt: "PONMANI N", name: "PONMANI N", dept: "AIR 540" },
    { Image: pic10953 , alt: "NITHYA RADHA KRISHNAN", name: "NITHYA RADHA KRISHNAN", dept: "AIR 543" },
    { Image: pic10954 , alt: "JAGAN K", name: "JAGAN K", dept: "AIR 555" },
    { Image: pic10955 , alt: "M V N V LAKSHMI SOUJANYA", name: "M V N V LAKSHMI SOUJANYA", dept: "AIR 560" },
    { Image: pic10956 , alt: "BASHA MOHAMMED", name: "BASHA MOHAMMED", dept: "AIR 565" },
    { Image: pic10957 , alt: "HARI PRASHANTH M R", name: "HARI PRASHANTH M R", dept: "AIR 568" },
    { Image: pic10958 , alt: "VARSHA CHHALOTRE", name: "VARSHA CHHALOTRE", dept: "AIR 574" },
    { Image: pic10959 , alt: "INDIRAJITH A", name: "INDIRAJITH A", dept: "AIR 578" },
    { Image: pic10960 , alt: "K RAMDASS", name: "K RAMDASS", dept: "AIR 584" },
    { Image: pic10961 , alt: "ANANTH RAGHAV G", name: "ANANTH RAGHAV G", dept: "AIR 587" },
    { Image: pic10962 , alt: "RAJENDRA CHAUDHARY", name: "RAJENDRA CHAUDHARY", dept: "AIR 590" },
    { Image: pic10963 , alt: "BALAJI K", name: "BALAJI K", dept: "AIR 591" },
    { Image: pic10964 , alt: "HARSH SHRIVASTAVA", name: "HARSH SHRIVASTAVA", dept: "AIR 599" },
    { Image: picu42 ,   alt: "HEMANTH N", name: "HEMANTH N", dept: "AIR 612" },
    { Image: pic10965 , alt: "PRABINA P", name: "PRABINA P", dept: "AIR 619" },
    { Image: pic10966 , alt: "THALAPATHY RAMKUMAR K T", name: "THALAPATHY RAMKUMAR K T", dept: "AIR 620" },
    { Image: pic10967 , alt: "ISHWARYA R", name: "ISHWARYA R", dept: "AIR 630" },
    { Image: pic10968 , alt: "SHRUTHI M K", name: "SHRUTHI M K", dept: "AIR 637" },
    { Image: pic10969 , alt: "JAYESHKUMAR MAKWANA", name: "JAYESHKUMAR MAKWANA", dept: "AIR 659" },
    { Image: pic10970 , alt: "VIVEK K V", name: "VIVEK K V", dept: "AIR 667" },
    { Image: picu15 ,   alt: "K SHASHIKANTH", name: "K SHASHIKANTH", dept: "AIR 695" },
    { Image: pic10971 , alt: "SEDHU MADHAVAN S", name: "SEDHU MADHAVAN S", dept: "AIR 696" },
    { Image: pic10972 , alt: "ANIL RAJ R", name: "ANIL RAJ R", dept: "AIR 698" },
    { Image: pic10973 , alt: "AISHWARYA R", name: "AISHWARYA R", dept: "AIR 709" },
    { Image: pic10974 , alt: "ASHOK KUMAR S", name: "ASHOK KUMAR S", dept: "AIR 711" },
    { Image: pic10975 , alt: "GOKUL C V", name: "GOKUL C V", dept: "AIR 716" },
    { Image: pic10521 ,   alt: "RAGHAVENDRA N", name: "RAGHAVENDRA N", dept: "AIR 739" },
    { Image: pic10976 , alt: "ANSHU KUMAR", name: "ANSHU KUMAR", dept: "AIR 744" },
    { Image: pic10977 , alt: "PRRANATA AISHWARYA", name: "PRRANATA AISHWARYA", dept: "AIR 747" },
    { Image: pic10978 , alt: "SANTHOSHA H", name: "SANTHOSHA H", dept: "AIR 753" },
    { Image: pic10979 , alt: "SHASHIKIRAN S", name: "SHASHIKIRAN S", dept: "AIR 754" }
]

const resultimages8 = [
    { Image: pic10980 , alt: "JIVANI KARTIK NAGJIBHAI", name: "JIVANI KARTIK NAGJIBHAI", dept: "AIR 3" },
    { Image: pic10981 , alt: "N JEYKUMARAN", name: "N JEYKUMARAN", dept: "AIR 4" },
    { Image: pic10982 , alt: "THIRUKURAL R", name: "THIRUKURAL R", dept: "AIR 8" },
    { Image: pic10983 , alt: "AANCHAL SRIVASTAVA", name: "AANCHAL SRIVASTAVA", dept: "AIR 9" },
    { Image: pic10984 , alt: "ASVIN CHANDRU A", name: "ASVIN CHANDRU A", dept: "AIR 17" },
    { Image: pic10985 , alt: "MANAS SINGH", name: "MANAS SINGH", dept: "AIR 20" },
    { Image: pic10986 , alt: "KSHITIJ SAXENA", name: "KSHITIJ SAXENA", dept: "AIR 22" },
    { Image: pic10987 , alt: "PRASHANT TOMAR", name: "PRASHANT TOMAR", dept: "AIR 25" },
    { Image: pic10988 , alt: "AGRIM SAINI", name: "AGRIM SAINI", dept: "AIR 26" },
    { Image: pic10989 , alt: "HANUL CHOUDHARY", name: "HANUL CHOUDHARY", dept: "AIR 30" },
    { Image: pic10990 , alt: "SHWETA K SUGATHAN", name: "SHWETA K SUGATHAN", dept: "AIR 34" },
    { Image: pic10991 , alt: "CHIRANJEEV P JAIN", name: "CHIRANJEEV P JAIN", dept: "AIR 36" },
    { Image: pic10992 , alt: "N RAVISANKAR SARMA", name: "N RAVISANKAR SARMA", dept: "AIR 37" },
    { Image: pic10993 , alt: "S MOHAMMED YAKUB", name: "S MOHAMMED YAKUB", dept: "AIR 38" },
    { Image: pic10994 , alt: "GANESH U R", name: "GANESH U R", dept: "AIR 39" },
    { Image: pic10995 , alt: "PASUPULETI MONICA KISHORE", name: "PASUPULETI MONICA KISHORE", dept: "AIR 41" },
    { Image: pic10996 , alt: "C CHAITANYA KUMAR REDDY", name: "C CHAITANYA KUMAR REDDY", dept: "AIR 42" },
    { Image: pic10997 , alt: "MOHD ABDUL SHAHID", name: "MOHD ABDUL SHAHID", dept: "AIR 45" },
    { Image: pic10998 , alt: "KANKANALA ANIL KUMAR", name: "KANKANALA ANIL KUMAR", dept: "AIR 46" },
    { Image: pic10999 , alt: "ABHIMANYU", name: "ABHIMANYU", dept: "AIR 48" },
    { Image: pic11000 , alt: "LAKSHMI N", name: "LAKSHMI N", dept: "AIR 50" },
    { Image: pic11001 , alt: "MARIA SHINE A", name: "MARIA SHINE A", dept: "AIR 51" },
    { Image: picu43 ,   alt: "KARTHIKEYAN M", name: "KARTHIKEYAN M", dept: "AIR 53" },
    { Image: pic11002 , alt: "HITESH KUMAR MEENA", name: "HITESH KUMAR MEENA", dept: "AIR 54" },
    { Image: pic11003 , alt: "VIVEK CHANDRA YADAV", name: "VIVEK CHANDRA YADAV", dept: "AIR 57" },
    { Image: pic11004 , alt: "M VENKATESHWARAN", name: "M VENKATESHWARAN", dept: "AIR 58" },
    { Image: pic11005 , alt: "JAGADEESH R", name: "JAGADEESH R", dept: "AIR 64" },
    { Image: pic11006 , alt: "VIVEK", name: "VIVEK", dept: "AIR 65" },
    { Image: pic11007 , alt: "RAJKUMAR M", name: "RAJKUMAR M", dept: "AIR 70" },
    { Image: pic11008 , alt: "BALAMURUGAN P", name: "BALAMURUGAN P", dept: "AIR 74" },
    { Image: picu27 , alt: "RAHUL MEENA", name: "RAHUL MEENA", dept: "AIR 82" },
    { Image: picu8 ,   alt: "GAIKWAD PIYUSH ASHOK", name: "GAIKWAD PIYUSH ASHOK", dept: "AIR 85" },
    { Image: picu36 ,   alt: "VARUN DALIA", name: "VARUN DALIA", dept: "AIR 86" },
    { Image: dummy ,   alt: "VENGATESH PRABHU N", name: "VENGATESH PRABHU N", dept: "AIR 88" }
]

const resultimages9 = [
    { Image: pich1 ,   alt: "ASHIMA MITTAL", name: "ASHIMA MITTAL", dept: "AIR 12" },
    { Image: pich2 ,   alt: "SAMEERA S", name: "SAMEERA S", dept: "AIR 28" },
    { Image: pich3 ,   alt: "KEERTHI VASAN V", name: "KEERTHI VASAN V", dept: "AIR 29" },
    { Image: pich4 ,   alt: "HARI KALLIKKAT", name: "HARI KALLIKKAT", dept: "AIR 58" },
    { Image: pich5 ,   alt: "MADHU BALAN L", name: "MADHU BALAN L", dept: "AIR 71" },
    { Image: pich6 ,   alt: "PRATIBHA RANI", name: "PRATIBHA RANI", dept: "AIR 78" },
    { Image: pich7 ,   alt: "NARAPUREDDY MOURYA", name: "NARAPUREDDY MOURYA", dept: "AIR 100" },
    { Image: pich8 ,   alt: "PRIYANKA BOTHRA A", name: "PRIYANKA BOTHRA A", dept: "AIR 106" },
    { Image: pich9 ,   alt: "SAYEE SRIDHAR E L", name: "SAYEE SRIDHAR E L", dept: "AIR 107" },
    { Image: pich10 ,   alt: "KEERTHI KIRAN H PUJAR", name: "KEERTHI KIRAN H PUJAR", dept: "AIR 115" },
    { Image: pich11 ,   alt: "SWETHA M", name: "SWETHA M", dept: "AIR 119" },
    { Image: pich12 ,   alt: "BALACHANDER S", name: "BALACHANDER S", dept: "AIR 129" },
    { Image: pich13 ,   alt: "Dr. T SHUBHA MANGALA", name: "Dr. T SHUBHA MANGALA", dept: "AIR 147" },
    { Image: pich14 ,   alt: "VINDHYA C", name: "VINDHYA C", dept: "AIR 160" },
    { Image: pich15 ,   alt: "MADHAVI KUTTY M S", name: "MADHAVI KUTTY M S", dept: "AIR 171" },
    { Image: pich16 ,    alt: "ABIJITH R SHANKAR", name: "ABIJITH R SHANKAR", dept: "AIR 181" },
    { Image: pich17 ,    alt: "SARANYA B", name: "SARANYA B", dept: "AIR 176" },
    { Image: pich18 ,    alt: "KRUTHIKA", name: "KRUTHIKA", dept: "AIR 194" },
    { Image: pich19 ,    alt: "SIVAKRISHNA MURTHY V", name: "SIVAKRISHNA MURTHY V", dept: "AIR 207" },
    { Image: pich20 ,    alt: "PRUTHVIK SHANKAR", name: "PRUTHVIK SHANKAR", dept: "AIR 211" },
    { Image: pich21 ,    alt: "LAKSHMANA PERUMAL R", name: "LAKSHMANA PERUMAL R", dept: "AIR 238" },
    { Image: pich22 ,    alt: "ROHINTH N", name: "ROHINTH N", dept: "AIR 247" },
    { Image: pich23 ,    alt: "NINIKA DHAWAN", name: "NINIKA DHAWAN", dept: "AIR 264" },
    { Image: pich24 ,    alt: "GOPAL KRISHNA B", name: "GOPAL KRISHNA B", dept: "AIR 265" },
    { Image: pich25 ,    alt: "S UKESH KUMAR", name: "S UKESH KUMAR", dept: "AIR 274" },
    { Image: pich26 ,    alt: "PATIL SHRINIVAS VYANKATRAO", name: "PATIL SHRINIVAS VYANKATRAO", dept: "AIR 275" },
    { Image: pich27 ,    alt: "VINODHPATIL H", name: "VINODHPATIL H", dept: "AIR 294" },
    { Image: pich28 ,    alt: "MRITHINJAI S", name: "MRITHINJAI S", dept: "AIR 299" },
    { Image: pich29 ,    alt: "GAURAV GARG", name: "GAURAV GARG", dept: "AIR 315" },
    { Image: pich30 ,    alt: "CHEBOLI KARTHIK", name: "CHEBOLI KARTHIK", dept: "AIR 322" },
    { Image: pich31 ,    alt: "SOUMYA", name: "SOUMYA", dept: "AIR 335" },
    { Image: pich32 ,    alt: "SHRUTHEE SRINIVASAN", name: "SHRUTHEE SRINIVASAN", dept: "AIR 356" },
    { Image: pich33 ,    alt: "ANJANA UNNIKRISHNAN", name: "ANJANA UNNIKRISHNAN", dept: "AIR 382" },
    { Image: pich34 ,    alt: "K VIJAY SHANKAR", name: "K VIJAY SHANKAR", dept: "AIR 416" },
    { Image: pich35 ,    alt: "BHORKHADE HEMANT SAHADEORAO", name: "BHORKHADE HEMANT SAHADEORAO", dept: "AIR 424" },
    { Image: pich36 ,    alt: "RADHIKA SURI", name: "RADHIKA SURI", dept: "AIR 425" },
    { Image: pich37 ,    alt: "SUDARSHAN BHAT", name: "SUDARSHAN BHAT", dept: "AIR 434" },
    { Image: pich38 ,    alt: "Dr. SAGAR CHAHAR", name: "Dr. SAGAR CHAHAR", dept: "AIR 437" },
    { Image: pich39 ,    alt: "SHIV NEHARIKA SINGH", name: "SHIV NEHARIKA SINGH", dept: "AIR 484" },
    { Image: pich40 ,    alt: "Dr.PRASSANNA KUMAR V", name: "Dr.PRASSANNA KUMAR V", dept: "AIR 508" },
    { Image: pich41 ,    alt: "VASANTH MESHACH J", name: "VASANTH MESHACH J", dept: "AIR 558" },
    { Image: pich42 ,    alt: "DIVYA D", name: "DIVYA D", dept: "AIR 560" },
    { Image: pich43 ,    alt: "KARTHIKEYANI K", name: "KARTHIKEYANI K", dept: "AIR 567" },
    { Image: pich44 ,    alt: "NITHAN RAJ T N", name: "NITHAN RAJ T N", dept: "AIR 575" },
    { Image: pich45 ,    alt: "LOKESHWARAN R", name: "LOKESHWARAN R", dept: "AIR 590" },
    { Image: pich46 ,    alt: "SARANYA V S", name: "SARANYA V S", dept: "AIR 596" },
    { Image: pich47 ,    alt: "VISHNU PRATHEEP T K", name: "VISHNU PRATHEEP T K", dept: "AIR 604" },
    { Image: pich48 ,    alt: "GIRI SANKAR R", name: "GIRI SANKAR R", dept: "AIR 608" },
    { Image: pich49 ,    alt: "IRSHAD C M", name: "IRSHAD C M", dept: "AIR 613" },
    { Image: pich50 ,    alt: "RAGAV S", name: "RAGAV S", dept: "AIR 628" },
    { Image: pich51 ,    alt: "RAMARAJAN K", name: "RAMARAJAN K", dept: "AIR 637" },
    { Image: pich52 ,    alt: "AISWARYA J", name: "AISWARYA J", dept: "AIR 639" },
    { Image: pich53 ,    alt: "AMAL N S", name: "AMAL N S", dept: "AIR 655" },
    { Image: pich54 ,    alt: "AMALA ADVIN A", name: "AMALA ADVIN A", dept: "AIR 658" },
    { Image: pich55 ,   alt: "HEMANTH KUMAR V", name: "HEMANTH KUMAR V", dept: "AIR 668" },
    { Image: pich56 ,    alt: "NAVEEN KUMAR S", name: "NAVEEN KUMAR S", dept: "AIR 669" },
    { Image: pich57 ,    alt: "CHITRA VIJAYAN", name: "CHITRA VIJAYAN", dept: "AIR 681" },
    { Image: pich58 ,    alt: "PRABHAVATHI V", name: "PRABHAVATHI V", dept: "AIR 688" },
    { Image: pich59 ,    alt: "KARTHICK P", name: "KARTHICK P", dept: "AIR 698" },
    { Image: pich60 ,    alt: "AJMAL SHAHZAD ALIYAR RAWTHER", name: "AJMAL SHAHZAD ALIYAR RAWTHER", dept: "AIR 709" },
    { Image: pich61 ,    alt: "ASHIS KUMAR SAHU", name: "ASHIS KUMAR SAHU", dept: "AIR 719" },
    { Image: pich62 ,    alt: "MANIMARAN T", name: "MANIMARAN T", dept: "AIR 720" },
    { Image: pich63 ,    alt: "SATHISH M", name: "SATHISH M", dept: "AIR 727" },
    { Image: pich64 ,   alt: "KARTHIKEYAN S", name: "KARTHIKEYAN S", dept: "AIR 731" },
    { Image: pich65 ,    alt: "G BABU", name: "G BABU", dept: "AIR 737" },
    { Image: pich66 ,    alt: "GHODKE CHANDRA SHEKHAR R", name: "GHODKE CHANDRA SHEKHAR R", dept: "AIR 745" },
    { Image: pich67 ,    alt: "NIVETHA DEVI C", name: "NIVETHA DEVI C", dept: "AIR 755" },
    { Image: pich68 ,    alt: "HEMALATHA M", name: "HEMALATHA M", dept: "AIR 776" },
    { Image: pich69 ,    alt: "Dr. DHANA SEKAR RATHINAM", name: "Dr. DHANA SEKAR RATHINAM", dept: "AIR 789" },
    { Image: pich70 ,    alt: "PROMOTH P", name: "PROMOTH P", dept: "AIR 791" },
    { Image: pich71 ,    alt: "BHUMIKA SAINI", name: "BHUMIKA SAINI", dept: "AIR 793" },
    { Image: pich72 ,    alt: "NANDHA KUMAR N", name: "NANDHA KUMAR N", dept: "AIR 798" },
    { Image: pich73 ,    alt: "OVIYA NIKHILA S", name: "OVIYA NIKHILA S", dept: "AIR 809" },
    { Image: pich74 ,    alt: "ARVIND PRADEEP S", name: "ARVIND PRADEEP S", dept: "AIR 811" },
    { Image: pich75 ,    alt: "BIDISHA CHINTEY", name: "BIDISHA CHINTEY", dept: "AIR 818" },
    { Image: pich76 ,   alt: "GIJI PRIYANKA G", name: "GIJI PRIYANKA G", dept: "AIR 819" },
    { Image: pich77 ,    alt: "NAVIN SREEJITH U R", name: "NAVIN SREEJITH U R", dept: "AIR 825" },
    { Image: pich78 ,   alt: "PREMA V", name: "PREMA V", dept: "AIR 839" },
    { Image: pich79 ,    alt: "ELAMATHY T G", name: "ELAMATHY T G", dept: "AIR 885" },
    { Image: pich80 ,    alt: "ISAIVANAN D", name: "ISAIVANAN D", dept: "AIR 914" },
    { Image: pich81 ,    alt: "ASHWIN S", name: "ASHWIN S", dept: "AIR 915" },
    { Image: pich82 ,    alt: "VENKATESH NAYAK", name: "VENKATESH NAYAK", dept: "AIR 930" },
    { Image: pich83 ,    alt: "PINTU LAL MEENA", name: "PINTU LAL MEENA", dept: "AIR 955" },
    { Image: pich84 ,    alt: "BHUVANESH S", name: "BHUVANESH S", dept: "AIR 965" }
]

const resultimages10 = [
    { Image: pici1 , alt: "KARTHIKEYANI K", name: "KARTHIKEYANI K", dept: "AIR 12", cont: "Tamilnadu" },
    { Image: pici2 , alt: "PRASANTH E", name: "PRASANTH E", dept: "AIR 16", cont: "Tamilnadu" },
    { Image: pici3 , alt: "SITANSHU PANDEY", name: "SITANSHU PANDEY", dept: "AIR 25", cont: "Uttar Pradesh" },
    { Image: pici4 , alt: "SHRINIVAS PATIL", name: "SHRINIVAS PATIL", dept: "AIR 28", cont: "Maharashtra" },
    { Image: pici5 , alt: "SHIV ASHEESH SINGH T", name: "SHIV ASHEESH SINGH T", dept: "AIR 34", cont: "Telangana" },
    { Image: pici6 , alt: "ROHITH G", name: "ROHITH G", dept: "AIR 35", cont: "Telangana" },
    { Image: pici7 , alt: "VEJAYANANTHAM T R", name: "VEJAYANANTHAM T R", dept: "AIR 50", cont: "Tamilnadu" },
    { Image: pici8 , alt: "KASTURI SULE", name: "KASTURI SULE", dept: "AIR 56", cont: "Maharashtra" },
    { Image: pici9 , alt: "MADHUMITHA S", name: "MADHUMITHA S", dept: "AIR 60", cont: "Tamilnadu" },
    { Image: pici10 , alt: "PRAVEEN A", name: "PRAVEEN A", dept: "AIR 61", cont: "Tamilnadu" },
    { Image: pici11 , alt: "REGINALD ROYSTON A", name: "REGINALD ROYSTON A", dept: "AIR 62", cont: "Tamilnadu" },
    { Image: pici12 , alt: "GANESAN P", name: "GANESAN P", dept: "AIR 64", cont: " Tamilnadu" },
    { Image: pici13 , alt: "PIRAISOODAN B", name: "PIRAISOODAN B", dept: "AIR 66", cont: "Tamilnadu" },
    { Image: pici14 , alt: "SWETHA BODDU", name: "SWETHA BODDU", dept: "AIR 70", cont: "Andhra Pradesh" },
    { Image: pici15 , alt: "DINESH KUMAR G", name: "DINESH KUMAR G", dept: "AIR 78", cont: "Tamilnadu" },
    { Image: pici16 , alt: "VIGNESH APPAVU G", name: "VIGNESH APPAVU G", dept: "AIR 84", cont: "Tamilnadu" },
    { Image: pici17 , alt: "VISHNURAJ P", name: "VISHNURAJ P", dept: "AIR 92", cont: "Kerala" },
    { Image: pici18 , alt: "VISWANATH PRATAP N", name: "VISWANATH PRATAP N", dept: "AIR 107", cont: "Tamilnadu" },
    { Image: pici19 , alt: "ASWINKUMAR T", name: "ASWINKUMAR T", dept: "AIR 108", cont: "Tamilnadu" },
    { Image: pici20 , alt: "DIXIT SWAROOP RAVINDRA", name: "DIXIT SWAROOP RAVINDRA", dept: "AIR 109", cont: " Maharashtra" }
]

const resultimages11 = [
    { Image: picj1 , alt: "PRATHAP M", name: "PRATHAP M", dept: "AIR 21", cont: "Interview Programme" },
    { Image: picj2 , alt: "SARAVANAN V", name: "SARAVANAN V", dept: "AIR 27" },
    { Image: picj3 , alt: "NAVEEN BHAT Y", name: "NAVEEN BHAT Y", dept: "AIR 37" },
    { Image: picj4 , alt: "ANU S", name: "ANU S", dept: "AIR 42" },
    { Image: picj5 , alt: "AKSHY SRIDHAR", name: "AKSHY SRIDHAR", dept: "AIR 45" },
    { Image: picj6 , alt: "DHYANACHANDRAN H M", name: "DHYANACHANDRAN H M", dept: "AIR 47", cont: "Interview Programme" },
    { Image: picj7 , alt: "K NANDHINIDEVI", name: "K NANDHINIDEVI", dept: "AIR 54" },
    { Image: picj8 , alt: "MITTALI SETHI", name: "MITTALI SETHI", dept: "AIR 56", cont: "Interview Programme" },
    { Image: picj9 , alt: "SHEIK ABDUL RAHAMAN S", name: "SHEIK ABDUL RAHAMAN S", dept: "AIR 62" },
    { Image: picj10 , alt: "VISHWANATHAN K S", name: "VISHWANATHAN K S", dept: "AIR 71" },
    { Image: picj11 , alt: "PRAVEEN ADHITHYA C V", name: "PRAVEEN ADHITHYA C V", dept: "AIR 79" },
    { Image: picj12 , alt: "PRIYANKA G", name: "PRIYANKA G", dept: "AIR 84", cont: "Interview Programme" },
    { Image: picj13 , alt: "NIKHIL B", name: "NIKHIL B", dept: "AIR 107", cont: "Interview Programme" },
    { Image: picj14 , alt: "V VIJAY PANDEY", name: "V VIJAY PANDEY", dept: "AIR 116" },
    { Image: picj15 , alt: "PAVAN SAMEER KUMAR CHIRRAVURI", name: "PAVAN SAMEER KUMAR CHIRRAVURI", dept: "AIR 142", cont: "Interview Programme" },
    { Image: picj16 , alt: "HARIRAM SHANKAR", name: "HARIRAM SHANKAR", dept: "AIR 145" },
    { Image: picj17 , alt: "PRIYANGA M", name: "PRIYANGA M", dept: "AIR 149" },
    { Image: picj18 , alt: "VISHWESH B SHASTRI", name: "VISHWESH B SHASTRI", dept: "AIR 152", cont: "Interview Programme" },
    { Image: picj19 , alt: "AMOGH GOPINATH", name: "AMOGH GOPINATH", dept: "AIR 171", cont: "Interview Programme" },
    { Image: picj20 , alt: "K J PRAVEEN KUMAR", name: "K J PRAVEEN KUMAR", dept: "AIR 173", cont: "Interview Programme" },
    { Image: picj21 , alt: "J E PADMAJA", name: "J E PADMAJA", dept: "AIR 199", cont: "Interview Programme" },
    { Image: picj22 , alt: "ARJUN PANDIAN", name: "ARJUN PANDIAN", dept: "AIR 248", cont: "Interview Programme" },
    { Image: picj23 , alt: "VISHNU M", name: "VISHNU M", dept: "AIR 285", cont: "Interview Programme" },
    { Image: picj24, alt: "MEGHASHREE D R", name: "MEGHASHREE D R", dept: "AIR 289", cont: "Interview Programme" },
    { Image: picj25 , alt: "SAMUEL NITIN STEPHEN", name: "SAMUEL NITIN STEPHEN", dept: "AIR 296" },
    { Image: picj26 , alt: "MAHINDRA PRATAP SINGH VISEN", name: "MAHINDRA PRATAP SINGH VISEN", dept: "AIR 297", cont: "Interview Programme" },
    { Image: picj27 , alt: "ILAKKIYA S", name: "ILAKKIYA S", dept: "AIR 298" },
    { Image: picj28 , alt: "KIRAN S", name: "KIRAN S", dept: "AIR 310", cont: "Interview Programme" },
    { Image: picj29 , alt: "KULOTHUNGAN A", name: "KULOTHUNGAN A", dept: "AIR 319" },
    { Image: picj30 , alt: "ASHIMA MITTAL", name: "ASHIMA MITTAL", dept: "AIR 328", cont: "Interview Programme" },
    { Image: picj31 , alt: "MANIKANDAN A", name: "MANIKANDAN A", dept: "AIR 332" },
    { Image: picj32 , alt: "S VANDANA RAJ", name: "S VANDANA RAJ", dept: "AIR 348" },
    { Image: picj33 , alt: "SUMIT BALECHA", name: "SUMIT BALECHA", dept: "AIR 368", cont: "Interview Programme" },
    { Image: picj34 , alt: "NIMISHAMBA C P", name: "NIMISHAMBA C P", dept: "AIR 386", cont: "Prelims Cum Mains Batch" },
    { Image: picj35 , alt: "PRIYADHARSINI S", name: "PRIYADHARSINI S", dept: "AIR 393", cont: "Prelims Cum Mains Batch" },
    { Image: picj36 , alt: "BHARATH S", name: "BHARATH S", dept: "AIR 395" },
    { Image: picj37, alt: "SAUMYA GUPTA", name: "SAUMYA GUPTA", dept: "AIR 396", cont: "Interview Programme" },
    { Image: picj38 , alt: "VINODH PATIL H", name: "VINODH PATIL H", dept: "AIR 402", cont: "Interview Programme" },
    { Image: picj39 , alt: "N BHAVANI SRI", name: "N BHAVANI SRI", dept: "AIR 417" },
    { Image: picj40 , alt: "SHARATH CHANDRA ARROJU", name: "SHARATH CHANDRA ARROJU", dept: "AIR 425", cont: "Interview Programme" },
    { Image: picj41 , alt: "PALLAVI SARKAR", name: "PALLAVI SARKAR", dept: "AIR 446" },
    { Image: picj42 , alt: "ANKIT ASOKAN", name: "ANKIT ASOKAN", dept: "AIR 448", cont: "Interview Programme" },
    { Image: picj43 , alt: "AKHIL S", name: "AKHIL S", dept: "AIR 452", cont: "Interview Programme" },
    { Image: picj44 , alt: "AKASH S", name: "AKASH S", dept: "AIR 453", cont: "Interview Programme" },
    { Image: picj45 , alt: "CHEBOLI KARTHIK", name: "CHEBOLI KARTHIK", dept: "AIR 457", cont: "Interview Programme" },
    { Image: picj46 , alt: "AJAY YESHWANTH V", name: "AJAY YESHWANTH V", dept: "AIR 463" },
    { Image: picj47 , alt: "NITHAN RAJ T N", name: "NITHAN RAJ T N", dept: "AIR 476", cont: "Interview Programme" },
    { Image: picj48 , alt: "RAMARAJAN K", name: "RAMARAJAN K", dept: "AIR 512" },
    { Image: picj49 , alt: "JABEEN FATHIMA J", name: "JABEEN FATHIMA J", dept: "AIR 525", cont: "Interview Programme" },
    { Image: picj50 , alt: "AMBRISH RAHUL", name: "AMBRISH RAHUL", dept: "AIR 533", cont: "Interview Programme" },
    { Image: picj51 , alt: "HARIPREETI K", name: "HARIPREETI K", dept: "AIR 567" },
    { Image: picj52 , alt: "HARSHAVARDANA B J", name: "HARSHAVARDANA B J", dept: "AIR 598", cont: "Interview Programme" },
    { Image: picj53 , alt: "DIVAKARA T S", name: "DIVAKARA T S", dept: "AIR 600", cont: "Interview Programme" },
    { Image: picj54 , alt: "MITHUN RATNAKAR", name: "MITHUN RATNAKAR", dept: "AIR 601" },
    { Image: picj55 , alt: "APARNA H S", name: "APARNA H S", dept: "AIR 613", cont: "Interview Programme" },
    { Image: picj56 , alt: "KRISHNAKANTH", name: "KRISHNAKANTH", dept: "AIR 620" },
    { Image: picj57 , alt: "HEMALATHA", name: "HEMALATHA", dept: "AIR 629" },
    { Image: picj58 , alt: "AISHWARIYA SAGAR", name: "AISHWARIYA SAGAR", dept: "AIR 632", cont: "Interview Programme" },
    { Image: picj59 , alt: "SWATHY S KUMAR", name: "SWATHY S KUMAR", dept: "AIR 635", cont: "Interview Programme" },
    { Image: picj60 , alt: "JAYAPANDIAN J", name: "JAYAPANDIAN J", dept: "AIR 638" },
    { Image: picj61 , alt: "YOGAPRIYANGAA S N", name: "YOGAPRIYANGAA S N", dept: "AIR 658" },
    { Image: picj62 , alt: "BHUMIKA SAINI", name: "BHUMIKA SAINI", dept: "AIR 664", cont: "Interview Programme" },
    { Image: picj63 , alt: "SHALINI M", name: "SHALINI M", dept: "AIR 677" },
    { Image: picj64 , alt: "JAGADEESH B", name: "JAGADEESH B", dept: "AIR  678", cont: "Interview Programme" },
    { Image: picj65 , alt: "VINEETH G", name: "VINEETH G", dept: "AIR 693", cont: "Interview Programme" },
    { Image: picj66 , alt: "MARIA SHINE A", name: "MARIA SHINE A", dept: "AIR 712" },
    { Image: picj67 , alt: "GOKILA DEVI V", name: "GOKILA DEVI V", dept: "AIR 14" },
    { Image: picj68 , alt: "ANAND", name: "ANAND", dept: "AIR 722", cont: "Interview Programme" },
    { Image: picj69 , alt: "MANIMARAN T", name: "MANIMARAN T", dept: "AIR 734", cont: "Interview Programme" },
    { Image: picj70 , alt: "ADHARSH RAJEENDRAN", name: "ADHARSH RAJEENDRAN", dept: "AIR 739", cont: "Interview Programme" },
    { Image: picj71 , alt: "ELAMATHY T G", name: "ELAMATHY T G", dept: "AIR 752" },
    { Image: picj72 , alt: "KARTHIKEYAN K", name: "KARTHIKEYAN K", dept: "AIR 754", },
    { Image: picj73 , alt: "AJAY BIDARI", name: "AJAY BIDARI", dept: "AIR 768", cont: "Interview Programme" },
    { Image: picj74, alt: "VIGNESHWARAN K", name: "VIGNESHWARAN K", dept: "AIR 778" },
    { Image: picj75 , alt: "GOPALA KRISHNA B", name: "GOPALA KRISHNA B", dept: "AIR 787", cont: "Interview Programme" },
    { Image: picj76 , alt: "VIJAYALAKSHMI J", name: "VIJAYALAKSHMI J", dept: "AIR 791" },
    { Image: picj77 , alt: "SHABARRISH KUMAR N", name: "SHABARRISH KUMAR N", dept: "AIR 796" },
    { Image: picj78 , alt: "RAVI PRAKASH VERMA", name: "RAVI PRAKASH VERMA", dept: "AIR 807", cont: "Interview Programme" },
    { Image: picj79 , alt: "SARAVANA KUMAR Y", name: "SARAVANA KUMAR Y", dept: "AIR  810" },
    { Image: picj80 , alt: "GOWRI SHANKAR D", name: "GOWRI SHANKAR D", dept: "AIR 813" },
    { Image: picj81 , alt: "MARSHALL A SILVA", name: "MARSHALL A SILVA", dept: "AIR 820" },
    { Image: picj82 , alt: "YASHINI NAGARAJAN", name: "YASHINI NAGARAJAN", dept: "AIR 834" },
    { Image: picj83 , alt: "SANTHOSH BHEEMAIAH", name: "SANTHOSH BHEEMAIAH", dept: "AIR 840", cont: "Interview Programme" },
    { Image: picj84 , alt: "THENMOZHI S", name: "THENMOZHI S", dept: "AIR 843", cont: "Interview Programme" },
    { Image: picj85 , alt: "SANDHYA V", name: "SANDHYA V", dept: "AIR 847" },
    { Image: picj86 , alt: "SUTHANDIRA BALAN P", name: "SUTHANDIRA BALAN P", dept: "AIR 854" },
    { Image: picj87 , alt: "SABARI RAJ", name: "SABARI RAJ", dept: "AIR 867", cont: "Interview Programme" },
    { Image: picj88 , alt: "DEVANATHAN R", name: "DEVANATHAN R", dept: "AIR 902", cont: "Interview Programme" },
    { Image: picj89 , alt: "GOWTHAMAN R", name: "GOWTHAMAN R", dept: "AIR 909" },
    { Image: picj90, alt: "MOHAN KUMAR D", name: "MOHAN KUMAR D", dept: "AIR 912" },
    { Image: picj91 , alt: "NIKITA BOGA", name: "NIKITA BOGA", dept: "AIR 934" },
    { Image: picj92 , alt: "ABRAHAM JUDAH CEPHAS", name: "ABRAHAM JUDAH CEPHAS", dept: "AIR 942" },
    { Image: picj93 , alt: "POONAM USHARA J", name: "POONAM USHARA J", dept: "AIR 945" },
    { Image: picj94 , alt: "SELVA PRIYA", name: "SELVA PRIYA", dept: "AIR 953" },
    { Image: picj95 , alt: "ANIL RAJ R", name: "ANIL RAJ R", dept: "AIR 956", cont: "Interview Programme" },
    { Image: picj96 , alt: "KUMTHE SUMIT BABAN", name: "KUMTHE SUMIT BABAN", dept: "AIR 962", cont: "Interview Programme" },
    { Image: picj97 , alt: "ANU VIVEK", name: "ANU VIVEK", dept: "AIR 980", cont: "Interview Programme" },
    { Image: picj98 , alt: "KEERTHI KIRAN H PUJAR", name: "KEERTHI KIRAN H PUJAR", dept: "AIR 1014", cont: "Interview Programme" },
    { Image: picj99 , alt: "GOKULNATH", name: "GOKULNATH", dept: "AIR 1022" },
    { Image: picj100 , alt: "AZHAGENDRAN A", name: "AZHAGENDRAN A", dept: "AIR 1024" },
    { Image: picj102, alt: "NAYANA N", name: "NAYANA N", dept: "AIR 1036", cont: "Interview Programme" },
    { Image: picj101 , alt: "HEMANTH N", name: "HEMANTH N", dept: "AIR 1063", cont: "Interview Programme" },
    { Image: picj103 , alt: "BIDISHA CHINTEY", name: "BIDISHA CHINTEY", dept: "AIR 1082", cont: "Interview Programme" },
    { Image: picj104 , alt: "SHASHIKIRAN S", name: "SHASHIKIRAN S", dept: "AIR 1090", cont: "Interview Programme" }
]

const resultimages12 = [
    { Image: pick1 , alt: "PALLAVI SARKAR", name: "PALLAVI SARKAR", dept: "AIR 4" },
    { Image: pick2 , alt: "VARUN JAIN", name: "VARUN JAIN", dept: "AIR 42", cont: "Interview Programme" },
    { Image: pick3 , alt: "GOWTHAM R", name: "GOWTHAM R", dept: "AIR 55" },
    { Image: pick4 , alt: "KARTHICK P", name: "KARTHICK P", dept: "AIR 67", cont: "Interview Programme" },
    { Image: pick5 , alt: "ANAND S", name: "ANAND S", dept: "AIR 74", cont: "Interview Programme" },
    { Image: pick6 , alt: "AMIN CHIRAG", name: "AMIN CHIRAG", dept: "AIR 76", cont: "Interview Programme" },
    { Image: pick7 , alt: "JEGATHEESWARAN P", name: "JEGATHEESWARAN P", dept: "AIR 78" },
    { Image: pick8 , alt: "SURJITH P", name: "SURJITH P", dept: "AIR 80" },
    { Image: pick9 , alt: "NANDHAKUMAR", name: "NANDHAKUMAR", dept: "AIR 91" },
    { Image: pick10 , alt: "NIKITHA BOGA", name: "NIKITHA BOGA", dept: "AIR 92" },
    { Image: pick11 , alt: "ILAYARAJA M", name: "ILAYARAJA M", dept: "AIR 103" }
]

const resultimages13 = [
    { Image: picg1 , alt: "BHARATH S", name: "BHARATH S", dept: "AIR 45" },
    { Image: picg8 , alt: "NARENTHERAN G G", name: "NARENTHERAN G G", dept: "AIR 52" },
    { Image: picg2 , alt: "DIVYA BHARATHI M", name: "DIVYA BHARATHI M", dept: "AIR 64" },
    { Image: picg3 , alt: "ELAMARAN G", name: "ELAMARAN G", dept: "AIR 69" },
    { Image: picg4 , alt: "PREM KUMAR R", name: "PREM KUMAR R", dept: "AIR 70" },
    { Image: picg5 , alt: "GUNANKA D B", name: "GUNANKA D B", dept: "AIR 82" },
    { Image: picg6 , alt: "SATHISH", name: "SATHISH", dept: "AIR 85" },
    { Image: picg7 , alt: "ARUN VIGNESH", name: "ARUN VIGNESH", dept: "AIR 86" }
]

const resultimages14 = [
    { Image: pic1 ,  alt: "SHARANYA ARI", name: "SHARANYA ARI", dept: "AIR  7" },
    { Image: pic2 ,  alt: "VAITHINATHAN.R", name: "VAITHINATHAN.R", dept: "AIR 37" },
    { Image: pic3 ,  alt: "SIBI ADHITHYA SENTHIL KUMAR", name: "SIBI ADHITHYA SENTHIL KUMAR", dept: "AIR 72" },
    { Image: picu17, alt: "MUKUL GUPTA", name: "MUKUL GUPTA", dept: "AIR 87" },
    { Image: pic4 ,  alt: "ELAMBAHAVATH. K", name: "ELAMBAHAVATH. K", dept: "AIR 117" },
    { Image: pic5 ,  alt: "SHREE RANJINI.K", name: "SHREE RANJINI.K", dept: "AIR 119" },
    { Image: pic6 ,  alt: "RISHIKESH SWAMINATHAN", name: "RISHIKESH SWAMINATHAN", dept: "AIR 139" },
    { Image: pic7 ,  alt: "ANANDH.K", name: "ANANDH.K", dept: "AIR 160" },
    { Image: pic8 ,  alt: "POOVITHA. S", name: "POOVITHA. S", dept: "AIR 175" },
    { Image: pic9 ,  alt: "VISWANADH.R", name: "VISWANADH.R", dept: "AIR 181" },
    { Image: pic10,  alt: "ARUN K VIJAYAN", name: "ARUN K VIJAYAN", dept: "AIR 264" },
    { Image: pic11,  alt: "RAMAKRISHNAN.R", name: "RAMAKRISHNAN.R", dept: "AIR 268" },
    { Image: pic12,  alt: "SRIVATSAN", name: "SRIVATSAN", dept: "AIR 282" },
    { Image: pic13,  alt: "VANDANA RAJ.S", name: "VANDANA RAJ.S", dept: "AIR 295" },
    { Image: pic14,  alt: "KARTHIKEYAN.G", name: "KARTHIKEYAN.G", dept: "AIR 301" },
    { Image: dummy, alt: "RAHUL.P", name: "RAHUL.P", dept: "AIR 358" },
    { Image: pic15 , alt: "SRUTI VIJAYAKUMAR", name: "SRUTI VIJAYAKUMAR", dept: "AIR 381" },
    { Image: pic16 , alt: "SARAVANAN.V", name: "SARAVANAN.V", dept: "AIR 383" },
    { Image: pic17 , alt: "PAVANKUMAR G GIRIYAPPANAVAR", name: "PAVANKUMAR G GIRIYAPPANAVAR", dept: "AIR 420" },
    { Image: pic18 , alt: "JOSE ANTRO HEALTHA.J", name: "JOSE ANTRO HEALTHA.J", dept: "AIR 443" },
    { Image: pic19 , alt: "GOWRISANKAR.D", name: "GOWRISANKAR.D", dept: "AIR 457" },
    { Image: pic20 , alt: "SARANYA.B", name: "SARANYA.B", dept: "AIR 499" },
    { Image: pic21 , alt: "DHANYA.K", name: "DHANYA.K", dept: "AIR 520" },
    { Image: pic22 , alt: "MADHUKANT KUMAR", name: "MADHUKANT KUMAR", dept: "AIR 534" },
    { Image: pic23 , alt: "GAUTHAM S MUKUNDAN", name: "GAUTHAM S MUKUNDAN", dept: "AIR 559" },
    { Image: pic24 , alt: "ALOK CHATURVEDI", name: "ALOK CHATURVEDI", dept: "AIR 561" },
    { Image: pic25 , alt: "VISHAL SAGAR", name: "VISHAL SAGAR", dept: "AIR 564" },
    { Image: pic26 , alt: "SATHISH KUMAR.S", name: "SATHISH KUMAR.S", dept: "AIR 607" },
    { Image: pic27 , alt: "KRISHNA MOORTHY.K", name: "KRISHNA MOORTHY.K", dept: "AIR 615" },
    { Image: dummy, alt: "ANAND.R", name: "ANAND.R", dept: "AIR 621" },
    { Image: pic28 , alt: "ELAMARAN.G", name: "ELAMARAN.G", dept: "AIR 633" },
    { Image: pic29 , alt: "GAYATHRI.M", name: "GAYATHRI.M", dept: "AIR 642" },
    { Image: pic30 , alt: "BALAMIRTHA.L", name: "BALAMIRTHA.L", dept: "AIR 644" },
    { Image: pic31 , alt: "JOGINDHER.G", name: "JOGINDHER.G", dept: "AIR 654" },
    { Image: pic32 , alt: "GIRI SANKAR.R", name: "GIRI SANKAR.R", dept: "AIR 659" },
    { Image: pic33 , alt: "SHEIKH ABDUL RAHMAN", name: "SHEIKH ABDUL RAHMAN", dept: "AIR 679" },
    { Image: pic34 , alt: "VENKATESWARLU SRIDHARA", name: "VENKATESWARLU SRIDHARA", dept: "AIR 683" },
    { Image: pic35 , alt: "BALACHANDAR.D", name: "BALACHANDAR.D", dept: "AIR 701" },
    { Image: pic36 , alt: "SUPRIYA CHANDRAN", name: "SUPRIYA CHANDRAN", dept: "AIR 712" },
    { Image: pic37 , alt: "SARAVANAN.P.K", name: "SARAVANAN.P.K", dept: "AIR 725" },
    { Image: pic38 , alt: "VIJAYAKUMAR.S", name: "VIJAYAKUMAR.S", dept: "AIR  727" },
    { Image: pic39 , alt: "MAGIMAI AROCKIARAJ.A", name: "MAGIMAI AROCKIARAJ.A", dept: "AIR 728" },
    { Image: pic40 , alt: "BANDARU BALU MAHENDRA", name: "BANDARU BALU MAHENDRA", dept: "AIR 730" },
    { Image: pic41 , alt: "ABRAHAM JUDAH CEPHAS", name: "ABRAHAM JUDAH CEPHAS", dept: "AIR 754" },
    { Image: pic42 , alt: "KANAGA SUBRAMANIAN.G", name: "KANAGA SUBRAMANIAN.G", dept: "AIR 760" },
    { Image: pic43 , alt: "DEVANATHAN.R", name: "DEVANATHAN.R", dept: "AIR 767" },
    { Image: pic44 , alt: "JAWAHAR.G", name: "JAWAHAR.G", dept: "AIR 777" },
    { Image: dummy, alt: "DILIPAN.N", name: "DILIPAN.N", dept: "AIR 796" },
    { Image: pic45 , alt: "DAL CHAND", name: "DAL CHAND", dept: "AIR 803" },
    { Image: pic46 , alt: "GOWTHAMAN.R", name: "GOWTHAMAN.R", dept: "AIR 812" },
    { Image: pic47 , alt: "UKESH KUMAR.S", name: "UKESH KUMAR.S", dept: "AIR 842" },
    { Image: pic48 , alt: "ASWIN.M", name: "ASWIN.M", dept: "AIR 857" },
    { Image: pic49 , alt: "SENTHIL.K", name: "SENTHIL.K", dept: "AIR 864" },
    { Image: pic50 , alt: "BHARATH.S", name: "BHARATH.S", dept: "AIR 866" },
    { Image: pic51 , alt: "MAHADEVAN.K", name: "MAHADEVAN.K", dept: "AIR 879" },
    { Image: pic52 , alt: "HARISH.V", name: "HARISH.V", dept: "AIR 899" },
    { Image: pic53 , alt: "PRAVIN GAVASKAR", name: "PRAVIN GAVASKAR", dept: "AIR 936" },
    { Image: pic54 , alt: "AKASH.S", name: "AKASH.S", dept: "AIR 959" },
    { Image: pic55 , alt: "MADHUBALA.K", name: "MADHUBALA.K", dept: "AIR 969" },
    { Image: pic56 , alt: "VAIRAMUTHU.N", name: "VAIRAMUTHU.N", dept: "AIR 990" },
    { Image: pic57 , alt: "SANDHYA SAMEERA MEKALA", name: "SANDHYA SAMEERA MEKALA", dept: "AIR 1001" },
    { Image: pic58 , alt: "SUTHANDIRA BALAN.P", name: "SUTHANDIRA BALAN.P", dept: "AIR 1014" },
    { Image: pic59 , alt: "NARENTHERAN.G.G", name: "NARENTHERAN.G.G", dept: "AIR 1032" },
    { Image: pic60 , alt: "SHAILESH KUMAR SINGH", name: "SHAILESH KUMAR SINGH", dept: "AIR 1049" }
]

const resultimages15 = [
    { Image: pics1 ,  alt: "CHARUSREE.T", name: "CHARUSREE.T", dept: "AIR 6" },
    { Image: pics2 ,  alt: "MERCY RAMYA. I.S", name: "MERCY RAMYA. I.S", dept: "AIR 32" },
    { Image: pics3 ,  alt: "ARUNRAJ. S", name: "ARUNRAJ. S", dept: "AIR 34" },
    { Image: pics4 ,  alt: "VIVEKANAND. T.S", name: "VIVEKANAND. T.S", dept: "AIR 39" },
    { Image: pics5 ,  alt: "UMESH. N.S.K", name: "UMESH. N.S.K", dept: "AIR 77" },
    { Image: pics6 ,  alt: "BHOOBALAN. T", name: "BHOOBALAN. T", dept: "AIR 80" },
    { Image: pics7 ,  alt: "RAJA . P", name: "RAJA . P", dept: "AIR 82" },
    { Image: pics8 ,  alt: "HARENDHIRA PRASAD", name: "HARENDHIRA PRASAD", dept: "AIR 93" },
    { Image: pics9 ,  alt: "SAKTHYA KRISHNAN K P", name: "SAKTHYA KRISHNAN K P", dept: "AIR 116" },
    { Image: pics10 , alt: "VIKRANTH RAJA", name: "VIKRANTH RAJA", dept: "AIR 121" },
    { Image: pics11 , alt: "PRIYANKA.B", name: "PRIYANKA.B", dept: "AIR 133" },
    { Image: pics12 , alt: "VANMATHI. C", name: "VANMATHI. C", dept: "AIR 152" },
    { Image: pics13 , alt: "DHANYA. K", name: "DHANYA. K", dept: "AIR 170" },
    { Image: pics14 , alt: "ATUL VIKAS KULKARNI", name: "ATUL VIKAS KULKARNI", dept: "AIR 180" },
    { Image: pics15 , alt: "VISHNU CHANDRAN B", name: "VISHNU CHANDRAN B", dept: "AIR 210" },
    { Image: pics16 , alt: "BADRINARAYANAN.V", name: "BADRINARAYANAN.V", dept: "AIR 232" },
    { Image: pics17 , alt: "RONNIE E SPURGEON", name: "RONNIE E SPURGEON", dept: "AIR 233" },
    { Image: pics18 , alt: "AKTA JAIN. B", name: "AKTA JAIN. B", dept: "AIR 239" },
    { Image: pics19 , alt: "BHUVANESHWARI.S", name: "BHUVANESHWARI.S", dept: "AIR 251" },
    { Image: pics20 , alt: "BHUVANESHWARI.S", name: "BHUVANESHWARI.S", dept: "AIR 271" },
    { Image: pics21 , alt: "GAUTHAM .S.M", name: "GAUTHAM .S.M", dept: "AIR 277" },
    { Image: pics22 , alt: "VINOD KUMAR. V", name: "VINOD KUMAR. V", dept: "AIR 291" },
    { Image: pics23 , alt: "SUBRAMANIYAN.G", name: "SUBRAMANIYAN.G", dept: "AIR 297" },
    { Image: pics24 , alt: "RADHIKA. V", name: "RADHIKA. V", dept: "AIR 300" },
    { Image: pics25 , alt: "AMIT", name: "AMIT", dept: "AIR 301" },
    { Image: pics26 , alt: "THAMEEM ANSARIYA. A", name: "THAMEEM ANSARIYA. A", dept: "AIR  314" },
    { Image: pics27 , alt: "SHUBI MISHRA", name: "SHUBI MISHRA", dept: "AIR 318" },
    { Image: pics28 , alt: "SITA KRISHNAMOORTHY", name: "SITA KRISHNAMOORTHY", dept: "AIR 323" },
    { Image: pics29 , alt: "RAAKESH NATRAJ J", name: "RAAKESH NATRAJ J", dept: "AIR 324" },
    { Image: pics30 , alt: "VIGNESHWARI.V", name: "VIGNESHWARI.V", dept: "AIR 326" },
    { Image: pics31 , alt: "NISHANTH RAO.B", name: "NISHANTH RAO.B", dept: "AIR 338" },
    { Image: pics32 , alt: "VINAYAK. B", name: "VINAYAK. B", dept: "AIR 362" },
    { Image: pics34 , alt: "LAKSHMI PRIYA. K", name: "LAKSHMI PRIYA. K", dept: "AIR 383" },
    { Image: pics35 , alt: "S.VANDANA RAJ", name: "S.VANDANA RAJ", dept: "AIR 402" },
    { Image: pics36 , alt: "DHIVYA L", name: "DHIVYA L", dept: "AIR 403" },
    { Image: pics37 , alt: "LALITHA AMBIGAI", name: "LALITHA AMBIGAI", dept: "AIR 441" },
    { Image: pics38 , alt: "AMIT KUMAR", name: "AMIT KUMAR", dept: "AIR 453" },
    { Image: pics39 , alt: "MEGHAA GUPTA", name: "MEGHAA GUPTA", dept: "AIR 475" },
    { Image: pics40 , alt: "SHEIK ABDUL RAHMAN", name: "SHEIK ABDUL RAHMAN", dept: "AIR 494" },
    { Image: pics41 , alt: "RUPIKA. T", name: "RUPIKA. T", dept: "AIR 519" },
    { Image: pics42 , alt: "RONITA.R", name: "RONITA.R", dept: "AIR 522" },
    { Image: pics43 , alt: "PRIYADHARSHINI", name: "PRIYADHARSHINI", dept: "AIR 534" },
    { Image: pics44 , alt: "ARAVIND. J", name: "ARAVIND. J", dept: "AIR 567" },
    { Image: pics45 , alt: "SUMBE PRASHANT APPASAHEB", name: "SUMBE PRASHANT APPASAHEB", dept: "AIR 578" },
    { Image: pics47 , alt: "ANAND ACHUTHANKUTTY", name: "ANAND ACHUTHANKUTTY", dept: "AIR 588" },
    { Image: pics46 , alt: "RAGASUDHA.R", name: "RAGASUDHA.R", dept: "AIR 599" },
    { Image: pics48 , alt: "ILANGO R", name: "ILANGO R", dept: "AIR 635" },
    { Image: pics49 , alt: "SARAVANAN.V", name: "SARAVANAN.V", dept: "AIR 638" },
    { Image: pics50 , alt: "DHIVYA RUTH.J", name: "DHIVYA RUTH.J", dept: "AIR 667" },
    { Image: pics51 , alt: "SUJITH DAS. S", name: "SUJITH DAS. S", dept: "AIR 679" },
    { Image: pics52 , alt: "SARAVANA VIVEK M", name: "SARAVANA VIVEK M", dept: "AIR 716" },
    { Image: pics53 , alt: "R RAMKUMAR", name: "R RAMKUMAR", dept: "AIR 726" },
    { Image: pics54 , alt: "KARTHICK . N", name: "KARTHICK . N", dept: "AIR 743" },
    { Image: pics55 , alt: "JAISON PRAVEEN KUMAR.L", name: "JAISON PRAVEEN KUMAR.L", dept: "AIR 776" },
    { Image: dummy , alt: "MADHAN KUMAR N", name: "MADHAN KUMAR N", dept: "AIR 785" },
    { Image: pics57 , alt: "SENTHIL PRABHU V", name: "SENTHIL PRABHU V", dept: "AIR 805" },
    { Image: pics58 , alt: "ANUJ. M", name: "ANUJ. M", dept: "AIR 813" },
    { Image: pics59 , alt: "KRISHNA MOORTHY.K", name: "KRISHNA MOORTHY.K", dept: "AIR 818" },
    { Image: pics60 , alt: "ELAMBAHAVATH. K", name: "ELAMBAHAVATH. K", dept: "AIR 823" },
    { Image: pics61 , alt: "SARAVANA KUMARAN. B.S", name: "SARAVANA KUMARAN. B.S", dept: "AIR 828" },
    { Image: pics62 , alt: "MALARKODI R", name: "MALARKODI R", dept: "AIR 836" },
    { Image: pics63 , alt: "PANDIYARAJ. G.V", name: "PANDIYARAJ. G.V", dept: "AIR 853" },
    { Image: pics64 , alt: "VIJAIDEEPAN. P", name: "VIJAIDEEPAN. P", dept: "AIR 876" },
    { Image: pics65 , alt: "DIVYA.M", name: "DIVYA.M", dept: "AIR 881" },
    { Image: pics66 , alt: "M. AROKIYA RAJ", name: "M. AROKIYA RAJ", dept: "AIR 885" },
    { Image: pics67 , alt: "BALAJI. M", name: "BALAJI. M", dept: "AIR 886" },
    { Image: pics68 , alt: "HARISH Y N", name: "HARISH Y N", dept: "AIR 887" },
    { Image: pics69 , alt: "WAZIM MUSTAFA", name: "WAZIM MUSTAFA", dept: "AIR 894" },
    { Image: pics70 , alt: "BRINDHA BOOPATHI", name: "BRINDHA BOOPATHI", dept: "AIR 900" },
    { Image: pics71 , alt: "KIRAN. T.A", name: "KIRAN. T.A", dept: "AIR 70" },
    { Image: pics72 , alt: "SUBARANJANI. S.R", name: "SUBARANJANI. S.R", dept: "AIR 911" },
    { Image: pics73 , alt: "ARUN.K.VIJAYAN", name: "ARUN.K.VIJAYAN", dept: "AIR 919" },
    { Image: pics74 , alt: "MANIKANDAN. A", name: "MANIKANDAN. A", dept: "AIR 924" },
    { Image: pics75 , alt: "RAMARAJAN. K", name: "RAMARAJAN. K", dept: "AIR 930" },
    { Image: pics76 , alt: "VINUTA. M", name: "VINUTA. M", dept: "AIR 943" },
    { Image: pics77 , alt: "ELAMARAN G", name: "ELAMARAN G", dept: "AIR 991" },
    { Image: pics78 , alt: "HARSHANAND. G.A", name: "HARSHANAND. G.A", dept: "AIR 999" },
    { Image: pics79 , alt: "NEERAJ SURENDRAN", name: "NEERAJ SURENDRAN", dept: "AIR 1008" },
    { Image: pics80 , alt: "LEVIN PRABHU", name: "LEVIN PRABHU", dept: "AIR 1011" },
    { Image: pics81 , alt: "DEEPAK. G", name: "DEEPAK. G", dept: "AIR 1020" },
    { Image: pics82 , alt: "ABRAHAM JUDAH CEPHAS A", name: "ABRAHAM JUDAH CEPHAS A", dept: "AIR 1030" },
    { Image: pics83 , alt: "B BRAHMA VIDHYA", name: "B BRAHMA VIDHYA", dept: "AIR 1033" },
    { Image: pics84 , alt: "DINESH.T", name: "DINESH.T", dept: "AIR 1034" },
    { Image: pics85 , alt: "POOVITHA. S", name: "POOVITHA. S", dept: "AIR  1039" },
    { Image: pics86 , alt: "VINOD VIKNESHWARAN", name: "VINOD VIKNESHWARAN", dept: "AIR 1044" },
    { Image: pics87 , alt: "SUJITH. K", name: "SUJITH. K", dept: "AIR 1045" },
    { Image: pics88 , alt: "VINOD .C", name: "VINOD .C", dept: "AIR 1046" },
    { Image: pics89 , alt: "AMIT KUMAR SHAHANI", name: "AMIT KUMAR SHAHANI", dept: "AIR 1082" },
    { Image: dummy , alt: "PARTHIBAN.S", name: "PARTHIBAN.S", dept: "AIR 1084" },
    { Image: pics91 , alt: "VIJAYAKUMAR. S", name: "VIJAYAKUMAR. S", dept: "AIR 1090" },
    { Image: pics92 , alt: "GOWTHAMI BALASHRI. K", name: "GOWTHAMI BALASHRI. K", dept: "AIR 1091" },
    { Image: pics93 , alt: "K SUGIRTHA", name: "K SUGIRTHA", dept: "AIR 1105" },
    { Image: pics94 , alt: "UMESH. S", name: "UMESH. S", dept: "AIR 1107" },
    { Image: pics95 , alt: "SATHIYA SEELAN. R", name: "SATHIYA SEELAN. R", dept: "AIR 1108" },
    { Image: pics96 , alt: "P DEEPAK", name: "P DEEPAK", dept: "AIR 1110" },
    { Image: dummy , alt: "ANAND. K", name: "ANAND. K", dept: "AIR  1140" },
    { Image: pics98 , alt: "MOHAMED ASHRAF. J.S", name: "MOHAMED ASHRAF. J.S", dept: "AIR 1149" },
    { Image: pics99 , alt: "ARUN SRINIVAS P", name: "ARUN SRINIVAS P", dept: "AIR 1159" },
    { Image: pics100, alt: "SATHISH CHANDRA PAUL", name: "SATHISH CHANDRA PAUL", dept: "AIR 1169" },
    { Image: pics101, alt: "VIJAYA ANAND M", name: "VIJAYA ANAND M", dept: "AIR 1125" },
    { Image: pics102, alt: "SHIVENDRA KUMAR MISHRA", name: "SHIVENDRA KUMAR MISHRA", dept: "AIR 1122" }
]

const resultimages16 = [
    { Image: picss1 , alt: "PREETHA S.M.", name: "PREETHA S.M.", dept: "AIR 8" },
    { Image: picss2 , alt: "RUTHREN. P", name: "RUTHREN. P", dept: "AIR 19" },
    { Image: picss3 , alt: "RAGA SUDHA. R", name: "RAGA SUDHA. R", dept: "AIR 27" },
    { Image: picss4 , alt: "M.V.G. KANNAN", name: "M.V.G. KANNAN", dept: "AIR 28" },
    { Image: picss5 , alt: "ANU P JAMES", name: "ANU P JAMES", dept: "AIR 37" },
    { Image: picss6 , alt: "VIKRANTH RAJA. V", name: "VIKRANTH RAJA. V", dept: "AIR 40" },
    { Image: picss7 , alt: "HARISH. Y.N", name: "HARISH. Y.N", dept: "AIR 44" },
    { Image: picss8 , alt: "GOWTHAM. S", name: "GOWTHAM. S", dept: "AIR 46" },
    { Image: picss9 , alt: "THENMOZHI. V", name: "THENMOZHI. V", dept: "AIR 58" },
    { Image: picss10, alt: "HARISH. S", name: "HARISH. S", dept: "AIR 62" },
    { Image: dummy , alt: "MADHAVA RAJ. G.R", name: "MADHAVA RAJ. G.R", dept: "AIR 63" },
    { Image: picss12, alt: "GANESH. N", name: "GANESH. N", dept: "AIR 66" },
    { Image: picss13, alt: "SUJITH DAS.", name: "SUJITH DAS.", dept: "AIR 77" }
]

const resultimages17 = [
    { Image: picrr1 ,  alt: "AVI PRASAD", name: "AVI PRASAD", dept: "AIR 13" },
    { Image: picrr2 ,  alt: "JEYASEELAN V.P", name: "JEYASEELAN V.P", dept: "AIR 45" },
    { Image: picrr3 ,  alt: "KARTHIKEYAN K.P", name: "KARTHIKEYAN K.P", dept: "AIR 69" },
    { Image: picrr4 ,  alt: "DIVYA PRABHU G R J", name: "DIVYA PRABHU G R J", dept: "AIR 82" },
    { Image: picrr5 ,  alt: "SUBHA KALYAN", name: "SUBHA KALYAN", dept: "AIR 119" },
    { Image: picrr6 ,  alt: "SELVANAGARATHINAM S", name: "SELVANAGARATHINAM S", dept: "AIR 129" },
    { Image: picrr7 ,  alt: "AKTA JAIN B", name: "AKTA JAIN B", dept: "AIR 136" },
    { Image: picrr8 ,  alt: "GAUTHAM V P", name: "GAUTHAM V P", dept: "AIR 138" },
    { Image: dummy ,  alt: "KARTHIK E", name: "KARTHIK E", dept: "AIR 154" },
    { Image: picrr9 ,  alt: "RAJARSHI DASGUPTA", name: "RAJARSHI DASGUPTA", dept: "AIR 169" },
    { Image: dummy ,  alt: "MANOJ KUMAR", name: "MANOJ KUMAR", dept: "AIR 183" },
    { Image: picrr10 , alt: "AADHITHYA R", name: "AADHITHYA R", dept: "AIR 197" },
    { Image: dummy ,  alt: "ANKIT MITTAL", name: "ANKIT MITTAL", dept: "AIR 198" },
    { Image: picrr11 , alt: "CHANDRASEKAR S", name: "CHANDRASEKAR S", dept: "AIR 220" },
    { Image: picrr12 , alt: "PREM KUMAR V R", name: "PREM KUMAR V R", dept: "AIR 227" },
    { Image: dummy ,  alt: "ARVIND V", name: "ARVIND V", dept: "AIR 246" },
    { Image: picrr13 , alt: "BENO ZEPHINE N L", name: "BENO ZEPHINE N L", dept: "AIR 343" },
    { Image: picrr14 , alt: "PRADEEP KUMAR M", name: "PRADEEP KUMAR M", dept: "AIR 375" },
    { Image: picrr15 , alt: "GAYATHRI CHANDRA MENON", name: "GAYATHRI CHANDRA MENON", dept: "AIR 415" },
    { Image: picrr16 , alt: "ARAVIND VIVEKANANDAN", name: "ARAVIND VIVEKANANDAN", dept: "AIR 438" },
    { Image: picrr17 , alt: "ARUN K", name: "ARUN K", dept: "AIR 457" },
    { Image: picrr18 , alt: "KIRUTHIGA R", name: "KIRUTHIGA R", dept: "AIR 483" },
    { Image: picrr19 , alt: "BHASKAR KALLURU", name: "BHASKAR KALLURU", dept: "AIR 548" },
    { Image: dummy ,  alt: "VANDANA RAJ S", name: "VANDANA RAJ S", dept: "AIR 551" },
    { Image: picrr20 , alt: "POONGUZHALI G", name: "POONGUZHALI G", dept: "AIR 558" },
    { Image: picrr21 , alt: "ANURADHA S", name: "ANURADHA S", dept: "AIR 571" },
    { Image: dummy ,  alt: "STALIN B", name: "STALIN B", dept: "AIR 572" },
    { Image: picrr22 , alt: "FARIYA EJAZ", name: "FARIYA EJAZ", dept: "AIR 574" },
    { Image: picrr23 , alt: "HARIETHA", name: "HARIETHA", dept: "AIR 611" },
    { Image: picrr24 , alt: "PRIYANKA B", name: "PRIYANKA B", dept: "AIR 642" },
    { Image: dummy ,  alt: "KALADI HRUSHIKESH REDDY", name: "KALADI HRUSHIKESH REDDY", dept: "AIR 650" },
    { Image: picrr25 , alt: "SAKTHYA KRISHNAN K P", name: "SAKTHYA KRISHNAN K P", dept: "AIR 652" },
    { Image: picrr26 , alt: "SUGUNA SINGH", name: "SUGUNA SINGH", dept: "AIR 680" },
    { Image: picrr27 , alt: "KUMARAN R", name: "KUMARAN R", dept: "AIR 689" },
    { Image: picrr28 , alt: "DEEPAK G", name: "DEEPAK G", dept: "AIR 698" },
    { Image: picrr29 , alt: "DHIVYA RUTH J", name: "DHIVYA RUTH J", dept: "AIR 701" },
    { Image: picrr30 , alt: "ADHAVAN B", name: "ADHAVAN B", dept: "AIR 716" },
    { Image: picrr31 , alt: "SARAVANA KUMAR K", name: "SARAVANA KUMAR K", dept: "AIR 722" },
    { Image: picrr32 , alt: "MALARKODI R", name: "MALARKODI R", dept: "AIR 725" },
    { Image: dummy ,  alt: "JEYANTH MALAIYANDI", name: "JEYANTH MALAIYANDI", dept: "AIR 726" },
    { Image: picrr33 , alt: "ABHINAYA N", name: "ABHINAYA N", dept: "AIR 733" },
    { Image: picrr34 , alt: "CHARUSREE T", name: "CHARUSREE T", dept: "AIR 749" },
    { Image: picrr35 , alt: "SHARMILA K", name: "SHARMILA K", dept: "AIR 758" },
    { Image: picrr36 , alt: "SURESH KUMAR S", name: "SURESH KUMAR S", dept: "AIR 787" },
    { Image: dummy ,  alt: "KANNAN G", name: "KANNAN G", dept: "AIR 834" },
    { Image: picrr37 , alt: "VASUDEVAN M", name: "VASUDEVAN M", dept: "AIR 843" },
    { Image: picrr38 , alt: "MANOJ N", name: "MANOJ N", dept: "AIR 853" },
    { Image: picrr39 , alt: "KIRAN T A", name: "KIRAN T A", dept: "AIR 854" },
    { Image: picrr40 , alt: "MAHESH YADAV", name: "MAHESH YADAV", dept: "AIR 856" },
    { Image: dummy ,  alt: "SATHISH KUMAR M C", name: "SATHISH KUMAR M C", dept: "AIR 860" },
    { Image: picrr41 , alt: "MANOJ PRAKASH S", name: "MANOJ PRAKASH S", dept: "AIR 861" },
    { Image: picrr42 , alt: "THANGABALAN SWAMINATHAN", name: "THANGABALAN SWAMINATHAN", dept: "AIR 891" },
    { Image: picrr43 , alt: "KARTHICK N", name: "KARTHICK N", dept: "AIR 894" },
    { Image: picrr44 , alt: "LAKSHMI PRIYA K", name: "LAKSHMI PRIYA K", dept: "AIR 902" },
    { Image: picrr45 , alt: "VISHNU CHANDRAN B", name: "VISHNU CHANDRAN B", dept: "AIR 903" },
    { Image: dummy ,  alt: "CHANDRAM DANDAGALA", name: "CHANDRAM DANDAGALA", dept: "AIR 906" },
    { Image: picrr46 , alt: "SAI KRISHNA PRASAD G P", name: "SAI KRISHNA PRASAD G P", dept: "AIR 907" },
    { Image: picrr47 , alt: "SOUNDRA PANDIAN P K", name: "SOUNDRA PANDIAN P K", dept: "AIR 912" },
    { Image: picrr48 , alt: "PRASAD K", name: "PRASAD K", dept: "AIR 913" },
    { Image: dummy ,  alt: "VENKATA PRAVEEN POGIRI", name: "VENKATA PRAVEEN POGIRI", dept: "AIR 921" },
    { Image: picrr49 , alt: "BABU ABDUL KHADEER", name: "BABU ABDUL KHADEER", dept: "AIR 929" },
    { Image: picrr50 , alt: "NEERAJ SURENDRAN", name: "NEERAJ SURENDRAN", dept: "AIR 943" },
    { Image: picrr51 , alt: "DHIVYA L", name: "DHIVYA L", dept: "AIR 953" },
    { Image: picrr52 , alt: "AMBE M", name: "AMBE M", dept: "AIR 980" },
    { Image: picrr53 , alt: "DINESH T", name: "DINESH T", dept: "AIR 987" },
    { Image: picrr54 , alt: "SARANYA C", name: "SARANYA C", dept: "AIR 991" },
    { Image: picrr55 , alt: "JAI ARVIND G", name: "JAI ARVIND G", dept: "AIR 1011" },
    { Image: picrr56 , alt: "VIJAY S", name: "VIJAY S", dept: "AIR 1024" },
    { Image: dummy ,  alt: "RAVI JARPULA", name: "RAVI JARPULA", dept: "AIR 1029" },
    { Image: picrr57 , alt: "MOHEMED ASHRAF J S", name: "MOHEMED ASHRAF J S", dept: "AIR 1032" },
    { Image: picrr58 , alt: "VISHAL SAGAR", name: "VISHAL SAGAR", dept: "AIR 1040" },
    { Image: picrr59 , alt: "DIVYA D", name: "DIVYA D", dept: "AIR 1072" },
    { Image: dummy ,  alt: "NIPPU NARESH M", name: "NIPPU NARESH M", dept: "AIR 1083" }
]

const resultimages18 = [
    { Image: picaa1 ,  alt: "VP.Gautham", name: "VP.Gautham", dept: "AIR 3" },
    { Image: picaa2 ,  alt: "K.kalpana", name: "K.kalpana", dept: "AIR 9" },
    { Image: picaa3 ,  alt: "T.Charusree", name: "T.Charusree", dept: "AIR 14" },
    { Image: picaa4 ,  alt: "R.Malarkodi", name: "R.Malarkodi", dept: "AIR 24" },
    { Image: picaa5 ,  alt: "S.Sundar", name: "S.Sundar", dept: "AIR 33" },
    { Image: picaa6 ,  alt: "P.Poornima", name: "P.Poornima", dept: "AIR 41" },
    { Image: picaa7 ,  alt: "S.Rajthilak", name: "S.Rajthilak", dept: "AIR 44" },
    { Image: picaa8 ,  alt: "R.U.Vidhyasagari", name: "R.U.Vidhyasagari", dept: "AIR 52" },
    { Image: picz1,  alt: "Vikas Kumar Ujjwal", name: "Vikas Kumar Ujjwal", dept: "AIR 55" },
    { Image: picaa10 , alt: "V.Senthilprabu", name: "V.Senthilprabu", dept: "AIR 56" },
    { Image: picaa11 , alt: "M.Sivarambabu", name: "M.Sivarambabu", dept: "AIR 61" },
    { Image: picaa9 , alt: "P.M.Aravind", name: "P.M.Aravind", dept: "AIR 63" },
    { Image: picaa13 , alt: "K.Krishna Moorthi", name: "K.Krishna Moorthi", dept: "AIR 68" },
    { Image: picaa12 , alt: "M.Rajkumar", name: "M.Rajkumar", dept: "AIR 69" },
    { Image: picaa15 , alt: "T.Dinesh", name: "T.Dinesh", dept: "AIR 77" },
    { Image: picaa14 , alt: "Laxman Ranjeet Nayak", name: "Laxman Ranjeet Nayak", dept: "AIR 78" }
]

const resultimages19 = [
    { Image: picb1 ,  alt: "A.Arun Thamburaj", name: "A.Arun Thamburaj", dept: "AIR 6" },
    { Image: picb2 ,  alt: "S.Vineeth", name: "S.Vineeth", dept: "AIR 56" },
    { Image: picb3 ,  alt: "Gopala Krishnan", name: "Gopala Krishnan", dept: "AIR 90" },
    { Image: picb4 ,  alt: "Gangadharan", name: "Gangadharan", dept: "AIR 91" },
    { Image: picb5 ,  alt: "B.Saravanan", name: "B.Saravanan", dept: "AIR 100" },
    { Image: picb6 ,  alt: "Bharani Kumar", name: "Bharani Kumar", dept: "AIR 109" },
    { Image: picb7 ,  alt: "kesavan", name: "kesavan", dept: "AIR 111" },
    { Image: picb8 ,  alt: "Harishankar Panikkar", name: "Harishankar Panikkar", dept: "AIR 116" },
    { Image: picb9 ,  alt: "Ramamurthy", name: "Ramamurthy", dept: "AIR 118" },
    { Image: picb10 , alt: "S.Sathish Kumar", name: "S.Sathish Kumar", dept: "AIR 137" },
    { Image: picb11 , alt: "Sarvesh", name: "Sarvesh", dept: "AIR 149" },
    { Image: picb12 , alt: "Frank Noble", name: "Frank Noble", dept: "AIR 157" },
    { Image: picb13 , alt: "Manickaraj", name: "Manickaraj", dept: "AIR 187" },
    { Image: dummy , alt: "R.Uma Mageshwari", name: "R.Uma Mageshwari", dept: "AIR 202" },
    { Image: picb14 , alt: "T.Balasubramaniam", name: "T.Balasubramaniam", dept: "AIR 203" },
    { Image: picb15 , alt: "Ram Kumar", name: "Ram Kumar", dept: "AIR 209" },
    { Image: picb16 , alt: "Amrith", name: "Amrith", dept: "AIR 210" },
    { Image: picb17 , alt: "Vishnu Warrior", name: "Vishnu Warrior", dept: "AIR 221" },
    { Image: picb18 , alt: "A.S.Dinesh Kumar", name: "A.S.Dinesh Kumar", dept: "AIR 251" },
    { Image: picb19 , alt: "Krishna Kumar", name: "Krishna Kumar", dept: "AIR 252" },
    { Image: picb20 , alt: "B.Ashwin", name: "B.Ashwin", dept: "AIR 264" },
    { Image: picb21 , alt: "Anil Sashidaran", name: "Anil Sashidaran", dept: "AIR 284" },
    { Image: picb22 , alt: "Neethu", name: "Neethu", dept: "AIR 307" },
    { Image: picb23 , alt: "Vikraman", name: "Vikraman", dept: "AIR 311" },
    { Image: picb24 , alt: "Suresh Kumar", name: "Suresh Kumar", dept: "AIR 343" },
    { Image: picb25 , alt: "Adithya Negi", name: "Adithya Negi", dept: "AIR 387" },
    { Image: picb26 , alt: "Dr.Hari Balaji", name: "Dr.Hari Balaji", dept: "AIR 391" },
    { Image: picb27 , alt: "A.Manoj Kumar", name: "A.Manoj Kumar", dept: "AIR 437" },
    { Image: picb28 , alt: "Bhuvaneshwari", name: "Bhuvaneshwari", dept: "AIR 447" },
    { Image: picb29 , alt: "Gaurav Kumar Jain", name: "Gaurav Kumar Jain", dept: "AIR 467" },
    { Image: picb30 , alt: "Karthick Raj", name: "Karthick Raj", dept: "AIR 496" },
    { Image: picb31 , alt: "Jayaseelan", name: "Jayaseelan", dept: "AIR 602" },
    { Image: picb32 , alt: "Surekh Nathen", name: "Surekh Nathen", dept: "AIR 614" },
    { Image: picb33 , alt: "T.Bhoopalan", name: "T.Bhoopalan", dept: "AIR 624" },
    { Image: picb34 , alt: "Muruga Raj", name: "Muruga Raj", dept: "AIR 644" },
    { Image: picb35 , alt: "Ram Babu", name: "Ram Babu", dept: "AIR 658" },
    { Image: dummy , alt: "G.Sugna Singh", name: "G.Sugna Singh", dept: "AIR 682" },
    { Image: picb36 , alt: "Deeptha", name: "Deeptha", dept: "AIR 705" },
    { Image: picb37 , alt: "Karl Marx", name: "Karl Marx", dept: "AIR 741" },
    { Image: picb38 , alt: "S.Mani Kandan", name: "S.Mani Kandan", dept: "AIR 759" },
    { Image: picb39 , alt: "N.Manoj", name: "N.Manoj", dept: "AIR 771" },
    { Image: picb40 , alt: "Ram Jeyanth", name: "Ram Jeyanth", dept: "AIR 776" },
    { Image: picb41 , alt: "Tameem Ansariya", name: "Tameem Ansariya", dept: "AIR 801" },
    { Image: picb42 , alt: "Renuka", name: "Renuka", dept: "AIR 803" },
    { Image: picb43 , alt: "Arun Prasath", name: "Arun Prasath", dept: "AIR 814" },
    { Image: picb44 , alt: "Abinaya Nishantini", name: "Abinaya Nishantini", dept: "AIR 817" },
    { Image: picb45 , alt: "Sudhakaran", name: "Sudhakaran", dept: "AIR 818" },
    { Image: picb46 , alt: "M.Anushya", name: "M.Anushya", dept: "AIR 889" },
    { Image: picb47 , alt: "M.Bharath Kumar", name: "M.Bharath Kumar", dept: "AIR 926" },
    { Image: picb48 , alt: "Sri Balaji", name: "Sri Balaji", dept: "AIR 945" },
    { Image: picb49 , alt: "S.Vijay", name: "S.Vijay", dept: "AIR 966" }
]

const resultimages20 = [
    { Image: picc1,  alt: "Neeraj Kumar Singh", name: "Neeraj Kumar Singh", dept: "AIR 11" },
    { Image: picc2,  alt: "Sunderesh Babu", name: "Sunderesh Babu", dept: "AIR 38" },
    { Image: picc3,  alt: "Rama Chandran R", name: "Rama Chandran R", dept: "AIR 115" },
    { Image: picc4,  alt: "Prasanna Venkatesh V", name: "Prasanna Venkatesh V", dept: "AIR 123" },
    { Image: picc5,  alt: "Aparna G", name: "Aparna G", dept: "AIR 129" },
    { Image: dummy,  alt: "R V Karnan", name: "R V Karnan", dept: "AIR 158" },
    { Image: picc7,  alt: "Rohit Malpani", name: "Rohit Malpani", dept: "AIR 192" },
    { Image: picc8,  alt: "Nagalakshmi S", name: "Nagalakshmi S", dept: "AIR 231" },
    { Image: picc9,  alt: "Rohini Priyadharsini P", name: "Rohini Priyadharsini P", dept: "AIR 243" },
    { Image: picc10,  alt: "Kalaiselvan C", name: "Kalaiselvan C", dept: "AIR 249" },
    { Image: picc11 , alt: "Arun SakthiKumar P", name: "Arun SakthiKumar P", dept: "AIR 265" },
    { Image: picc12 , alt: "Deeptha MS", name: "Deeptha MS", dept: "AIR 269" },
    { Image: dummy , alt: "Rocheus Sukanya J", name: "Rocheus Sukanya J", dept: "AIR 286" },
    { Image: dummy , alt: "Monica R", name: "Monica R", dept: "AIR 298" },
    { Image: picc13 , alt: "Bhuvaneshwari J", name: "Bhuvaneshwari J", dept: "AIR 340" },
    { Image: dummy , alt: "Dinesh Kumar A", name: "Dinesh Kumar A", dept: "AIR 359" },
    { Image: picc14 , alt: "Bhaaskaran R", name: "Bhaaskaran R", dept: "AIR 381" },
    { Image: dummy , alt: "Anupama", name: "Anupama", dept: "AIR 383" },
    { Image: picc15 , alt: "Thavaseelan K", name: "Thavaseelan K", dept: "AIR 439" },
    { Image: picc16 , alt: "SasiKumar K", name: "SasiKumar K", dept: "AIR 440" },
    { Image: dummy , alt: "Mercy J", name: "Mercy J", dept: "AIR 465" },
    { Image: picc17 , alt: "Sreejith T", name: "Sreejith T", dept: "AIR 506" },
    { Image: dummy , alt: "Raguram Rajan A", name: "Raguram Rajan A", dept: "AIR 512" },
    { Image: picc18 , alt: "Anand Bantia", name: "Anand Bantia", dept: "AIR 514" },
    { Image: picc19 , alt: "Boobalan T", name: "Boobalan T", dept: "AIR 552" },
    { Image: picc20 , alt: "Jhancy Elizabeth Rani L", name: "Jhancy Elizabeth Rani L", dept: "AIR 578" },
    { Image: dummy , alt: "Vignesh S", name: "Vignesh S", dept: "AIR 583" },
    { Image: picc21 , alt: "Mahendravarmaa R A", name: "Mahendravarmaa R A", dept: "AIR 623" },
    { Image: picc22 , alt: "Benjamin Karunakaran", name: "Benjamin Karunakaran", dept: "AIR 632" },
    { Image: picc23 , alt: "Amrit SP", name: "Amrit SP", dept: "AIR 669" },
    { Image: picc24 , alt: "Manivelan K", name: "Manivelan K", dept: "AIR 696" },
    { Image: dummy , alt: "Chandram Dandagala", name: "Chandram Dandagala", dept: "AIR 714" },
    { Image: picc25 , alt: "Sudhaharan C", name: "Sudhaharan C", dept: "AIR 728" },
    { Image: picc26 , alt: "Dr.S.Sathish Kumar", name: "Dr.S.Sathish Kumar", dept: "AIR 751" },
    { Image: picc27 , alt: "Ponniyin Selvan M", name: "Ponniyin Selvan M", dept: "AIR 860" },
    { Image: picc28 , alt: "Kannan c", name: "Kannan c", dept: "AIR 909" }
]

const resultimages21 = [
    { Image: picd1 ,  alt: "Abhiram G Sankar", name: "Abhiram G Sankar", dept: "AIR 4" },
    { Image: picd2 ,  alt: "Hari Narayanan", name: "Hari Narayanan", dept: "AIR 27" },
    { Image: picd3 ,  alt: "Mirmohamad Ali", name: "Mirmohamad Ali", dept: "AIR 59" },
    { Image: picd4 ,  alt: "Aravind", name: "Aravind", dept: "AIR 88" },
    { Image: picd5 ,  alt: "Ajay Koushik", name: "Ajay Koushik", dept: "AIR 107" },
    { Image: picd6 ,  alt: "Kuldeep Jain", name: "Kuldeep Jain", dept: "AIR 192" },
    { Image: picd7 ,  alt: "Thiyagarajan SM", name: "Thiyagarajan SM", dept: "AIR 197" },
    { Image: picd8 ,  alt: "Dr. Raja", name: "Dr. Raja", dept: "AIR 239" },
    { Image: picd9 ,  alt: "Ram kumar", name: "Ram kumar", dept: "AIR 255" },
    { Image: picd10 , alt: "Arun Prasath", name: "Arun Prasath", dept: "AIR 287" },
    { Image: picd11 , alt: "Karthick K", name: "Karthick K", dept: "AIR 314" },
    { Image: picd12 , alt: "Sridhar", name: "Sridhar", dept: "AIR 330" },
    { Image: picd13 , alt: "UmaShankar", name: "UmaShankar", dept: "AIR 369" },
    { Image: picd14 , alt: "Ajitha", name: "Ajitha", dept: "AIR 397" },
    { Image: picd15 , alt: "Sankar Pandi", name: "Sankar Pandi", dept: "PH Rank 439" },
    { Image: picd16 , alt: "Karthikeyan", name: "Karthikeyan", dept: "AIR 501" },
    { Image: picd17 , alt: "Narain", name: "Narain", dept: "AIR 514" },
    { Image: picd18 , alt: "Srivijay", name: "Srivijay", dept: "AIR 540" },
    { Image: picd19 , alt: "Karthick", name: "Karthick", dept: "AIR 566" },
    { Image: picd20 , alt: "Ajay", name: "Ajay", dept: "AIR 574" },
    { Image: picd21 , alt: "Elancheziyan", name: "Elancheziyan", dept: "AIR 576" },
    { Image: picd22 , alt: "Senthilkumar", name: "Senthilkumar", dept: "AIR 629" },
    { Image: picd23 , alt: "Sasi Mohan", name: "Sasi Mohan", dept: "AIR 634" },
    { Image: picd24 , alt: "Arivazhagan", name: "Arivazhagan", dept: "AIR 661" },
    { Image: picd25 , alt: "Govindaraj", name: "Govindaraj", dept: "AIR 667" },
    { Image: picd26 , alt: "Sangeetha Nehru", name: "Sangeetha Nehru", dept: "AIR 697" },
    { Image: picd27 , alt: "Hemalatha", name: "Hemalatha", dept: "AIR 709" },
    { Image: picd28 , alt: "Shiva", name: "Shiva", dept: "AIR 726" },
    { Image: picd29 , alt: "Sri Balaji", name: "Sri Balaji", dept: "AIR 751" },
    { Image: picd30 , alt: "Manmohan", name: "Manmohan", dept: "AIR 754" },
    { Image: picd31 , alt: "Arunprasad", name: "Arunprasad", dept: "AIR 774" },
    { Image: picd32 , alt: "Sankar Ganesh", name: "Sankar Ganesh", dept: "AIR 779" },
    { Image: picd33 , alt: "Manickam", name: "Manickam", dept: "AIR 785" },
    { Image: picd34 , alt: "Pradeep", name: "Pradeep", dept: "AIR 798" },
    { Image: picd35 , alt: "Saravanakumar", name: "Saravanakumar", dept: "AIR 815" },
    { Image: picd36 , alt: "Saravanakumar", name: "Saravanakumar", dept: "AIR 831" },
    { Image: picd37 , alt: "Amrith", name: "Amrith", dept: "AIR 852" },
    { Image: picd38 , alt: "Varlaxmi", name: "Varlaxmi", dept: "AIR 917" }
]

const resultimages22 = [
    { Image: pice1 ,  alt: "SIVAKUMAR. K.B.", name: "SIVAKUMAR. K.B.", dept: "AIR 38" },
    { Image: pice2 ,  alt: "NIVAS.J", name: "NIVAS.J", dept: "AIR 45" },
    { Image: pice3 ,  alt: "VIKRAMAN.V", name: "VIKRAMAN.V", dept: "AIR 84" },
    { Image: pice4 ,  alt: "VENKATESHKUMAR.R", name: "VENKATESHKUMAR.R", dept: "AIR 111" },
    { Image: pice5 ,  alt: "RAMKUMAR.C", name: "RAMKUMAR.C", dept: "AIR 130" },
    { Image: pice6 ,  alt: "DR.D.BRINDA", name: "DR.D.BRINDA", dept: "AIR 152" },
    { Image: pice7 ,  alt: "VIMALA", name: "VIMALA", dept: "AIR 162" },
    { Image: pice8 ,  alt: "NITHYA.V", name: "NITHYA.V", dept: "AIR 180" },
    { Image: dummy,  alt: "RAGURAM.K", name: "RAGURAM.K", dept: "AIR 275" },
    { Image: pice9 ,  alt: "KARTHICK MANICKAM. M", name: "KARTHICK MANICKAM. M", dept: "AIR 280" },
    { Image: pice10 , alt: "ELANCHEZHIAN.J", name: "ELANCHEZHIAN.J", dept: "AIR 297" },
    { Image: pice11 , alt: "VINOTHKANNAN", name: "VINOTHKANNAN", dept: "AIR 299" },
    { Image: pice12 , alt: "S.M.THIYAGARAJAN", name: "S.M.THIYAGARAJAN", dept: "AIR 304" },
    { Image: pice13 , alt: "HARIPRASATH.S", name: "HARIPRASATH.S", dept: "AIR 305" },
    { Image: dummy , alt: "RAJKUMAR.M", name: "RAJKUMAR.M", dept: "AIR 306" },
    { Image: dummy , alt: "RIDHIMA VASISHT", name: "RIDHIMA VASISHT", dept: "AIR 313" },
    { Image: dummy , alt: "SELVANAGARATHINAM", name: "SELVANAGARATHINAM", dept: "AIR 380" },
    { Image: pice14 , alt: "R DIVAKAR", name: "R DIVAKAR", dept: "AIR 383" },
    { Image: pice15 , alt: "MANICKA RAJ P", name: "MANICKA RAJ P", dept: "AIR 389" },
    { Image: pice16 , alt: "M RANI KANCHANA", name: "M RANI KANCHANA", dept: "AIR 434" },
    { Image: pice17 , alt: "K.S ILLAYARAJA", name: "K.S ILLAYARAJA", dept: "AIR 457" },
    { Image: dummy , alt: "VAMSHADHARA V K", name: "VAMSHADHARA V K", dept: "AIR 460" },
    { Image: pice18 , alt: "RAGAPRIYA.R", name: "RAGAPRIYA.R", dept: "AIR 477" },
    { Image: pice19 , alt: "SANKAR GANESH", name: "SANKAR GANESH", dept: "AIR 483" },
    { Image: dummy , alt: "SENTHIL", name: "SENTHIL", dept: "AIR 504" },
    { Image: pice20 , alt: "DR.KARTHIKEYAN", name: "DR.KARTHIKEYAN", dept: "AIR 539" },
    { Image: pice21 , alt: "AJAYKOUSHIK", name: "AJAYKOUSHIK", dept: "AIR 558" },
    { Image: pice22 , alt: "ARUNPRASAD S", name: "ARUNPRASAD S", dept: "AIR 567" },
    { Image: pice23 , alt: "NALINI SOFIA", name: "NALINI SOFIA", dept: "AIR 574" },
    { Image: pice24 , alt: "DAYANAND", name: "DAYANAND", dept: "AIR 579" },
    { Image: pice25 , alt: "RANJITH", name: "RANJITH", dept: "AIR 578" },
    { Image: pice26 , alt: "O.M.REENA", name: "O.M.REENA", dept: "AIR 593" },
    { Image: pice27 , alt: "GOPALAKRISHNAN", name: "GOPALAKRISHNAN", dept: "AIR 604" },
    { Image: pice45 , alt: "ROHANRAJ", name: "ROHANRAJ", dept: "AIR 613" },
    { Image: dummy , alt: "SABHARI RAJKUMAR", name: "SABHARI RAJKUMAR", dept: "AIR 637" },
    { Image: dummy , alt: "RAMAMOORTHY", name: "RAMAMOORTHY", dept: "AIR 640" },
    { Image: pice28 , alt: "DR.PERIYANNAN", name: "DR.PERIYANNAN", dept: "AIR 642" },
    { Image: pice29 , alt: "POONKODI", name: "POONKODI", dept: "AIR 652" },
    { Image: pice30 , alt: "KAVITHA", name: "KAVITHA", dept: "AIR 653" },
    { Image: pice31 , alt: "P.Sridharan", name: "P.Sridharan", dept: "AIR 658" },
    { Image: pice32 , alt: "THANASEKARAN", name: "THANASEKARAN", dept: "AIR 675" },
    { Image: pice33 , alt: "DINESHKUMAR A.S", name: "DINESHKUMAR A.S", dept: "AIR 680" },
    { Image: pice34 , alt: "VARSHINI ARUN", name: "VARSHINI ARUN", dept: "AIR 712" },
    { Image: pice35 , alt: "UMAMAHESHWARI", name: "UMAMAHESHWARI", dept: "AIR 723" },
    { Image: pice36 , alt: "ARVIND V.S", name: "ARVIND V.S", dept: "AIR 725" },
    { Image: pice37 , alt: "BHOLE AMIT", name: "BHOLE AMIT", dept: "AIR 743" },
    { Image: pice38 , alt: "KARL MARX", name: "KARL MARX", dept: "AIR 750" },
    { Image: pice39 , alt: "MOHAN GOPU", name: "MOHAN GOPU", dept: "AIR 774" },
    { Image: pice40 , alt: "SAMAYA MURALI", name: "SAMAYA MURALI", dept: "AIR 786" },
    { Image: pice41 , alt: "ANAND .R", name: "ANAND .R", dept: "AIR 804" },
    { Image: pice42 , alt: "SASIMOHAN", name: "SASIMOHAN", dept: "AIR 811" },
    { Image: pice43 , alt: "KANNAN.C", name: "KANNAN.C", dept: "AIR 867" },
    { Image: pice44 , alt: "SUNDARARAJAN", name: "SUNDARARAJAN", dept: "AIR 875" }
]

const resultimages23 = [
    { Image: dummy , alt: "Sowmiya", name: "Sowmiya", dept: "AIR 11" },
    { Image: dummy , alt: "Supraja", name: "Supraja", dept: "AIR 95" },
    { Image: picf7 ,  alt: "Praveena", name: "Praveena", dept: "AIR 102" },
    { Image: dummy , alt: "Subbulakshmi", name: "Subbulakshmi", dept: "AIR 147" },
    { Image: picf5 ,  alt: "Muthukumar. A", name: "Muthukumar. A", dept: "AIR 168" },
    { Image: dummy , alt: "Vijayakumar. C", name: "Vijayakumar. C", dept: "AIR 211" },
    { Image: dummy , alt: "Nirmaladevi", name: "Nirmaladevi", dept: "AIR 276" },
    { Image: dummy , alt: "Dineshkumar A.S.", name: "Dineshkumar A.S.", dept: "AIR 296" },
    { Image: picf9 ,  alt: "Sahtya sundarm", name: "Sahtya sundarm", dept: "AIR 315" },
    { Image: dummy , alt: "Venkateshkumar", name: "Venkateshkumar", dept: "AIR 344" },
    { Image: picf4 ,  alt: "Muniraj", name: "Muniraj", dept: "AIR 348" },
    { Image: dummy , alt: "Karthikeyan.M", name: "Karthikeyan.M", dept: "AIR 361" },
    { Image: dummy , alt: "Hemalatha", name: "Hemalatha", dept: "AIR 385" },
    { Image: dummy , alt: "Venkateshkumar", name: "Venkateshkumar", dept: "AIR 344" },
    { Image: dummy , alt: "Dinesh.P", name: "Dinesh.P", dept: "AIR 345" },
    { Image: dummy , alt: "Vamshadhara", name: "Vamshadhara", dept: "AIR 433" },
    { Image: dummy , alt: "Kannan Narayanan", name: "Kannan Narayanan", dept: "AIR 442" },
    { Image: dummy , alt: "Suriya Rao", name: "Suriya Rao", dept: "AIR 456" },
    { Image: dummy , alt: "Vimalraj. P", name: "Vimalraj. P", dept: "AIR 478" },
    { Image: picf8 ,  alt: "Ramkumar. N", name: "Ramkumar. N", dept: "AIR 490" },
    { Image: picf10 , alt: "Sibichakkaravarthi", name: "Sibichakkaravarthi", dept: "AIR 518" },
    { Image: dummy , alt: "Muthukumar", name: "Muthukumar", dept: "AIR 593" },
    { Image: dummy , alt: "Sherin J.I", name: "Sherin J.I", dept: "AIR 601" },
    { Image: picf12 , alt: "Tamilselvan", name: "Tamilselvan", dept: "AIR 605" },
    { Image: dummy , alt: "Arivazhagan", name: "Arivazhagan", dept: "AIR 631" },
    { Image: dummy , alt: "Varshini Arun", name: "Varshini Arun", dept: "AIR 634" },
    { Image: dummy , alt: "Helen Ruby Jesindha", name: "Helen Ruby Jesindha", dept: "AIR 650" },
    { Image: picf11 , alt: "Shribalaji", name: "Shribalaji", dept: "AIR 675" },
    { Image: dummy , alt: "Natesh R", name: "Natesh R", dept: "AIR 655" },
    { Image: picf6 , alt: "Parivallal", name: "Parivallal", dept: "AIR 680" },
    { Image: picf1 ,  alt: "Ananth.R", name: "Ananth.R", dept: "AIR 696" },
    { Image: picf13 , alt: "Venkateshwaran", name: "Venkateshwaran", dept: "AIR 702" },
    { Image: dummy , alt: "Madhavan G.S.", name: "Madhavan G.S.", dept: "AIR 726" },
    { Image: dummy , alt: "Senthilkumar", name: "Senthilkumar", dept: "AIR 730" },
    { Image: picf2 ,  alt: "Gomathi.K", name: "Gomathi.K", dept: "AIR 748" },
    { Image: dummy , alt: "Rajadurai", name: "Rajadurai", dept: "AIR 755" },
    { Image: picf3 ,  alt: "Kannan C", name: "Kannan C", dept: "AIR 788" }
]

const resultimages24 = [
    { Image: dummy , alt: "Vinod Sesan IAS", name: "Vinod Sesan IAS", dept: "AIR 3" },
    { Image: dummy , alt: "Arul Kumar IPS", name: "Arul Kumar IPS", dept: "AIR 95" },
    { Image: dummy , alt: "Vasuki IAS", name: "Vasuki IAS", dept: "AIR 97" },
    { Image: dummy , alt: "Renuka Devi IPS", name: "Renuka Devi IPS", dept: "AIR 123" },
    { Image: dummy , alt: "Kumutha IRS", name: "Kumutha IRS", dept: "AIR 126" },
    { Image: dummy , alt: "JayaGanesh.K IRS", name: "JayaGanesh.K IRS", dept: "AIR 156" },
    { Image: dummy , alt: "Senthil Kumar.S IPS", name: "Senthil Kumar.S IPS", dept: "AIR 166" },
    { Image: dummy , alt: "Ajeetha Begum IPS", name: "Ajeetha Begum IPS", dept: "AIR 296" },
    { Image: dummy , alt: "Nishanthini.R IPS", name: "Nishanthini.R IPS", dept: "AIR 180" },
    { Image: dummy , alt: "Jenarthanan.V IRS", name: "Jenarthanan.V IRS", dept: "AIR 245" },
    { Image: dummy , alt: "TamilSelvan.S IRS", name: "TamilSelvan.S IRS", dept: "AIR 261" },
    { Image: dummy , alt: "Vijaya.K IRS", name: "Vijaya.K IRS", dept: "AIR 349" },
    { Image: dummy , alt: "Aroon Prasad IRS", name: "Aroon Prasad IRS", dept: "AIR 527" },
    { Image: dummy , alt: "Prasanna .V IRS", name: "Prasanna .V IRS", dept: "AIR 529" },
    { Image: dummy , alt: "Elanchezhian", name: "Elanchezhian", dept: "AIR 541" },
    { Image: dummy , alt: "Rama moorthy", name: "Rama moorthy", dept: "AIR 545" },
    { Image: dummy , alt: "Komathi IRS", name: "Komathi IRS", dept: "AIR 548" },
    { Image: dummy , alt: "Arumugam", name: "Arumugam", dept: "AIR 574" },
    { Image: dummy , alt: "Arun Kanth IRS", name: "Arun Kanth IRS", dept: "AIR 579" },
    { Image: dummy , alt: "Samaya Murali IRS", name: "Samaya Murali IRS", dept: "AIR 556" },
    { Image: dummy , alt: "Nandhini Priya", name: "Nandhini Priya", dept: "AIR 677" }
]

const resultimages25 = [
    { Image: dummy , alt: "D.Saravanan I.P.S", name: "D.Saravanan I.P.S", dept: "AIR 85" },
    { Image: dummy , alt: "Shanmugam IAS", name: "Shanmugam IAS", dept: "AIR 56" },
    { Image: dummy , alt: "Hemalatha IRS", name: "Hemalatha IRS", dept: "AIR 157" },
    { Image: dummy , alt: "S.Xavier Dhanraj I.P.S", name: "S.Xavier Dhanraj I.P.S", dept: "AIR 162" },
    { Image: dummy , alt: "Anitha IRS", name: "Anitha IRS", dept: "AIR 227" },
    { Image: dummy , alt: "Jeenadhan IRS", name: "Jeenadhan IRS", dept: "AIR 340" },
    { Image: dummy , alt: "Barthidasan I.R.S", name: "Barthidasan I.R.S", dept: "AIR 386" },
    { Image: dummy , alt: "MohamedNofal I.R.S", name: "MohamedNofal I.R.S", dept: "AIR 391" },
    { Image: dummy , alt: "Periasamy IRS", name: "Periasamy IRS", dept: "AIR 394" },
    { Image: dummy , alt: "Elanchezhian", name: "Elanchezhian", dept: "AIR 541" },
]

const resultimages26 = [
    { Image: dummy , alt: "Premalatha IPS", name: "Premalatha IPS" }

]

// UPSC 2023 Toppers 
const resultimages2023 = [
    { Image: ph23t1 , alt: "SHAURYA ARORA", name: "SHAURYA ARORA", dept: "AIR 14" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t2 , alt: "KUNAL RASTOGI", name: "KUNAL RASTOGI", dept: "AIR 15" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t3 , alt: "AYAN JAIN", name: "AYAN JAIN", dept: "AIR 16" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers , Optional Test Series" },
    { Image: ph23t4 , alt: "SHIVAM KUMAR", name: "SHIVAM KUMAR", dept: "AIR 19" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t5 , alt: "SAURABH SHARMA", name: "SAURABH SHARMA", dept: "AIR 23" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t6 , alt: "PRAJNANANDAN GIRI", name: "PRAJNANANDAN GIRI", dept: "AIR 24" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t7 , alt: "RITIKA VERMA", name: "RITIKA VERMA", dept: "AIR 25" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t271, alt:"NANDALA SAIKIRAN", name:"NANDALA SAIKIRAN", dept:"AIR 27",toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    { Image: ph23t8 , alt: "VISHNU SASIKUMAR", name: "VISHNU SASIKUMAR", dept: "AIR 31" ,toppersupsc: "toppersupsc",cont:"Moksha Mock Test, CivilIASation" },
    { Image: ph23t9 , alt: "ZUFISHAN HAQUE", name: "ZUFISHAN HAQUE", dept: "AIR 34" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t10 , alt: "AYUSHI PRADHAN", name: "AYUSHI PRADHAN", dept: "AIR 36" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t11 , alt: "ARCHANA P P", name: "ARCHANA P P", dept: "AIR 40" ,toppersupsc: "toppersupsc",cont:"CivilIASation,Optional Test Series" },
    { Image: ph23t12 , alt: "T BHUVANESHRAM", name: "T BHUVANESHRAM", dept: "AIR 41" ,toppersupsc: "toppersupsc",cont:"Mainstorming 2021, CivilIASation" },
    { Image: ph23t13 , alt: "KHODE SAMEER PRAKASH", name: "KHODE SAMEER PRAKASH", dept: "AIR 42 ",toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    { Image: ph23t14 , alt: "AKANCHHA SINGH", name: "AKANCHHA SINGH", dept: "AIR 44" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t15 , alt: "YOGESH DILHOR", name: "YOGESH DILHOR", dept: "AIR 55" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t16 , alt: "ABHIMANYU MALIK", name: "ABHIMANYU MALIK", dept: "AIR 60" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t17 , alt: "ATUL TYAGI", name: "ATUL TYAGI", dept: "AIR 62" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t18 , alt: "VINOTHINI C", name: "VINOTHINI C", dept: "AIR 64" ,toppersupsc: "toppersupsc",cont:"Mainstorming,CivilIASation" },
    { Image: ph23t19 , alt: "YOGESH KUMAR MEENA", name: "YOGESH KUMAR MEENA", dept: "AIR 66" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t20 , alt: "KASTURI SHA", name: "KASTURI SHA", dept: "AIR 68" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t21 , alt: "SHUBHANSU KATIYAR", name: "SHUBHANSU KATIYAR", dept: "AIR 70" ,toppersupsc: "toppersupsc",cont:"GS-Preliminary" },
    { Image: ph23t22 , alt: "FABI RASHEED", name: "FABI RASHEED", dept: "AIR 71" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    { Image: ph23t23 , alt: "SOHAM TEBERIWAL", name: "SOHAM TEBERIWAL", dept: "AIR 77" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t24 , alt: "PRASHANTH S", name: "PRASHANTH S", dept: "AIR 78" ,toppersupsc: "toppersupsc",cont:"Prestorming, CivilIASation" },
    { Image: ph23t25 , alt: "ESHANI ANAND", name: "ESHANI ANAND", dept: "AIR 79" ,toppersupsc: "toppersupsc",cont:"GSPCM,CivilIASation" },
    { Image: ph23t26 , alt: "SUBHADHARSHINI M", name: "SUBHADHARSHINI M", dept: "AIR 83" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t27 , alt: "MANYA CHAUHAN", name: "MANYA CHAUHAN", dept: "AIR 84" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t28 , alt: "DEEPESH SINGH KAIRA", name: "DEEPESH SINGH KAIRA", dept: "AIR 86" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t29 , alt: "ANNIE GEORGE", name: "ANNIE GEORGE", dept: "AIR 93" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t30 , alt: "AAYUSHI BANSAL", name: "AAYUSHI BANSAL", dept: "AIR 97" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t31 , alt: "VIJETA B HOSAMANI", name: "VIJETA B HOSAMANI", dept: "AIR 100" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t32 , alt: "RAJIV AGARWAL", name: "RAJIV AGARWAL", dept: "AIR 103" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t33 , alt: "DIVYANSHI SINGLA", name: "DIVYANSHI SINGLA", dept: "AIR 108" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    { Image: ph23t34 , alt: "AMRITANSHU NAYAK", name: "AMRITANSHU NAYAK", dept: "AIR 110" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t35 , alt: "ARFA USMANI", name: "ARFA USMANI", dept: "AIR 111" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t36 , alt: "G SAHI DARSINI", name: "G SAHI DARSINI", dept: "AIR 112" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t37 , alt: "SIDDHANT KUMAR", name: "SIDDHANT KUMAR", dept: "AIR 114" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: ph23t38 , alt: "MANOJ KUMAR", name: "MANOJ KUMAR", dept: "AIR 120" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t39 , alt: "SHASWAT AGARWAL", name: "SHASWAT AGARWAL", dept: "AIR 121" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t40 , alt: "PATIL VINAY SUNIL", name: "PATIL VINAY SUNIL", dept: "AIR 122" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t41 , alt: "ANJNA DAHIYA", name: "ANJNA DAHIYA", dept: "AIR 134" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t42 , alt: "S NITHILA PRIYANTHI", name: "S NITHILA PRIYANTHI", dept: "AIR 143" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t43 , alt: "KRITI TRIPATHI", name: "KRITI TRIPATHI", dept: "AIR 149" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t44 , alt: "VENKATESHWARAN R", name: "VENKATESHWARAN R", dept: "AIR 152" ,toppersupsc: "toppersupsc",cont:"MoSJ 2018 (TNPSC),Moksha Freshers,Test Series" },
    {Image: ph23t45 , alt: "SYED ADEEL MOHSIN", name: "SYED ADEEL MOHSIN", dept: "AIR 157" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t46 , alt: "NITESH KUMAR MISHRA", name: "NITESH KUMAR MISHRA", dept: "AIR 158" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t47 , alt: "NAGENDRA BABU KUMAR", name: "NAGENDRA BABU KUMAR", dept: "AIR 160" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t48 , alt: "RAJENDRA BISHNOI", name: "RAJENDRA BISHNOI", dept: "AIR 161" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t49 , alt: "SHIVANSH SINGH", name: "SHIVANSH SINGH", dept: "AIR 164" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t50 , alt: "RISHABH RAJ DEV", name: "RISHABH RAJ DEV", dept: "AIR 167" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t51 , alt: "VINEETH LOHIDAKSHAN", name: "VINEETH LOHIDAKSHAN", dept: "AIR 169" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t52 , alt: "NEHAA K", name: "NEHAA K", dept: "AIR 175" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t53 , alt: "AMRUTHA S KUMAR", name: "AMRUTHA S KUMAR", dept: "AIR 179" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t54 , alt: "SANKET KUMAR", name: "SANKET KUMAR", dept: "AIR 186" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t55 , alt: "MOHIT GUPTA", name: "MOHIT GUPTA", dept: "AIR 192" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t56 , alt: "G AKSHAY DEEPAK", name: "G AKSHAY DEEPAK", dept: "AIR 196" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t57 , alt: "SURBHI PATHAK", name: "SURBHI PATHAK", dept: "AIR 201" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t58 , alt: "SHUBHRA PANDA", name: "SHUBHRA PANDA", dept: "AIR 204" ,toppersupsc: "toppersupsc",cont:"Prestorming, CivilIASation" },
    {Image: ph23t59 , alt: "ANJIT A NAYAR", name: "ANJIT A NAYAR", dept: "AIR 205" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t60 , alt: "ANURAG CHOPRA", name: "ANURAG CHOPRA", dept: "AIR 210" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t61 , alt: "MADHAV AGARWAL", name: "MADHAV AGARWAL", dept: "AIR 211 " ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t62 , alt: "AMITEJ PANGTEY", name: "AMITEJ PANGTEY", dept: "AIR 212" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans, CivilIASation" },
    {Image: ph23t63 , alt: "MANISH BHARDWAJ", name: "MANISH BHARDWAJ", dept: "AIR 215" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t64 , alt: "ANAKHA K VIJAY", name: "ANAKHA K VIJAY", dept: "AIR 220" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t65 , alt: "KOMAL GARG", name: "KOMAL GARG", dept: "AIR 221" ,toppersupsc: "toppersupsc",cont:"Prestorming" },
    {Image: ph23t66 , alt: "RIJU SHRIVASTAVA", name: "RIJU SHRIVASTAVA", dept: "AIR 227" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t67 , alt: "VIJAY RAGHAV GOYAL", name: "VIJAY RAGHAV GOYAL", dept: "AIR 229" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    {Image: ph23t68 , alt: "RICKY LOHKAR PRADHAN", name: "RICKY LOHKAR PRADHAN", dept: "AIR 230" ,toppersupsc: "toppersupsc",cont:"Prestorming, CivilIASation" },
    {Image: ph23t69 , alt: "MANJIMA P", name: "MANJIMA P", dept: "AIR 235" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t70 , alt: "FARHEEN ZAHID", name: "FARHEEN ZAHID", dept: "AIR 241" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    {Image: ph23t71 , alt: "TEJAS K", name: "TEJAS K", dept: "AIR 243" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t72 , alt: "KAANCHI SINGHAL", name: "KAANCHI SINGHAL", dept: "AIR 244" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t73 , alt: "JACOB J PUTHENVEETTIL", name: "JACOB J PUTHENVEETTIL", dept: "AIR 246" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t74 , alt: "DHARANI M", name: "DHARANI M", dept: "AIR 250" ,toppersupsc: "toppersupsc",cont:"GSPCM 2019,STI" },
    {Image: ph23t75 , alt: "SHIVANSH ASTHANA", name: "SHIVANSH ASTHANA", dept: "AIR 260" ,toppersupsc: "toppersupsc",cont:"Moksha Mock Test" },
    {Image: ph23t76 , alt: "UNHALE ASHISH VIDHYADHAR", name: "UNHALE ASHISH VIDHYADHAR", dept: "AIR 267" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t77 , alt: "TANIA MISHRA", name: "TANIA MISHRA", dept: "AIR 269" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t78 , alt: "PRERNA SINGH", name: "PRERNA SINGH", dept: "AIR 271" ,toppersupsc: "toppersupsc",cont:"CivilIASation,Optional Test Series" },
    {Image: ph23t79 , alt: "HARSHIT VERMA", name: "HARSHIT VERMA", dept: "AIR 272" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t80 , alt: "TUSHAR NEGI", name: "TUSHAR NEGI", dept: "AIR 279" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t81 , alt: "PARVATHY GOPAKUMAR", name: "PARVATHY GOPAKUMAR", dept: "AIR 282" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t82 , alt: "CHANDAR PRABHA SHARMA", name: "CHANDAR PRABHA SHARMA", dept: "AIR 289" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t83 , alt: "SACHIN RAHAR", name: "SACHIN RAHAR", dept: "AIR 291" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t84 , alt: "SURAJ", name: "SURAJ", dept: "AIR 294" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t85 , alt: "ANKIT AGRAWAL", name: "ANKIT AGRAWAL", dept: "AIR 297" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers,Optional Test Series" },
    {Image: ph23t86 , alt: "SHUBHANSHI SINGH", name: "SHUBHANSHI SINGH", dept: "AIR 298" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t87 , alt: "KANALA CHIRANJEEVI NAGA VENKAT", name: "KANALA CHIRANJEEVI NAGA VENKAT", dept: "AIR 299" ,toppersupsc: "toppersupsc",cont:"Moksha Mock Test" },
    {Image: ph23t88 , alt: "SHIVIKA HANS", name: "SHIVIKA HANS", dept: "AIR 300" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t89 , alt: "NAZISH UMAR ANSARI", name: "NAZISH UMAR ANSARI", dept: "AIR 311" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    {Image: ph23t90 , alt: "VIGNESH T A", name: "VIGNESH T A", dept: "AIR 314" ,toppersupsc: "toppersupsc",cont:"GSPCM (2021 -2022),Moksha Mock Test, CivilIASation" },
    {Image: ph23t91 , alt: "FATHIMA SHIMNA PARAVATH", name: "FATHIMA SHIMNA PARAVATH", dept: "AIR 317" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t92 , alt: "RANA DEY", name: "RANA DEY", dept: "AIR 318" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t93 , alt: "BUDDHI AKHIL", name: "BUDDHI AKHIL", dept: "AIR 321" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t94 , alt: "MARIANA SHARON F", name: "MARIANA SHARON F", dept: "AIR 322" ,toppersupsc: "toppersupsc",cont:"GSPCM , Geography optional,Moksha Freshers" },
    {Image: ph23t95 , alt: "SHAHIDA BEGUM S", name: "SHAHIDA BEGUM S", dept: "AIR 323" ,toppersupsc: "toppersupsc",cont:"Moksha Mock Test, Prestorming, CivilIASation" },
    {Image: ph23t96 , alt: "JAHNAVI", name: "JAHNAVI", dept: "AIR 324" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t97 , alt: "JIGYASU AGRAWAL", name: "JIGYASU AGRAWAL", dept: "AIR 326" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t98 , alt: "KARTHIK RAJA K M", name: "KARTHIK RAJA K M", dept: "AIR 329" ,toppersupsc: "toppersupsc",cont:"Moksha Mock Test, CivilIASation,Sociology IG" },
    {Image: ph23t99 , alt: "AKHIL T", name: "AKHIL T", dept: "AIR 331" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t100 , alt: "DEVANSH MOHAN DWIVEDI", name: "DEVANSH MOHAN DWIVEDI", dept: "AIR 333" ,toppersupsc: "toppersupsc",cont:"Moksha Mock Test" },
    {Image: ph23t101 , alt: "SINDHU N RAGHAVAN", name: "SINDHU N RAGHAVAN", dept: "AIR 336" ,toppersupsc: "toppersupsc",cont:"GSPCM , Geography,Moksha Freshers" },
    {Image: ph23t102 , alt: "AREEBA NOMAAN", name: "AREEBA NOMAAN", dept: "AIR 339" ,toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t103 , alt: "BRATATI DUTTA", name: "BRATATI DUTTA", dept: "AIR 346" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers" },
    {Image: ph23t104 , alt: "ARAVIND KUMAR T", name: "ARAVIND KUMAR T", dept: "AIR 348" ,toppersupsc: "toppersupsc",cont:"GSPCM (2018-2019),CivilIASation,Optional Test Series" },
    {Image: ph23t105 , alt: "SIVASAKTHIVEL C", name: "SIVASAKTHIVEL C", dept: "AIR 349" ,toppersupsc: "toppersupsc",cont:"GSPCM 2017,Moksha Veterans" },
    {Image: ph23t106 , alt: "LINDHIYA L AN", name: "LINDHIYA L AN", dept: "AIR 354" ,toppersupsc: "toppersupsc" ,cont:"Moksha Mock Test"},
    {Image: ph23t107 , alt: "JHA SAMIXA SATYENDRA", name: "JHA SAMIXA SATYENDRA", dept: "AIR 362" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t108 , alt: "JATIN KUMAR", name: "JATIN KUMAR", dept: "AIR 364" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t109 , alt: "SHIKHAR NAUTIYAL", name: "SHIKHAR NAUTIYAL", dept: "AIR 371" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t110 , alt: "MD TABISH HASAN", name: "MD TABISH HASAN", dept: "AIR 374" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers" },
    {Image: ph23t111 , alt: "YASHASWINI R", name: "YASHASWINI R", dept: "AIR 379" ,toppersupsc: "toppersupsc",cont:"Prestorming" },
    {Image: ph23t112 , alt: "NEETI AGRAWAL", name: "NEETI AGRAWAL", dept: "AIR 383" ,toppersupsc: "toppersupsc" ,cont:"CivilIASation"},
    {Image: ph23t113 , alt: "PRIYANKA PRIYADHARSHINI", name: "PRIYANKA PRIYADHARSHINI", dept: "AIR 387" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image:  ph23t114 , alt: "GHULAM MAYA DIN", name: "GHULAM MAYA DIN", dept: "AIR 388" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers" },
    {Image: ph23t115 , alt: "GOUTAM THAKURI", name: "GOUTAM THAKURI", dept: "AIR 391" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers" },
    {Image: ph23t116 , alt: "VARAN AGARWAL", name: "VARAN AGARWAL", dept: "AIR 393" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t117 , alt: "AMRUTHA S", name: "AMRUTHA S", dept: "AIR 398" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t118 , alt: "ARUN BALGOTRA", name: "ARUN BALGOTRA", dept: "AIR 400" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers" },
    {Image: ph23t119 , alt: "MUKILAN R", name: "MUKILAN R", dept: "AIR 404" ,toppersupsc: "toppersupsc",cont:"Prestorming"  },
    {Image: ph23t120 , alt: "GAURAV SINGHAL", name: "GAURAV SINGHAL", dept: "AIR 407" ,toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t121 , alt: "ANUSHKA SARKAR", name: "ANUSHKA SARKAR", dept: "AIR 426" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers"  },
    {Image: ph23t122 , alt: "NISHANT GUPTA", name: "NISHANT GUPTA", dept: "AIR 427" ,toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t123 , alt: "ROOPAK SHARMA", name: "ROOPAK SHARMA", dept: "AIR 429" ,toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t124 , alt: "ISSAC JOSE", name: "ISSAC JOSE", dept: "AIR 430" ,toppersupsc: "toppersupsc",cont:"GSPCM,Moksha Veterans"  },
    {Image: ph23t125 , alt: "CHANDRESHKUMAR SHANKHALA", name: "CHANDRESHKUMAR SHANKHALA", dept: "AIR 432" ,toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t126 , alt: "KULKARNI ANIKET LAXMIKANT", name: "KULKARNI ANIKET LAXMIKANT", dept: "AIR 437" ,toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t127 , alt: "AKSHAY DILEEP", name: "AKSHAY DILEEP", dept: "AIR 439" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans,Optional Test Series"  },
    {Image: ph23t128 , alt: "KRUPA A JAIN", name: "KRUPA A JAIN", dept: "AIR 440" ,toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t129 , alt: "PRIYANSHU AGARWAL", name: "PRIYANSHU AGARWAL", dept: "AIR 442" ,toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t130 , alt: "GOBBILLA KRISHNASREEVASTAV", name: "GOBBILLA KRISHNASREEVASTAV", dept: "AIR 444" ,toppersupsc: "toppersupsc",cont:"GSPCM 2017- 18, Sociology,Moksha Veterans,Optional Test Series"  },
    {Image: ph23t131, alt:"DANISH RABBANI KHAN", name:"DANISH RABBANI KHAN", dept:"AIR 447",toppersupsc: "toppersupsc" ,cont:"CivilIASation" },
    {Image: ph23t132, alt:"ASWINI S", name:"ASWINI S", dept:"AIR 449",toppersupsc: "toppersupsc",cont:"GSPCM (2017-2018),Prefit, CivilIASation"  },
    {Image: ph23t133, alt:"SHASHANTH N M", name:"SHASHANTH N M", dept:"AIR 459",toppersupsc: "toppersupsc",cont:"Moksha Freshers"  },
    {Image: ph23t134, alt:"SOURAV DAS", name:"SOURAV DAS", dept:"AIR 466",toppersupsc: "toppersupsc" ,cont:"CivilIASation" },
    {Image: ph23t135, alt:"ZOHRA BANU", name:"ZOHRA BANU", dept:"AIR 469",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t136, alt:"LAKSHMI MENON V", name:"LAKSHMI MENON V", dept:"AIR 477",toppersupsc: "toppersupsc",cont:"Optional Test Series"  },
    {Image: ph23t137, alt:"MD ASIM MUJTEBA", name:"MD ASIM MUJTEBA", dept:"AIR 481",toppersupsc: "toppersupsc",cont:"Moksha Veterans"  },
    {Image: ph23t138, alt:"VAIBHAV JINDAL", name:"VAIBHAV JINDAL", dept:"AIR 483",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t139, alt:"PATOLIYA RAJ BHIKHUBHAI", name:"PATOLIYA RAJ BHIKHUBHAI", dept:"AIR 488",toppersupsc: "toppersupsc" ,cont:"CivilIASation" },
    {Image: ph23t140, alt:"HARSHVARDHAN PANDEY", name:"HARSHVARDHAN PANDEY", dept:"AIR 489",toppersupsc: "toppersupsc",cont:"Optional Test Series"  },
    {Image: ph23t141, alt:"SWATI RATHOD", name:"SWATI RATHOD", dept:"AIR 492",toppersupsc: "toppersupsc" ,cont:"CivilIASation" },
    {Image: ph23t142, alt:"DONAKA PRUDHVI RAJ KUMAR", name:"DONAKA PRUDHVI RAJ KUMAR", dept:"AIR 493",toppersupsc: "toppersupsc",cont:"Moksha Veterans"  },
    {Image: ph23t143, alt:"PATIL LOKESH MANOHAR", name:"PATIL LOKESH MANOHAR", dept:"AIR 496",toppersupsc: "toppersupsc" ,cont:"CivilIASation" },
    {Image: ph23t144, alt:"AMIT KUMAR", name:"AMIT KUMAR", dept:"AIR 501",toppersupsc: "toppersupsc",cont:"Moksha Veterans"  },
    {Image: ph23t145, alt:"MOHAMMAD AFTAB ALAM", name:"MOHAMMAD AFTAB ALAM", dept:"AIR 512",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t146, alt:"SATHYANANDHI G", name:"SATHYANANDHI G", dept:"AIR 513",toppersupsc: "toppersupsc",cont:"GSPCM (2018-2019), SIGARAM 2018-2019),STI, CivilIASation"  },
    {Image: ph23t147, alt:"ANJALI SU GA", name:"ANJALI SU GA", dept:"AIR 514",toppersupsc: "toppersupsc",cont:"STI"  },
    {Image: ph23t148, alt:"RAJAT TRIPATHI", name:"RAJAT TRIPATHI", dept:"AIR 515",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t149, alt:"HARSHIT SRIVASTAVA", name:"HARSHIT SRIVASTAVA", dept:"AIR 521",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t150, alt:"VIBUKRISHNAA U", name:"VIBUKRISHNAA U", dept:"AIR 528",toppersupsc: "toppersupsc",cont:"STI"  },
    {Image: ph23t151, alt:"PATIL NEHA NANDKUMAR", name:"PATIL NEHA NANDKUMAR", dept:"AIR 533",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t152, alt:"AVINASH CHOUDHARY", name:"AVINASH CHOUDHARY", dept:"AIR 540",toppersupsc: "toppersupsc",cont:"Moksha Veterans"  },
    {Image: ph23t153, alt:"CAROLYN CHINGTHIANMAWI", name:"CAROLYN CHINGTHIANMAWI", dept:"AIR 543",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t154, alt:"MOHAN MANGAWA", name:"MOHAN MANGAWA", dept:"AIR 551",toppersupsc: "toppersupsc" ,cont:"CivilIASation" },
    {Image: ph23t155, alt:"DEVIKRISHNA P", name:"DEVIKRISHNA P", dept:"AIR 559",toppersupsc: "toppersupsc",cont:"Optional Test Series"  },
    {Image: ph23t156, alt:"PAWAR SHUBHAM SURESH", name:"PAWAR SHUBHAM SURESH", dept:"AIR 560",toppersupsc: "toppersupsc",cont:"Optional Test Series"  },
    {Image: ph23t157, alt:"OORMILA J S", name:"OORMILA J S", dept:"AIR 561",toppersupsc: "toppersupsc" ,cont:"CivilIASation,Optional Test Series" },
    {Image: ph23t158, alt:"SHALINI SINGH", name:"SHALINI SINGH", dept:"AIR 564",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t159, alt:"NAVKIRAN KAUR", name:"NAVKIRAN KAUR", dept:"AIR 567",toppersupsc: "toppersupsc" ,cont:"CivilIASation" },
    {Image: ph23t160, alt:"CHANDRU M", name:"CHANDRU M", dept:"AIR 570",toppersupsc: "toppersupsc" ,cont:"GSPCM(2019-2020),Moksha Freshers,Optional Test Series" },
    {Image: ph23t161, alt:"KATHIRAVAN E", name:"KATHIRAVAN E", dept:"AIR 573",toppersupsc: "toppersupsc",cont:"Moksha Freshers, Prestorming"  },
    {Image: ph23t162, alt:"ASWANTH RAJ", name:"ASWANTH RAJ", dept:"AIR 577",toppersupsc: "toppersupsc",cont:"Moksha Veterans, Optional Test Series"  },
    {Image: ph23t163, alt:"KARTHIKEYAN A K", name:"KARTHIKEYAN A K", dept:"AIR 579",toppersupsc: "toppersupsc",cont:"Geography optional,STI, CivilIASation"  },
    {Image: ph23t164, alt:"RAMAREDDIPETA RAJINIKANTH", name:"RAMAREDDIPETA RAJINIKANTH", dept:"AIR 587",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t165, alt:"MEGHANA I N", name:"MEGHANA I N", dept:"AIR 589",toppersupsc: "toppersupsc",cont:"GSPCM 2019,Moksha Freshers" },
    {Image: ph23t166, alt:"KATYAYANI SINGH", name:"KATYAYANI SINGH", dept:"AIR 592",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t167, alt:"JOSHI VIKRAM NARASINHA", name:"JOSHI VIKRAM NARASINHA", dept:"AIR 593",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t168, alt:"ANKITA P", name:"ANKITA P", dept:"AIR 594",toppersupsc: "toppersupsc",cont:"Prestorming"  },
    {Image: ph23t169, alt:"SHUBHAM AGARWAL", name:"SHUBHAM AGARWAL", dept:"AIR 599",toppersupsc: "toppersupsc",cont:"Optional Test Series"  },
    {Image: ph23t170, alt:"BHANU PRAKASH J", name:"BHANU PRAKASH J", dept:"AIR 600",toppersupsc: "toppersupsc" ,cont:"Voyagers+ Esaay 2022" },
    {Image: ph23t171, alt:"ANSHU ABHISHEK", name:"ANSHU ABHISHEK", dept:"AIR 602",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t172, alt:"PRASANNA KUMAR M V", name:"PRASANNA KUMAR M V", dept:"AIR 608",toppersupsc: "toppersupsc",cont:"Geography Optional (2021),Prestorming (2022)" },
    {Image: ph23t173, alt:"HEMANT SINGH", name:"HEMANT SINGH", dept:"AIR 609",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t174, alt:"RAJ KUMAR JAYARAJU", name:"RAJ KUMAR JAYARAJU", dept:"AIR 611",toppersupsc: "toppersupsc",cont:"Geography class,Moksha Veterans" },
    {Image: ph23t175, alt:"MANAS UTPAL", name:"MANAS UTPAL", dept:"AIR 615",toppersupsc: "toppersupsc",cont:"Moksha Veterans,Optional Test Series" },
    {Image: ph23t176, alt:"RAVI MEENA", name:"RAVI MEENA", dept:"AIR 625",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t177, alt:"VADTHYAVATH YASHWANTH NAIK", name:"VADTHYAVATH YASHWANTH NAIK", dept:"AIR 627",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t178, alt:"SANSKAR NILAKSH GUPTA", name:"SANSKAR NILAKSH GUPTA", dept:"AIR 629",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t179, alt:"ASHI TOMAR", name:"ASHI TOMAR", dept:"AIR 632",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t180, alt:"ANUPRIYA RAI", name:"ANUPRIYA RAI", dept:"AIR 640",toppersupsc: "toppersupsc",cont:"CivilIASation,Optional Test Series" },
    {Image: ph23t181, alt:"LAXMAN ANAND", name:"LAXMAN ANAND", dept:"AIR 643",toppersupsc: "toppersupsc",cont:"Moksha Mock Test,Optional Test Series" },
    {Image: ph23t182, alt:"AMAN SAURABH", name:"AMAN SAURABH", dept:"AIR 645",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t183, alt:"BALAJI S", name:"BALAJI S", dept:"AIR 646",toppersupsc: "toppersupsc",cont:"GSPCM (2017-2018),CivilIASation"  },
    {Image: ph23t184, alt:"KAMLESH KUMAWAT", name:"KAMLESH KUMAWAT", dept:"AIR 653",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t185, alt:"BORKAR SURESH LILADHARRAO", name:"BORKAR SURESH LILADHARRAO", dept:"AIR 658",toppersupsc: "toppersupsc",cont:"Moksha Veterans"  },
    {Image: ph23t186, alt:"ANILIN JOBI J", name:"ANILIN JOBI J", dept:"AIR 664",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t187, alt:"BHARATH C YARAM", name:"BHARATH C YARAM", dept:"AIR 667",toppersupsc: "toppersupsc",cont:"Optional Test Series"  },
    {Image: ph23t188, alt:"THEJAS N", name:"THEJAS N", dept:"AIR 668",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t189, alt:"NAZIA PARWEEN", name:"NAZIA PARWEEN", dept:"AIR 670",toppersupsc: "toppersupsc",cont:"Moksha Freshers"  },
    {Image: ph23t190, alt:"S AJAY KIRAN", name:"S AJAY KIRAN", dept:"AIR 678",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t191, alt:"SAKSHI KUMARI", name:"SAKSHI KUMARI", dept:"AIR 679",toppersupsc: "toppersupsc",cont:"GS-Preliminary"  },
    {Image: ph23t192, alt:"AASTHA GANGWAL", name:"AASTHA GANGWAL", dept:"AIR 680",toppersupsc: "toppersupsc",cont:"Prestorming"  },
    {Image: ph23t193, alt:"JIGYASA SAHARE", name:"JIGYASA SAHARE", dept:"AIR 681",toppersupsc: "toppersupsc",cont:"Optional Test Series"  },
    {Image: ph23t194, alt:"VINOTH A R", name:"VINOTH A R", dept:"AIR 683",toppersupsc: "toppersupsc",cont:"Moksha Veterans , Prefit, CivilIASation"  },
    {Image: ph23t195, alt:"PRAJWAL CHAURASIA", name:"PRAJWAL CHAURASIA", dept:"AIR 694",toppersupsc: "toppersupsc",cont:"Moksha Mock Test, CivilIASation"  },
    {Image: ph23t196, alt:"SHYAMALA T", name:"SHYAMALA T", dept:"AIR 695",toppersupsc: "toppersupsc",cont:"GSPCM (2016-2017), Sociology 2019,Moksha Veterans,Optional Test Series"  },
    {Image: ph23t197, alt:"JAYAVANI M", name:"JAYAVANI M", dept:"AIR 698",toppersupsc: "toppersupsc",cont:"STI, CivilIASation,Optional Test Series"  },
    {Image: ph23t198, alt:"NITIN CHANDROL", name:"NITIN CHANDROL", dept:"AIR 700",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t199, alt:"SAYANTH K", name:"SAYANTH K", dept:"AIR 701",toppersupsc: "toppersupsc",cont:"Optional Test Series"  },
    {Image: ph23t200, alt:"AYUSH JAISWAL", name:"AYUSH JAISWAL", dept:"AIR 707",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t201, alt:"S SAIKIRAN", name:"S SAIKIRAN", dept:"AIR 712",toppersupsc: "toppersupsc",cont:"GSPCM (2020-2021),Moksha Freshers"  },
    {Image: ph23t202, alt:"BINAY GARG", name:"BINAY GARG", dept:"AIR 715",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t203, alt:"CHANDAN B S", name:"CHANDAN B S", dept:"AIR 731",toppersupsc: "toppersupsc",cont:"Moksha Mock Test"  },
    {Image: ph23t204, alt:"KOLANUPAKA SAHANA", name:"KOLANUPAKA SAHANA", dept:"AIR 739",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t205, alt:"KOTE ANIL KUMAR", name:"KOTE ANIL KUMAR", dept:"AIR 743",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t206, alt:"SHRISHTI DEEP", name:"SHRISHTI DEEP", dept:"AIR 748",toppersupsc: "toppersupsc",cont:"Moksha Veterans,Optional Test Series"  },
    {Image: ph23t207, alt:"KAJAL CHAUHAN", name:"KAJAL CHAUHAN", dept:"AIR 753",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t208, alt:"ROSHNI T S", name:"ROSHNI T S", dept:"AIR 754",toppersupsc: "toppersupsc" ,cont:"GSPCM, Optional Test Series" },
    {Image: ph23t209, alt:"MD SHAHANSHAH SIDDIQUE", name:"MD SHAHANSHAH SIDDIQUE", dept:"AIR 762",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t210, alt:"KRISHAN TIWARI", name:"KRISHAN TIWARI", dept:"AIR 764",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t211, alt:"MOHD ASHFAQ", name:"MOHD ASHFAQ", dept:"AIR 770",toppersupsc: "toppersupsc" ,cont:"CivilIASation" },
    {Image: ph23t212, alt:"SIVARANJINI V", name:"SIVARANJINI V", dept:"AIR 771",toppersupsc: "toppersupsc" ,cont:"GSPCM,Optional Test Series" },
    {Image: ph23t213, alt:"BIBHANSU KUMAR RAY", name:"BIBHANSU KUMAR RAY", dept:"AIR 772",toppersupsc: "toppersupsc" ,cont:"Moksha Mock Test" },
    {Image: ph23t214, alt:"PATEL DEEP RAJESHKUMAR", name:"PATEL DEEP RAJESHKUMAR", dept:"AIR 776",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t215, alt:"HIMANSHU", name:"HIMANSHU", dept:"AIR 779",toppersupsc: "toppersupsc",cont:"Moksha Veterans"  },
    {Image: ph23t216, alt:"RITU", name:"RITU", dept:"AIR 785",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t217, alt:"THEJASWINI N", name:"THEJASWINI N", dept:"AIR 787",toppersupsc: "toppersupsc",cont:"Prestorming, CivilIASation"  },
    {Image: ph23t218, alt:"DIMPLE KAUSHIK", name:"DIMPLE KAUSHIK", dept:"AIR 789",toppersupsc: "toppersupsc",cont:"CivilIASation"  },
    {Image: ph23t219, alt:"REKULWAR SUBHAM", name:"REKULWAR SUBHAM", dept:"AIR 790",toppersupsc: "toppersupsc",cont:"CivilIASation"  },

    {Image: ph23t220, alt:"HAVISH C", name:"HAVISH C", dept:"AIR 792",toppersupsc: "toppersupsc",cont:"CivilIASation,Optional Test Series" },
    {Image: ph23t221, alt:"PUNEET S", name:"PUNEET S", dept:"AIR  795",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t222, alt:"OVIYA K", name:"OVIYA K", dept:"AIR 796",toppersupsc: "toppersupsc",cont:"GSPCM (2018-2019) (MOSJ-2018-2019),CivilIASation" },
    {Image: ph23t223, alt:"RAHUL J PATIL", name:"RAHUL J PATIL", dept:"AIR 804",toppersupsc: "toppersupsc",cont:"Moksha Mock Test" },
    {Image: ph23t224, alt:"SIMRAN", name:"SIMRAN", dept:"AIR 805",toppersupsc: "toppersupsc",cont:"Prestorming" },
    {Image: ph23t225, alt:"MANOJ KUMAR", name:"MANOJ KUMAR", dept:"AIR 807",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t226, alt:"PARAMITA MALAKAR", name:"PARAMITA MALAKAR", dept:"AIR 812",toppersupsc: "toppersupsc",cont:"Moksha Freshers" },
    {Image: ph23t227, alt:"VASUNDHARA CHAUDHRY", name:"VASUNDHARA CHAUDHRY", dept:"AIR 814",toppersupsc: "toppersupsc",cont:"Moksha Mock Test" },
    {Image: ph23t228, alt:"NAHUSH YADAV", name:"NAHUSH YADAV", dept:"AIR 820",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t229, alt:"BADABHAGNI VINEESHA", name:"BADABHAGNI VINEESHA", dept:"AIR 821",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t230, alt:"MD BURHAN ZAMAN", name:"MD BURHAN ZAMAN", dept:"AIR 822",toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    {Image: ph23t231, alt:"SWATHY S", name:"SWATHY S", dept:"AIR 827",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t232, alt:"LAXMI", name:"LAXMI", dept:"AIR 828",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t233, alt:"AADHA SANDEEP KUMAR", name:"AADHA SANDEEP KUMAR", dept:"AIR 830",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t234, alt:"INDUMATHI K", name:"INDUMATHI K", dept:"AIR 832",toppersupsc: "toppersupsc",cont:"STI, CivilIASation" },
    {Image: ph23t235, alt:"RASHIDALI A", name:"RASHIDALI A", dept:"AIR 840",toppersupsc: "toppersupsc",cont:"Moksha Freshers" },
    {Image: ph23t236, alt:"INBA S", name:"INBA S", dept:"AIR 851",toppersupsc: "toppersupsc",cont:"GSPCM 2020-21,Moksha Freshers,Optional Test Series STI" },
    {Image: ph23t237, alt:"SHUBHAM KUMAR MAHATO", name:"SHUBHAM KUMAR MAHATO", dept:"AIR 857",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t238, alt:"HARSAVARTHAN V", name:"HARSAVARTHAN V", dept:"AIR 864",toppersupsc: "toppersupsc",cont:"Prelims mock test, CivilIASation" },
    {Image: ph23t239, alt:"SAMPREATH SANTHOSH", name:"SAMPREATH SANTHOSH", dept:"AIR 868",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t240, alt:"ABHYUDAI PRATAP", name:"ABHYUDAI PRATAP", dept:"AIR 874",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t241, alt:"SHIVAM SINGH", name:"SHIVAM SINGH", dept:"AIR 877",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t242, alt:"ANTARIKSH KUMAR", name:"ANTARIKSH KUMAR", dept:"AIR 883",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t243, alt:"SWARNIM", name:"SWARNIM", dept:"AIR 894",toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t244, alt:"GOKUL KRISHNA", name:"GOKUL KRISHNA", dept:"AIR 895",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t245, alt:"KIRAN", name:"KIRAN", dept:"AIR 896",toppersupsc: "toppersupsc" ,cont:"CivilIASation"},
    {Image: ph23t246, alt:"MUKUND KUMAR", name:"MUKUND KUMAR", dept:"AIR 897",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t247, alt:"KESARAPU MEENA", name:"KESARAPU MEENA", dept:"AIR 899",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t248, alt:"NIKHIL CHOUHAN", name:"NIKHIL CHOUHAN", dept:"AIR 900",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t249, alt:"ABHISHEK K H", name:"ABHISHEK K H", dept:"AIR 901",toppersupsc: "toppersupsc",cont:"GSPCM 2019,CivilIASation" },
    {Image: ph23t250, alt:"AMIT MEENA", name:"AMIT MEENA", dept:"AIR 903",toppersupsc: "toppersupsc" ,cont:"CivilIASation"},
    {Image: ph23t251, alt:"A RAGHUL", name:"A RAGHUL", dept:"AIR 904",toppersupsc: "toppersupsc",cont:"Sociology optional,Moksha Veterans,Optional Test Series" },
    {Image: ph23t252, alt:"SANDEEP SINGH", name:"SANDEEP SINGH", dept:"AIR 906",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t253, alt:"ANUPRIYA NENAVATH", name:"ANUPRIYA NENAVATH", dept:"AIR 914",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t254, alt:"SPARSH VERMA", name:"SPARSH VERMA", dept:"AIR 928",toppersupsc: "toppersupsc" ,cont:"CivilIASation"},
    {Image: ph23t255, alt:"GOWTHAM G", name:"GOWTHAM G", dept:"AIR 939",toppersupsc: "toppersupsc" ,cont:"CivilIASation"},
    {Image: ph23t256, alt:"SANDEEP KUMAR MEENA", name:"SANDEEP KUMAR MEENA", dept:"AIR 952",toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    {Image: ph23t257, alt:"KAJAL RAJU", name:"KAJAL RAJU", dept:"AIR 956",toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t258, alt:"NEERAJ SONGARA", name:"NEERAJ SONGARA", dept:"AIR 964",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t259, alt:"SNEHA PANNA", name:"SNEHA PANNA", dept:"AIR 965",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t260, alt:"MAYANK KHARE", name:"MAYANK KHARE", dept:"AIR 968",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t261, alt:"THANUJ KUMAR K", name:"THANUJ KUMAR K", dept:"AIR 973",toppersupsc: "toppersupsc",cont:"Prestorming" },
    {Image: ph23t262, alt:"URVI VERMA", name:"URVI VERMA", dept:"AIR 980",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t263, alt:"SHROTE SHRUTI UTTAM", name:"SHROTE SHRUTI UTTAM", dept:"AIR 981",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t264, alt:"LAXMAN MEENA", name:"LAXMAN MEENA", dept:"AIR 983",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t265, alt:"DOMINIC SOMINTHANG HAOKIP", name:"DOMINIC SOMINTHANG HAOKIP", dept:"AIR 994",toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    {Image: ph23t266, alt:"GOVADA NAVYA SREE", name:"GOVADA NAVYA SREE", dept:"AIR 995",toppersupsc: "toppersupsc",cont:"Optional Test Series" },
    {Image: ph23t267, alt:"HARDIK MEENA", name:"HARDIK MEENA", dept:"AIR 1000",toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    {Image: ph23t268, alt:"ANUP NAYAK", name:"ANUP NAYAK", dept:"AIR 1001",toppersupsc: "toppersupsc" ,cont:"Prestorming"},
    {Image: ph23t269, alt:"NEHA VERMA", name:"NEHA VERMA", dept:"AIR 1002",toppersupsc: "toppersupsc",cont:"CivilIASation" },
    {Image: ph23t270, alt:"BHANU SHARMA", name:"BHANU SHARMA", dept:"AIR 1014",toppersupsc: "toppersupsc",cont:"CivilIASation" },

    // UPSC 2023 Toppers End
]

  // UPSC 2024 Toppers Start

const resultimages2024 = [

    { Image: upscpic1 , alt: "RAJ KRISHNA JHA", name: "RAJ KRISHNA JHA", dept: "AIR 8" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic2 , alt: "ADITYA VIKRAM AGARWAL ", name: "ADITYA VIKRAM AGARWAL ", dept: "AIR 9" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic3 , alt: "SANSKRITI TRIVEDY", name: "SANSKRITI TRIVEDY", dept: "AIR 17" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic4 , alt: "B SIVACHANDRAN", name: "B SIVACHANDRAN", dept: "AIR 23 " ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan & CivilIASation" },
    { Image: upscpic5 , alt: "R RANGAMANJU", name: "R RANGAMANJU", dept: "AIR 24" ,toppersupsc: "toppersupsc",cont:"Prelims Test Series & CivilIASation" },
    { Image: upscpic6 , alt: "RISHABH CHOUDHARY", name: "RISHABH CHOUDHARY", dept: "AIR 28" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic240, alt: "SHOBHIKA PATHAK", name: "SHOBHIKA PATHAK", dept: "AIR 37" ,toppersupsc: "toppersupsc",cont:"Sociology Test Series" },
    { Image: upscpic8 , alt: "ABHISHEK SHARMA", name: "ABHISHEK SHARMA", dept: "AIR 38" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic9 , alt: "MONICA R", name: "MONICA R", dept: "AIR 39" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan & CivilIASation" },
    { Image: upscpic10, alt: "SACHIN BASAVARAJ GUTTUR", name: "SACHIN BASAVARAJ GUTTUR", dept: "AIR 41" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic11, alt: "PAVITHRA P", name: "PAVITHRA P", dept: "AIR 42" ,toppersupsc: "toppersupsc",cont:"GSPCM, Moksha Freshers, Prestorming, CivilIASation" },
    { Image: upscpic12, alt: "AVDHIJA GUPTA", name: "AVDHIJA GUPTA", dept: "AIR 43" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic13, alt: "MALAVIKA G NAIR", name: "MALAVIKA G NAIR", dept: "AIR 45" ,toppersupsc:"toppersupsc",cont:"Mainstorming, Sociology Test Series" },
    { Image: upscpic14, alt: "NANDANAA G P", name: "NANDANAA G P", dept: "AIR 47" ,toppersupsc: "toppersupsc",cont:"Moksha AIMT, CivilIASation" },
    { Image: upscpic15, alt: "RITIKA RATH", name: "RITIKA RATH", dept: "AIR 48" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic16, alt: "R SRI RUSAT", name: "R SRI RUSAT", dept: "AIR 52" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic17, alt: "LAVANYA GAUR", name: "LAVANYA GAUR", dept: "AIR 57" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic18, alt: "VIDYANSHU SHEKHAR JHA", name: "VIDYANSHU SHEKHAR JHA", dept: "AIR 59" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic19, alt: "ANJU", name: "ANJU", dept: "AIR 60" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic20, alt: "POORVA AGRAWAL", name: "POORVA AGRAWAL", dept: "AIR 65" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic21, alt: "SHIVAM SINGH", name: "SHIVAM SINGH", dept: "AIR 73" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic22, alt: "ABHISHEK SINGH", name: "ABHISHEK SINGH", dept: "AIR 78" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic23, alt: "MEGHNA CHAKRAVORTY", name: "MEGHNA CHAKRAVORTY", dept: "AIR 79" ,toppersupsc: "toppersupsc",cont:"Moksha , PSIR Test Series & CivilIASation" },
    { Image: upscpic24, alt: "SAKSHAM BHATIA", name: "SAKSHAM BHATIA", dept: "AIR 83" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic25, alt: "DEVIKA PRIYADERSINI", name: "DEVIKA PRIYADERSINI", dept: "AIR 95" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic26, alt: "ESHANI ANAND", name: "ESHANI ANAND", dept: "AIR 106" ,toppersupsc: "toppersupsc",cont:"GSPCM" },
    { Image: upscpic27, alt: "CHENNAMREDDY SHIVA GANESH REDDY", name: "CHENNAMREDDY SHIVA GANESH REDDY", dept: "AIR 119" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic28, alt: "ANUPRIYA SAKYA", name: "ANUPRIYA SAKYA", dept: "AIR 120" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic29, alt: "SARANYA S", name: "SARANYA S", dept: "AIR 125" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan , Agriculture Test Series & CivilIASation" },
    { Image: upscpic30, alt: "JACOB J PUTHENVEETTIL", name: "JACOB J PUTHENVEETTIL", dept: "AIR 126" ,toppersupsc: "toppersupsc",cont:"Psychology Test Series" },
    { Image: upscpic31, alt: "NITISHA THAKWANI", name: "NITISHA THAKWANI", dept: "AIR 133" ,toppersupsc: "toppersupsc",cont:"Sociology Test Series" },
    { Image: upscpic32, alt: "KRISHNA C", name: "KRISHNA C", dept: "AIR 139" ,toppersupsc: "toppersupsc",cont:"Moksha & CivilIASation" },
    { Image: upscpic33, alt: "ADIBA ANAM ASHFAQUE AHEMAD", name: "ADIBA ANAM ASHFAQUE AHEMAD", dept: "AIR 142" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers 2023" },
    { Image: upscpic34, alt: "PRANAV JAIN", name: "PRANAV JAIN", dept: "AIR 150" ,toppersupsc: "toppersupsc",cont:"Moksha AIMT, CivilIASation" },
    { Image: upscpic35, alt: "RAJATH R", name: "RAJATH R", dept: "AIR 169" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans, CivilIASation, Sociology Test Series 2023" },
    { Image: upscpic36, alt: "AYUSH JAISWAL", name: "AYUSH JAISWAL", dept: "AIR 178" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic37, alt: "ANUPRIYA RAI", name: "ANUPRIYA RAI", dept: "AIR 189" ,toppersupsc: "toppersupsc",cont:"Sociology Test Series 2023" },
    { Image: upscpic38, alt: "APSARA N", name: "APSARA N", dept: "AIR 192" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan, Agriculture Test Series" },
    { Image: upscpic39, alt: "SOWMYA KRISHNAN", name: "SOWMYA KRISHNAN", dept: "AIR 196" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic40, alt: "SHATAKSHI SINHA", name: "SHATAKSHI SINHA", dept: "AIR 204" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic41, alt: "DHWANI AGARWAL", name: "DHWANI AGARWAL", dept: "AIR 215" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic42, alt: "SIDDHARTH POKHARNA", name: "SIDDHARTH POKHARNA", dept: "AIR 216" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic43, alt: "SOUMYA SHARMA", name: "SOUMYA SHARMA", dept: "AIR 218" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic44, alt: "PRIYA", name: "PRIYA", dept: "AIR 219" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic45, alt: "ANUSHRI SACHAN", name: "ANUSHRI SACHAN", dept: "AIR 220" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic46, alt: "AMITEJ PANGTEY", name: "AMITEJ PANGTEY", dept: "AIR 222" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans 2023" },
    { Image: upscpic47, alt: "HEMANTH SANKAR P", name: "HEMANTH SANKAR P", dept: "AIR 223" ,toppersupsc: "toppersupsc",cont:"CivilIASation,Sociology Freshers" },
    { Image: upscpic48, alt: "MUKUL KHANDELWAL", name: "MUKUL KHANDELWAL", dept: "AIR 229" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic49, alt: "SOHAM SHAILENDRA", name: "SOHAM SHAILENDRA", dept: "AIR 235" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic50, alt: "AKSHAY DILEEP", name: "AKSHAY DILEEP", dept: "AIR 246" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans CivilIASation ,Sociology Freshers" },
    { Image: upscpic51, alt: "THANIGAIARASAN T", name: "THANIGAIARASAN T", dept: "AIR 259" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic52, alt: "SOURABH KUMAR", name: "SOURABH KUMAR", dept: "AIR 260" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic53, alt: "ARYAN", name: "ARYAN", dept: "AIR 264" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic54, alt: "VISHNOI DINESH HAPURAM", name: "VISHNOI DINESH HAPURAM", dept: "AIR 265" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    { Image: upscpic55, alt: "SANJAY SRINIVASAN R", name: "SANJAY SRINIVASAN R", dept: "AIR 268" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan & CivilIASation" },
   { Image: upscpic56, alt: "ANINDYA PANDEY", name: "ANINDYA PANDEY", dept: "AIR 271" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic57, alt: "WASIM UR RAHMAN", name: "WASIM UR RAHMAN", dept: "AIR 281" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
   { Image: upscpic58, alt: "SHIVANSH TRIPATHI", name: "SHIVANSH TRIPATHI", dept: "AIR 284" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic59, alt: "VIKAS", name: "VIKAS", dept: "AIR 288" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic60, alt: "SANCHIT SHARMA", name: "SANCHIT SHARMA", dept: "AIR 289" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans 2023 & CivilIASation" },
    { Image: upscpic61, alt: "AAYUSHI CHAUDHARY", name: "AAYUSHI CHAUDHARY", dept: "AIR 290" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic62, alt: "LAKSHMIPRIYA P", name: "LAKSHMIPRIYA P", dept: "AIR 297" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic63, alt: "S SAIKIRAN", name: "S SAIKIRAN", dept: "AIR 298" ,toppersupsc: "toppersupsc",cont:"GSPCM (2020-2021)- Moksha Freshers" },
    { Image: upscpic64, alt: "JAYKUMAR SHANKAR ADE", name: "JAYKUMAR SHANKAR ADE", dept: "AIR 300" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic65, alt: "MUSKAN GUPTA", name: "MUSKAN GUPTA", dept: "AIR 302" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic66, alt: "KHOT PUSHPARAJ NANASAHEB", name: "KHOT PUSHPARAJ NANASAHEB", dept: "AIR 304" ,toppersupsc: "toppersupsc",cont:"Agriculture Test Series" },
    { Image: upscpic67, alt: "PATRE RAJAT SHRIRAM", name: "PATRE RAJAT SHRIRAM", dept: "AIR 305" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic68, alt: "LAKSHMI MENON V", name: "LAKSHMI MENON V", dept: "AIR 310" ,toppersupsc: "toppersupsc",cont:"Sociology Test Series 2023" },
    { Image: upscpic69, alt: "SATENDER SINGH", name: "SATENDER SINGH", dept: "AIR 318" ,toppersupsc: "toppersupsc",cont:"Moksha  Veterans & CivilIASation" },
    { Image: upscpic70, alt: "AMIT MEENA", name: "AMIT MEENA", dept: "AIR 320" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic71, alt: "AYUSHI THAKUR", name: "AYUSHI THAKUR", dept: "AIR 325" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic72, alt: "ADITYA MATHUR", name: "ADITYA MATHUR", dept: "AIR 328" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic73, alt: "PAWAN KUMAR PANDEY", name: "PAWAN KUMAR PANDEY", dept: "AIR 334" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic74, alt: "AKASH KUMAR RAI", name: "AKASH KUMAR RAI", dept: "AIR 339" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic75, alt: "TANMAY", name: "TANMAY", dept: "AIR 346" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic76, alt: "SUDHA CHAUHAN", name: "SUDHA CHAUHAN", dept: "AIR 347" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic77, alt: "VIVEK SHUKLA", name: "VIVEK SHUKLA", dept: "AIR 355" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic78, alt: "ADITYA NARAYAN H", name: "ADITYA NARAYAN H", dept: "AIR 357" ,toppersupsc: "toppersupsc",cont:"Prestorming, Mainstorming" },
    { Image: upscpic79, alt: "MUDITA AGARWAL", name: "MUDITA AGARWAL", dept: "AIR 360" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic80, alt: "SHAILENDRA CHOUDHARY", name: "SHAILENDRA CHOUDHARY", dept: "AIR 362" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic81, alt: "ABHISHEK SEHARA", name: "ABHISHEK SEHARA", dept: "AIR 366" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic82, alt: "DEVANSH SARSWAT", name: "DEVANSH SARSWAT", dept: "AIR 374" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic83, alt: "SOURAV KUMAR SINGH", name: "SOURAV KUMAR SINGH", dept: "AIR 378" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic84, alt: "ISHA RANI", name: "ISHA RANI", dept: "AIR 384" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic85, alt: "TANISHI KALRA", name: "TANISHI KALRA", dept: "AIR 386" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic86, alt: "SUMEET CHAKRAVARTY", name: "SUMEET CHAKRAVARTY", dept: "AIR 390" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans , Sociology Veterans" },
	{ Image: upscpic87, alt: "KRITIKA NOGRAIA", name: "KRITIKA NOGRAIA", dept: "AIR 400" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic88, alt: "HARIPRASATH M", name: "HARIPRASATH M", dept: "AIR 407" ,toppersupsc: "toppersupsc",cont:"CivilIASation, Prestorming , Agriculture TS" },
    { Image: upscpic89, alt: "NEEKITA RAJ", name: "NEEKITA RAJ", dept: "AIR 408" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic90, alt: "VIVEK YADAV", name: "VIVEK YADAV", dept: "AIR 413" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic91, alt: "MICHAEL JOM", name: "MICHAEL JOM", dept: "AIR 415" ,toppersupsc: "toppersupsc",cont:"Sociology Freshers" },
    { Image: upscpic92, alt: "AKASH NIGAM", name: "AKASH NIGAM", dept: "AIR 418" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic93, alt: "DAISY", name: "DAISY", dept: "AIR 422" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic94, alt: "GOKUL R K", name: "GOKUL R K", dept: "AIR 424" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic95, alt: "NAVNEET MISHRA", name: "NAVNEET MISHRA", dept: "AIR 436" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic96, alt: "SHAMBHAVI TIWARI", name: "SHAMBHAVI TIWARI", dept: "AIR 445" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic97, alt: "MADHAVI R", name: "MADHAVI R", dept: "AIR 446" ,toppersupsc: "toppersupsc",cont:"Prelims MT, CivilIASation" },
    { Image: upscpic98, alt: "GOWSIKA P R", name: "GOWSIKA P R", dept: "AIR 447" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic99, alt: "PRATIVA LAMA", name: "PRATIVA LAMA", dept: "AIR 461" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic100, alt: "RAHUL C YARANTELI", name: "RAHUL C YARANTELI", dept: "AIR 462" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic101, alt: "SURYAWANSHI MOHINI VIJAY", name: "SURYAWANSHI MOHINI VIJAY", dept: "AIR 464" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic102, alt: "AKASH KUMAR", name: "AKASH KUMAR", dept: "AIR 466" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic103, alt: "SUYASH KUMAR", name: "SUYASH KUMAR", dept: "AIR 468" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic104, alt: "ANSHUL YADAV", name: "ANSHUL YADAV", dept: "AIR 473" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic105, alt: "PARAMITA MALAKAR", name: "PARAMITA MALAKAR", dept: "AIR 477" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers, CivilIASation" },
    { Image: upscpic106, alt: "ROHIT RAY BANSAL", name: "ROHIT RAY BANSAL", dept: "AIR 486" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic107, alt: "SHIVAM YADAV", name: "SHIVAM YADAV", dept: "AIR 488" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic108, alt: "MONA JAKHAR", name: "MONA JAKHAR", dept: "AIR 490" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic109, alt: "MUKUL GABA", name: "MUKUL GABA", dept: "AIR 494" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic110, alt: "PRINCE SONU MAYANK", name: "PRINCE SONU MAYANK", dept: "AIR 499" ,toppersupsc: "toppersupsc",cont:"Moksha AIMT, Mainstorming, Moksha Veterans 2023, CivilIASation" },
    { Image: upscpic111, alt: "GORE AKASH PUNJARAM", name: "GORE AKASH PUNJARAM", dept: "AIR 500" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic112, alt: "SIVANENDHARAN K", name: "SIVANENDHARAN K", dept: "AIR 502" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans, CivilIASation" },
    { Image: upscpic113, alt: "RAMLAKHAN GURJAR", name: "RAMLAKHAN GURJAR", dept: "AIR 505" ,toppersupsc: "toppersupsc",cont:"Moksha AIMT, CivilIASation" },
    { Image: upscpic114, alt: "BAROT BRIJESH KISHORBHAI", name: "BAROT BRIJESH KISHORBHAI", dept: "AIR 507" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans 2023" },
    { Image: upscpic115, alt: "R VIDYADHAR", name: "R VIDYADHAR", dept: "AIR 516" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans, CivilIASation, Prestorming" },
    { Image: upscpic116, alt: "BHANU PRAKASH J", name: "BHANU PRAKASH J", dept: "AIR 523" ,toppersupsc: "toppersupsc",cont:"Voyagers+ Esaay 2022" },
    { Image: upscpic117, alt: "PANDURANG S KAMBALI", name: "PANDURANG S KAMBALI", dept: "AIR 529" ,toppersupsc: "toppersupsc",cont:"CivilIASation 2022" },
    { Image: upscpic118, alt: "SANDEEP GUPTA", name: "SANDEEP GUPTA", dept: "AIR 532" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic119, alt: "MURUGESAN D", name: "MURUGESAN D", dept: "AIR 537" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic120, alt: "ABHISHEEL JAISWAL", name: "ABHISHEEL JAISWAL", dept: "AIR 538" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    { Image: upscpic121, alt: "KM SWATI JAIN", name: "KM SWATI JAIN", dept: "AIR 539" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic122, alt: "A MADHU", name: "A MADHU", dept: "AIR 544" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic123, alt: "KAVINMOZHI M V", name: "KAVINMOZHI M V", dept: "AIR 546" ,toppersupsc: "toppersupsc",cont:"Moksha Freshers, SIA Mains - Naan Mudhalvan , Agriculture TS" },
    { Image: upscpic124, alt: "SAKSHI NAGAR", name: "SAKSHI NAGAR", dept: "AIR 547" ,toppersupsc: "toppersupsc",cont:"Moksha AIMT, CivilIASation" },
    { Image: upscpic125, alt: "SHAH MOHD IMRAN MOHD IRFAN", name: "SHAH MOHD IMRAN MOHD IRFAN", dept: "AIR 553" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic126, alt: "OORMILA J S", name: "OORMILA J S", dept: "AIR 563" ,toppersupsc: "toppersupsc",cont:"Sociology Freshers" },
    { Image: upscpic127, alt: "BHARATH C YARAM", name: "BHARATH C YARAM", dept: "AIR 567" ,toppersupsc: "toppersupsc",cont:"Anthropology TS 2023, 2022" },
    { Image: upscpic128, alt: "SANTHOSH KUMAR S", name: "SANTHOSH KUMAR S", dept: "AIR 572" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic129, alt: "P ASWIN", name: "P ASWIN", dept: "AIR 576" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic130, alt: "ANAMIKA PANDEY", name: "ANAMIKA PANDEY", dept: "AIR 579" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic131, alt: "ADITYA KUMAR", name: "ADITYA KUMAR", dept: "AIR 584" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic132, alt: "SARLA JAKHER", name: "SARLA JAKHER", dept: "AIR 593" ,toppersupsc: "toppersupsc",cont:"Moksha AIMT" },
    { Image: upscpic133, alt: "SAYYED MOHD ARIF MOIN", name: "SAYYED MOHD ARIF MOIN", dept: "AIR 594" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic134, alt: "AYUSHI MALVIYA", name: "AYUSHI MALVIYA", dept: "AIR 597" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic135, alt: "GURSIMRAT SINGH", name: "GURSIMRAT SINGH", dept: "AIR 598" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic136, alt: "RITWIK RAI", name: "RITWIK RAI", dept: "AIR 602" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic137, alt: "ANUSREE SATHYAN", name: "ANUSREE SATHYAN", dept: "AIR 603" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic138, alt: "SHUBHAM KUMAR MAHATO", name: "SHUBHAM KUMAR MAHATO", dept: "AIR 606" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic139, alt: "ANKITKUMAR VANIYA", name: "ANKITKUMAR VANIYA", dept: "AIR 607" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic140, alt: "VIRENDER SINGH", name: "VIRENDER SINGH", dept: "AIR 609" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic141, alt: "KAMARAJ P", name: "KAMARAJ P", dept: "AIR 614" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan, CivilIASation" },
    { Image: upscpic142, alt: "DAYANANDA SAGAR L", name: "DAYANANDA SAGAR L", dept: "AIR 615" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic143, alt: "MOHANA DEEPIKA C", name: "MOHANA DEEPIKA C", dept: "AIR 617" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan, CivilIASation" },
    { Image: upscpic144, alt: "SWAPNIL BAGAL", name: "SWAPNIL BAGAL", dept: "AIR 620" ,toppersupsc: "toppersupsc",cont:"Sociology Freshers" },
    { Image: upscpic145, alt: "NEELESH KUMAR", name: "NEELESH KUMAR", dept: "AIR 621" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic146, alt: "SHUBHAM SHANDILYA", name: "SHUBHAM SHANDILYA", dept: "AIR 625" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic147, alt: "PETCHI V", name: "PETCHI V", dept: "AIR 632" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic148, alt: "ADITYA KESHRI", name: "ADITYA KESHRI", dept: "AIR 638" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic149, alt: "ARUNPRAKASH M", name: "ARUNPRAKASH M", dept: "AIR 639" ,toppersupsc: "toppersupsc",cont:"GSPCM 2021-22 & SIA Mains - Naan Mudhalvan, CivilIASation,Sociology TS, Prestorming 2022,2023" },
    { Image: upscpic150, alt: "RITA MAHIYA", name: "RITA MAHIYA", dept: "AIR 640" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic151, alt: "AKSHAY RAJ P", name: "AKSHAY RAJ P", dept: "AIR 641" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic152, alt: "DIPENDER SINGH RIDMALOT", name: "DIPENDER SINGH RIDMALOT", dept: "AIR 644" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic153, alt: "KUNAL HARITAS", name: "KUNAL HARITAS", dept: "AIR 646" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    { Image: upscpic154, alt: "DAWNLYN LAL", name: "DAWNLYN LAL", dept: "AIR 655" ,toppersupsc: "toppersupsc",cont:"GSPCM 2022-23 ,Moksha Freshers, CivilIASation,PSIR TS, Prestorming 2024"},
    { Image: upscpic155, alt: "VAISAKH C R", name: "VAISAKH C R", dept: "AIR 656" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic156, alt: "ANKIT ANAND", name: "ANKIT ANAND", dept: "AIR 663" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic157, alt: "DISHA DWIVEDI", name: "DISHA DWIVEDI", dept: "AIR 672" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic158, alt: "OMKAR RAJENDRA KHUNTALE", name: "OMKAR RAJENDRA KHUNTALE", dept: "AIR 673" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic159, alt: "SIDDHARTH KRISHNA", name: "SIDDHARTH KRISHNA", dept: "AIR 680" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic160, alt: "DONEPUDI VIJAY BABU", name: "DONEPUDI VIJAY BABU", dept: "AIR 681" ,toppersupsc: "toppersupsc",cont:"Sociology TS" },
    { Image: upscpic161, alt: "BISEN SACHIN GUNWANTRAO", name: "BISEN SACHIN GUNWANTRAO", dept: "AIR 688" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic162, alt: "KARAN AYAPPA C R", name: "KARAN AYAPPA C R", dept: "AIR 691" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic163, alt: "NAGA RAJA NAIK BANOTHU", name: "NAGA RAJA NAIK BANOTHU", dept: "AIR 697" ,toppersupsc: "toppersupsc",cont:"Moksha AIMT, CivilIASation" },
    { Image: upscpic164, alt: "M VENKATESH PRASAD SAGAR", name: "M VENKATESH PRASAD SAGAR", dept: "AIR 700" ,toppersupsc: "toppersupsc",cont:"Moksha AIMT, CivilIASation" },
    { Image: upscpic165, alt: "ANJALI P", name: "ANJALI P", dept: "AIR 702" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic166, alt: "ABHAY DESHMUKH", name: "ABHAY DESHMUKH", dept: "AIR 704" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic167, alt: "MADHU SURYA M", name: "MADHU SURYA M", dept: "AIR 708" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic168, alt: "JANARDAN YADAV", name: "JANARDAN YADAV", dept: "AIR 710" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic169, alt: "VISHAL MAHAR", name: "VISHAL MAHAR", dept: "AIR 714" ,toppersupsc: "toppersupsc",cont:"CivilIASation" },
    { Image: upscpic170, alt: "KARTIK KANSAL", name: "KARTIK KANSAL", dept: "AIR 717" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans" },
    { Image: upscpic171, alt: "ARAVINDHAN B", name: "ARAVINDHAN B", dept: "AIR 721" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan" },
    { Image: upscpic172, alt: "NIKHIL M R", name: "NIKHIL M R", dept: "AIR 724" ,toppersupsc: "toppersupsc",cont:"Moksha AIMT, CivilIASation" },
    { Image: upscpic173, alt: "MOHANAPOURANI S G", name: "MOHANAPOURANI S G", dept: "AIR 726" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan, Agriculture TS,CivilIASation" },
    { Image: upscpic174, alt: "RAJURKAR ATUL ANIL", name: "RAJURKAR ATUL ANIL", dept: "AIR 727" ,toppersupsc: "toppersupsc",cont:"Prestorming" },
    { Image: upscpic175, alt: "AJAY R RAJ", name: "AJAY R RAJ", dept: "AIR 730" ,toppersupsc: "toppersupsc",cont:"Sociology Freshers & CivilIASation" },
    { Image: upscpic176, alt: "SURESHKUMAR M", name: "SURESHKUMAR M", dept: "AIR 732" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic177, alt: "SUMIT KUMAR SINGH", name: "SUMIT KUMAR SINGH", dept: "AIR 741" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic178, alt: "SARAVANAKUMAR T", name: "SARAVANAKUMAR T", dept: "AIR 745" ,toppersupsc: "toppersupsc",cont:"Sociology Class , SIA Mains - Naan Mudhalvan, Sociology TS,CivilIASation" },
    { Image: upscpic179, alt: "PATEL SHRITESH BHUPENDRA", name: "PATEL SHRITESH BHUPENDRA", dept: "AIR 746" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic180, alt: "APEKSH RAJ JAKHAR", name: "APEKSH RAJ JAKHAR", dept: "AIR 747" ,toppersupsc: "toppersupsc",cont:" Moksha AIMT, CivilIASation" },
    { Image: upscpic181, alt: "K HARIKRISHNAN", name: "K HARIKRISHNAN", dept: "AIR 755" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic182, alt: "PANKAJ SONI", name: "PANKAJ SONI", dept: "AIR 757" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic183, alt: "KIRUTHIKA M", name: "KIRUTHIKA M", dept: "AIR 769" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic184, alt: "VIKAS YADAV", name: "VIKAS YADAV", dept: "AIR 776" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans, Psychology TS & CivilIASation" },
    { Image: upscpic185, alt: "PRAVEEN KUMAR S", name: "PRAVEEN KUMAR S", dept: "AIR 778" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan, CivilIASation, Sociology TS" },
    { Image: upscpic186, alt: "FELIX GABRIEL MARK D", name: "FELIX GABRIEL MARK D", dept: "AIR 783" ,toppersupsc: "toppersupsc",cont:"CivilIASation, Mainstorming, Prestorming" },
    { Image: upscpic187, alt: "HARIKRISHNAN K", name: "HARIKRISHNAN K", dept: "AIR 784" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic188, alt: "RAJDEEP GHOSH", name: "RAJDEEP GHOSH", dept: "AIR 789" ,toppersupsc: "toppersupsc",cont:"Moksha Veterans,Sociology Veterans, CivilIASation" },
    { Image: upscpic189, alt: "RIYAZ WATSON J", name: "RIYAZ WATSON J", dept: "AIR 791" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan, Sociology TS 2023, CivilIASation" },
    { Image: upscpic190, alt: "HEMASWETHA P", name: "HEMASWETHA P", dept: "AIR 794" ,toppersupsc: "toppersupsc",cont:"GSPCM (2018-19)" },
    { Image: upscpic191, alt: "PRANAV P MANANGATH", name: "PRANAV P MANANGATH", dept: "AIR 800" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic192, alt: "MAYANK BHUSHAN SINGH", name: "MAYANK BHUSHAN SINGH", dept: "AIR 804" ,toppersupsc: "toppersupsc",cont:" Sociology Veterans" },
    { Image: upscpic193, alt: "VISHALI P", name: "VISHALI P", dept: "AIR 805" ,toppersupsc: "toppersupsc",cont:"Sociology Freshers, Sociology class, CivilIASation" },
    { Image: upscpic194, alt: "SANKAR PANDIARAJ", name: "SANKAR PANDIARAJ", dept: "AIR 807" ,toppersupsc: "toppersupsc",cont:" SIA Mains - Naan Mudhalvan, CivilIASation, Mainstorming 2020" },
    { Image: upscpic195, alt: "ADITI PATEL", name: "ADITI PATEL", dept: "AIR 808" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic196, alt: "ASHISH JAGRAWAL", name: "ASHISH JAGRAWAL", dept: "AIR 813" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic197, alt: "NAVEENASHRI S", name: "NAVEENASHRI S", dept: "AIR 816" ,toppersupsc: "toppersupsc",cont:" GSPCM , Moksha AIMT, CivilIASation" },
    { Image: upscpic198, alt: "VAIBHAV VISHAL", name: "VAIBHAV VISHAL", dept: "AIR 819" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic199, alt: "LALIT KUMAR", name: "LALIT KUMAR", dept: "AIR 825" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic200, alt: "MADHAN VARMA P", name: "MADHAN VARMA P", dept: "AIR 827" ,toppersupsc: "toppersupsc",cont:"CivilIASation, Prestorming 2017, Mainstorming 2019" },
    { Image: upscpic201, alt: "SUDHANSHU RANJAN", name: "SUDHANSHU RANJAN", dept: "AIR 828" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic202, alt: "JASPREET KAUR", name: "JASPREET KAUR", dept: "AIR 829" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic203, alt: "SAJEEV P", name: "SAJEEV P", dept: "AIR 838" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan,Sociology TS, CivilIASation" },
    { Image: upscpic204, alt: "VIKAS MEENA", name: "VIKAS MEENA", dept: "AIR 845" ,toppersupsc: "toppersupsc",cont:"Sociology Freshers, CivilIASation" },
    { Image: upscpic205, alt: "SHUBHAM ANAND", name: "SHUBHAM ANAND", dept: "AIR 851" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic206, alt: "ANKIT JARWAL", name: "ANKIT JARWAL", dept: "AIR 852" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic207, alt: "JAI PARMAR", name: "JAI PARMAR", dept: "AIR 854" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic208, alt: "BENDUKURI MAURYA TEJ", name: "BENDUKURI MAURYA TEJ", dept: "AIR 856" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic209, alt: "ANIKET RANJAN", name: "ANIKET RANJAN", dept: "AIR 857" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic210, alt: "TAMILARASI R", name: "TAMILARASI R", dept: "AIR 861" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic211, alt: "KIRAN P", name: "KIRAN P", dept: "AIR 862" ,toppersupsc: "toppersupsc",cont:"Moksha AIMT, SIA Mains - Naan Mudhalvan,Anthropology 2021, CivilIASation" },
    { Image: upscpic212, alt: "KAJAL MOTHIYA", name: "KAJAL MOTHIYA", dept: "AIR 864" ,toppersupsc: "toppersupsc",cont:" Moksha AIMT" },
    { Image: upscpic213, alt: "VAIBHAV RAJ SINGH", name: "VAIBHAV RAJ SINGH", dept: "AIR 883" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic214, alt: "NIHARIKA ARYA", name: "NIHARIKA ARYA", dept: "AIR 885" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic215, alt: "DIWAKAR KUMAR", name: "DIWAKAR KUMAR", dept: "AIR 891" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic216, alt: "SOUNDARIYA M", name: "SOUNDARIYA M", dept: "AIR 897" ,toppersupsc: "toppersupsc",cont:"SIA Mains - Naan Mudhalvan,Geography TS, CivilIASation" },
    { Image: upscpic217, alt: "R SRIKANTH", name: "R SRIKANTH", dept: "AIR 904" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic218, alt: "PARGI BHARADHWAJ", name: "PARGI BHARADHWAJ", dept: "AIR 905" ,toppersupsc: "toppersupsc",cont:" Sociology" },
    { Image: upscpic219, alt: "VINUTHA G R", name: "VINUTHA G R", dept: "AIR 906" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic220, alt: "RACHANA MEENA", name: "RACHANA MEENA", dept: "AIR 907" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic221, alt: "HANAMANTAPPA NANDI", name: "HANAMANTAPPA NANDI", dept: "AIR 910" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic222, alt: "GOURAV SABHARWAL", name: "GOURAV SABHARWAL", dept: "AIR 914" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic223, alt: "PRATHAMESH SUNDER BORADE", name: "PRATHAMESH SUNDER BORADE", dept: "AIR 926" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic224, alt: "JEETKUMAR NAMHA", name: "JEETKUMAR NAMHA", dept: "AIR 929" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic225, alt: "ABHIJEET NAVRATNA", name: "ABHIJEET NAVRATNA", dept: "AIR 932" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic226, alt: "ABHISHEK BAINADA", name: "ABHISHEK BAINADA", dept: "AIR 935" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic227, alt: "BANOTHU SRINIKESH NAIK", name: "BANOTHU SRINIKESH NAIK", dept: "AIR 938" ,toppersupsc: "toppersupsc",cont:" Moksha AIMT, CivilIASation" },
    { Image: upscpic228, alt: "PRASHANT MEENA", name: "PRASHANT MEENA", dept: "AIR 941" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic229, alt: "CHALAVADI SRAVANA SOUMYA", name: "CHALAVADI SRAVANA SOUMYA", dept: "AIR 951" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic230, alt: "LOKENDRA KUMAR", name: "LOKENDRA KUMAR", dept: "AIR 954" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic231, alt: "VISHAKHA KADAM", name: "VISHAKHA KADAM", dept: "AIR 962" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic232, alt: "LAVANYA SP", name: "LAVANYA SP", dept: "AIR 969" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic233, alt: "RASHMI G", name: "RASHMI G", dept: "AIR 976" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic234, alt: "LAXMI", name: "LAXMI", dept: "AIR 977" ,toppersupsc: "toppersupsc",cont:" Sociology class 2022 , CivilIASation , Sociology TS 2024," },
    { Image: upscpic235, alt: "ABHIJEET MALLICK", name: "ABHIJEET MALLICK", dept: "AIR 979" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic236, alt: "SANDIP SINGH", name: "SANDIP SINGH", dept: "AIR 981" ,toppersupsc: "toppersupsc",cont:" Prelims MT, CivilIASation" },
    { Image: upscpic237, alt: "DHANYA K S", name: "DHANYA K S", dept: "AIR 982" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic238, alt: "JITIN GUPTA", name: "JITIN GUPTA", dept: "AIR 992" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
    { Image: upscpic239, alt: "ABHISHEK NARAYAN SINGH", name: "ABHISHEK NARAYAN SINGH", dept: "AIR 997" ,toppersupsc: "toppersupsc",cont:" CivilIASation" },
  
 
]



const resultimages = [
    { Image: ph1 , alt: "ISHITA KISHORE", name: "ISHITA KISHORE", dept: "AIR 1"  },
    { Image: ph2 , alt: "SMRITI MISHRA", name: "SMRITI MISHRA", dept: "AIR 4"  },
    { Image: ph3 , alt: "ANIRUDDH YADAV", name: "ANIRUDDH YADAV", dept: "AIR 8"  },
    { Image: ph4 , alt: "KANIKA GOYAL", name: "KANIKA GOYAL", dept: "AIR 9"  },
    { Image: ph5 , alt: "RAHUL SRIVASTAVA", name: "RAHUL SRIVASTAVA", dept: "AIR 10"  },
    { Image: ph6 , alt: "ABHINAV SIWACH", name: "ABHINAV SIWACH", dept: "AIR 12"  },
    { Image: ph7 , alt: "KRITIKA GOYAL", name: "KRITIKA GOYAL", dept: "AIR 14"  },
    { Image: ph8 , alt: "SHIVAM YADAV", name: "SHIVAM YADAV", dept: "AIR 21"  },
    { Image: ph9 , alt: "G V S PAVANDATTA", name: "G V S PAVANDATTA", dept: "AIR 22"  },
    { Image: ph10 , alt: "VAISHALI", name: "VAISHALI", dept: "AIR 23"  },
    { Image: ph11 , alt: "YADAV SURYABHAN ACHCHHELAL", name: "YADAV SURYABHAN ACHCHHELAL", dept: "AIR 27"  },
    { Image: ph12 , alt: "PREKSHA AGRAWAL", name: "PREKSHA AGRAWAL", dept: "AIR 30"  },
    { Image: ph13 , alt: "PRIYANSHA GARG", name: "PRIYANSHA GARG", dept: "AIR 31"  },
    { Image: ph14 , alt: "AJMERA SANKETH KUMAR", name: "AJMERA SANKETH KUMAR", dept: "AIR 35"  },
    { Image: ph15 , alt: "ARYA V M", name: "ARYA V M", dept: "AIR 36"  },
    { Image: ph16 , alt: "GARIMA NARULA", name: "GARIMA NARULA", dept: "AIR 39"  },
    { Image: ph17 , alt: "SRI SAI ASHRITH SHAKHAMURI", name: "SRI SAI ASHRITH SHAKHAMURI", dept: "AIR 40"  },
    { Image: ph18 , alt: "SHUBHAM", name: "SHUBHAM", dept: "AIR 41"  },
    { Image: ph19 , alt: "PRANITA DASH", name: "PRANITA DASH", dept: "AIR 42"  },
    { Image: ph20 , alt: "MANAN AGARWAL", name: "MANAN AGARWAL", dept: "AIR 46"  },
    { Image: ph21 , alt: "H S BHAVANA", name: "H S BHAVANA", dept: "AIR 55"  },
    { Image: ph22 , alt: "ARNAV MISHRA", name: "ARNAV MISHRA", dept: "AIR 56"  },
    { Image: ph23 , alt: "ADITI VARSHNEY", name: "ADITI VARSHNEY", dept: "AIR 57"  },
    { Image: ph24 , alt: "VAISHNAVI PAUL", name: "VAISHNAVI PAUL", dept: "AIR 62"  },
    { Image: ph25 , alt: "ANIRUDHA PANDEY", name: "ANIRUDHA PANDEY", dept: "AIR 64"  },
    { Image: ph26 , alt: "KASTURI PANDA", name: "KASTURI PANDA", dept: "AIR 67"  },
    { Image: ph27 , alt: "AADITYA SHARMA", name: "AADITYA SHARMA", dept: "AIR 70"  },
    { Image: ph28 , alt: "PALLAVI MISHRA", name: "PALLAVI MISHRA", dept: "AIR 73"  },
    { Image: ph29 , alt: "CHANDRAKANT BAGORIA", name: "CHANDRAKANT BAGORIA", dept: "AIR 75"  },
    { Image: ph30 , alt: "DABHOLKAR VASANT PRASAD", name: "DABHOLKAR VASANT PRASAD", dept: "AIR 76"  },
    { Image: ph31 , alt: "ANUJA TRIVEDI", name: "ANUJA TRIVEDI", dept: "AIR 80"  },
    { Image: ph32 , alt: "AYAN JAIN", name: "AYAN JAIN", dept: "AIR 87"  },
    { Image: ph33 , alt: "PRINCE KUMAR", name: "PRINCE KUMAR", dept: "AIR 89"  },
    { Image: ph34 , alt: "NITISH MAURIYA", name: "NITISH MAURIYA", dept: "AIR 90"  },
    { Image: ph35 , alt: "JATIN JAIN", name: "JATIN JAIN", dept: "AIR 91"  },
    { Image: ph36 , alt: "SANCHIT SHARMA", name: "SANCHIT SHARMA", dept: "AIR 92"  },
    { Image: ph37 , alt: "PRATEEK SINGH", name: "PRATEEK SINGH", dept: "AIR 93"  },
    { Image: ph38 , alt: "DIVYANSHI SINGLA", name: "DIVYANSHI SINGLA", dept: "AIR 95"  },
    { Image: ph39 , alt: "ANKIT", name: "ANKIT", dept: "AIR 99"  },
    { Image: ph40 , alt: "JAIN JAINOM MAHENDRAKUMAR", name: "JAIN JAINOM MAHENDRAKUMAR", dept: "AIR 103"  },
    { Image: ph41 , alt: "VAIBHAV PRIYA", name: "VAIBHAV PRIYA", dept: "AIR 104"  },
    { Image: ph42 , alt: "SIDDHARTH K MISRA", name: "SIDDHARTH K MISRA", dept: "AIR 106"  },
    { Image: ph43 , alt: "JARAD PRATIK ANIL", name: "JARAD PRATIK ANIL", dept: "AIR 112"  },
    { Image: ph44 , alt: "AASHNA CHAUDHARY", name: "AASHNA CHAUDHARY", dept: "AIR 116"  },
    { Image: ph45 , alt: "RAMAKRISHNASAMY R", name: "RAMAKRISHNASAMY R", dept: "AIR 117"  },
    { Image: ph46 , alt: "MAYANK MADHAV", name: "MAYANK MADHAV", dept: "AIR 119"  },
    { Image: ph47 , alt: "SHREYA TYAGI", name: "SHREYA TYAGI", dept: "AIR 123"  },
    { Image: ph48 , alt: "SANKET KUMAR", name: "SANKET KUMAR", dept: "AIR 128"  },
    { Image: ph49 , alt: "PREETI KUMARI", name: "PREETI KUMARI", dept: "AIR 130"  },
    { Image: ph50 , alt: "ANUGU SHIVA MARUTHI REDDY", name: "ANUGU SHIVA MARUTHI REDDY", dept: "AIR 132"  },
    { Image: ph51 , alt: "ARUN BALGOTRA", name: "ARUN BALGOTRA", dept: "AIR 134"  },
    { Image: ph52 , alt: "ABHINAV DWIVEDI", name: "ABHINAV DWIVEDI", dept: "AIR 137"  },
    { Image: ph53 , alt: "SRISHTI BHATT", name: "SRISHTI BHATT", dept: "AIR 138"  },
    { Image: ph54 , alt: "KHUSHBOO OBEROI", name: "KHUSHBOO OBEROI", dept: "AIR 139"  },
    { Image: ph55 , alt: "KRISHNA CHANDRA GUPTA", name: "KRISHNA CHANDRA GUPTA", dept: "AIR 142"  },
    { Image: ph56 , alt: "NEEPA MANOCHA", name: "NEEPA MANOCHA", dept: "AIR 144"  },
    { Image: ph57 , alt: "KAYANDEPATIL GAURAV GANGADHAR", name: "KAYANDEPATIL GAURAV GANGADHAR", dept: "AIR 146"  },
    { Image: ph58 , alt: "B SARAVANAN", name: "B SARAVANAN", dept: "AIR 147"  },
    { Image: ph59 , alt: "MADHAV UPADHYAY", name: "MADHAV UPADHYAY", dept: "AIR 148"  },
    { Image: ph60 , alt: "DEEPIKA AGARWAL", name: "DEEPIKA AGARWAL", dept: "AIR 151"  },
    { Image: ph61 , alt: "AAMIR KHAN", name: "AAMIR KHAN", dept: "AIR 154"  },
    { Image: ph62 , alt: "MELVYN VARGHESE", name: "MELVYN VARGHESE", dept: "AIR 155"  },
    { Image: ph63 , alt: "SURBHI PATHAK", name: "SURBHI PATHAK", dept: "AIR 156"  },
    { Image: ph64 , alt: "CHAITANYA KHEMANI", name: "CHAITANYA KHEMANI", dept: "AIR 158"  },
    { Image: ph65 , alt: "MEERA P R", name: "MEERA P R", dept: "AIR 160"  },
    { Image: ph66 , alt: "AMBIKA RAINA", name: "AMBIKA RAINA", dept: "AIR 164"  },
    { Image: ph67 , alt: "SHRUSTI JAIN", name: "SHRUSTI JAIN", dept: "AIR 165"  },
    { Image: ph68 , alt: "HARSHIT GOEL", name: "HARSHIT GOEL", dept: "AIR 166"  },
    { Image: ph69 , alt: "AKSHAYA B", name: "AKSHAYA B", dept: "AIR 168"  },
    { Image: ph70 , alt: "AYUSH GOEL", name: "AYUSH GOEL", dept: "AIR 171"  },
    { Image: ph71 , alt: "MALAVIKA G NAIR", name: "MALAVIKA G NAIR", dept: "AIR 172"  },
    { Image: ph72 , alt: "NATASHA GOYAL B", name: "NATASHA GOYAL B", dept: "AIR 175"  },
    { Image: ph73 , alt: "LAXMIPRIYA UPADHYAYA", name: "LAXMIPRIYA UPADHYAYA", dept: "AIR 176"  },
    { Image: ph74 , alt: "ABHISHEK KUMAR CHATURVEDI", name: "ABHISHEK KUMAR CHATURVEDI", dept: "AIR 179"  },
    { Image: ph75 , alt: "KUSH MISHRA", name: "KUSH MISHRA", dept: "AIR 182"  },
    { Image: ph76 , alt: "AYASHA FATIMA", name: "AYASHA FATIMA", dept: "AIR 184"  },
    { Image: ph77 , alt: "ANUNAY ANAND", name: "ANUNAY ANAND", dept: "AIR 185"  },
    { Image: ph78 , alt: "MAYANK MUDGIL", name: "MAYANK MUDGIL", dept: "AIR 187"  },
    { Image: ph79 , alt: "AAYUSHI BANSAL", name: "AAYUSHI BANSAL", dept: "AIR 188"  },
    { Image: ph80 , alt: "SHAIK HABEEBULLA", name: "SHAIK HABEEBULLA", dept: "AIR 189"  },
    { Image: ph81 , alt: "SHREY SHASHANK", name: "SHREY SHASHANK", dept: "AIR 192"  },
    { Image: ph82 , alt: "MOHIT GUPTA", name: "MOHIT GUPTA", dept: "AIR 195"  },
    { Image: ph83 , alt: "SURAJ D", name: "SURAJ D", dept: "AIR 197"  },
    { Image: ph84 , alt: "MAHESH KUMAR KAMTAM", name: "MAHESH KUMAR KAMTAM", dept: "AIR 200"  },
    { Image: ph85 , alt: "ARANKSHA YADAV", name: "ARANKSHA YADAV", dept: "AIR 201"  },
    { Image: ph86 , alt: "AAKANSHA ANAND", name: "AAKANSHA ANAND", dept: "AIR 205"  },
    { Image: ph87 , alt: "MEHTA KEVAL NILESH", name: "MEHTA KEVAL NILESH", dept: "AIR 206"  },
    { Image: ph88 , alt: "ARPIT R PARAKH", name: "ARPIT R PARAKH", dept: "AIR 207"  },
    { Image: ph89 , alt: "SONU KUMARI", name: "SONU KUMARI", dept: "AIR 208"  },
    { Image: ph90 , alt: "AKASH A L", name: "AKASH A L", dept: "AIR 210"  },
    { Image: ph91 , alt: "P SRAVAN KUMAR", name: "P SRAVAN KUMAR", dept: "AIR 222"  },
    { Image: ph92 , alt: "ASWINI G", name: "ASWINI G", dept: "AIR 229"  },
    { Image: ph93 , alt: "ANUGRAHA V", name: "ANUGRAHA V", dept: "AIR 232"  },
    { Image: ph94 , alt: "NANDAGOPAN M", name: "NANDAGOPAN M", dept: "AIR 233"  },
    { Image: ph95 , alt: "ISHAN SINHA", name: "ISHAN SINHA", dept: "AIR 234"  },
    { Image: ph96 , alt: "SIVA RANJINI", name: "SIVA RANJINI", dept: "AIR 235"  },
    { Image: ph97 , alt: "CHALUVARAJU R", name: "CHALUVARAJU R", dept: "AIR 238"  },
    { Image: ph98 , alt: "ANUPRIYA CHOUDHARY", name: "ANUPRIYA CHOUDHARY", dept: "AIR 239"  },
    { Image: ph99 , alt: "KASIRAJU PAVANA SAI SAHITHYA", name: "KASIRAJU PAVANA SAI SAHITHYA", dept: "AIR 243"  },
    { Image: ph100 , alt: "KAVYA C", name: "KAVYA C", dept: "AIR 244"  },
    { Image: ph101 , alt: "PRAPANJ R", name: "PRAPANJ R", dept: "AIR 245"  },
    { Image: ph102 , alt: "KUNAL AGGARWAL", name: "KUNAL AGGARWAL", dept: "AIR 247"  },
    { Image: ph103 , alt: "SUSHREE SUVANGI KHUNTIA", name: "SUSHREE SUVANGI KHUNTIA", dept: "AIR 248"  },
    { Image: ph104 , alt: "NAVITA KUMARI", name: "NAVITA KUMARI", dept: "AIR 251"  },
    { Image: ph105 , alt: "CIBILU PRADEEP", name: "CIBILU PRADEEP", dept: "AIR 253"  },
    { Image: ph106 , alt: "FEBIN JOSE THOMAS", name: "FEBIN JOSE THOMAS", dept: "AIR 254"  },
    { Image: ph107 , alt: "DRISHTI JAISWAL", name: "DRISHTI JAISWAL", dept: "AIR 255"  },
    { Image: ph108 , alt: "ANKUR KUMAR", name: "ANKUR KUMAR", dept: "AIR 257"  },
    { Image: ph109 , alt: "SATYA PRAKASH MISHRA", name: "SATYA PRAKASH MISHRA", dept: "AIR 261"  },
    { Image: ph110 , alt: "BHEDA DUSHYANT PRAVINKUMAR", name: "BHEDA DUSHYANT PRAVINKUMAR", dept: "AIR 262"  },
    { Image: ph111 , alt: "SHUBHAM KUMAR YADAV", name: "SHUBHAM KUMAR YADAV", dept: "AIR 263"  },
    { Image: ph112 , alt: "BHUVI GUPTA", name: "BHUVI GUPTA", dept: "AIR 264"  },
    { Image: ph113 , alt: "TEJAS AGNIHOTRI", name: "TEJAS AGNIHOTRI", dept: "AIR 266"  },
    { Image: ph114 , alt: "MUKUND SINGH CHAHAR", name: "MUKUND SINGH CHAHAR", dept: "AIR 273"  },
    { Image: ph115 , alt: "LOVISH GARG", name: "LOVISH GARG", dept: "AIR 275"  },
    { Image: ph116 , alt: "ANIMESH SINGH", name: "ANIMESH SINGH", dept: "AIR 282"  },
    { Image: ph117 , alt: "UTKARSH AGRAWAL", name: "UTKARSH AGRAWAL", dept: "AIR 286"  },
    { Image: ph118 , alt: "HIMANSHU MANGAL", name: "HIMANSHU MANGAL", dept: "AIR 288"  },
    { Image: ph119 , alt: "HARINI K R", name: "HARINI K R", dept: "AIR 289"  },
    { Image: ph120 , alt: "ESHANI ANAND", name: "ESHANI ANAND", dept: "AIR 291"  },
    { Image: ph121 , alt: "GRANDHE SAIKRISHNA", name: "GRANDHE SAIKRISHNA", dept: "AIR 293"  },
    { Image: ph122 , alt: "SAKSHI MISHRA", name: "SAKSHI MISHRA", dept: "AIR 299"  },
    { Image: ph123 , alt: "ADITYA PANDEY", name: "ADITYA PANDEY", dept: "AIR 301"  },
    { Image: ph124 , alt: "ANSHIKA JAIN", name: "ANSHIKA JAIN", dept: "AIR 306"  },
    { Image: ph125 , alt: "SHIVAM KUMAR", name: "SHIVAM KUMAR", dept: "AIR 309"  },
    { Image: ph126 , alt: "HARSH MANDLIK", name: "HARSH MANDLIK", dept: "AIR 310"  },
    { Image: ph127 , alt: "SHASHANK GUPTA", name: "SHASHANK GUPTA", dept: "AIR 312"  },
    { Image: ph128 , alt: "K N CHANDANA JAHNAVI", name: "K N CHANDANA JAHNAVI", dept: "AIR 313"  },
    { Image: ph129 , alt: "YOGESH SAINI", name: "YOGESH SAINI", dept: "AIR 323"  },
    { Image: ph130 , alt: "SHUBHAM SINHA", name: "SHUBHAM SINHA", dept: "AIR 325"  },
    { Image: ph131 , alt: "NISHANT", name: "NISHANT", dept: "AIR 330"  },
    { Image: ph132 , alt: "AYUSHI PRADHAN", name: "AYUSHI PRADHAN", dept: "AIR 334"  },
    { Image: ph133 , alt: "PRANJAL JAIN", name: "PRANJAL JAIN", dept: "AIR 335"  },
    { Image: ph134 , alt: "UTKARSH TRIPATHI", name: "UTKARSH TRIPATHI", dept: "AIR 336"  },
    { Image: ph135 , alt: "SHIVANSH AGARWAL", name: "SHIVANSH AGARWAL", dept: "AIR 337"  },
    { Image: ph136 , alt: "AAKANKSHA SINGH", name: "AAKANKSHA SINGH", dept: "AIR 339"  },
    { Image: ph137 , alt: "TUSHAR SHARMA", name: "TUSHAR SHARMA", dept: "AIR 340"  },
    { Image: ph138 , alt: "DHAMINI M DAS", name: "DHAMINI M DAS", dept: "AIR 345"  },
    { Image: ph139 , alt: "DIGVIJAY SINGH", name: "DIGVIJAY SINGH", dept: "AIR 347"  },
    { Image: ph140 , alt: "ANIKET DNYANESHWAR HIRDE", name: "ANIKET DNYANESHWAR HIRDE", dept: "AIR 349"  },
    { Image: ph141 , alt: "SANSKRITI TRIVEDY", name: "SANSKRITI TRIVEDY", dept: "AIR 352"  },
    { Image: ph142 , alt: "RASHIDA KHATOON", name: "RASHIDA KHATOON", dept: "AIR 354"  },
    { Image: ph143 , alt: "ANJANA KRISHNA VS", name: "ANJANA KRISHNA VS", dept: "AIR 355"  },
    { Image: ph144 , alt: "KUNAL JAIN", name: "KUNAL JAIN", dept: "AIR 356"  },
    { Image: ph145 , alt: "VINOTHINI C", name: "VINOTHINI C", dept: "AIR 360"  },
    { Image: ph146 , alt: "SHRUTI YARAGATTI S", name: "SHRUTI YARAGATTI S", dept: "AIR 362"  },
    { Image: ph147 , alt: "ROMIL DWIVEDI", name: "ROMIL DWIVEDI", dept: "AIR 364"  },
    { Image: ph148 , alt: "MADHUSREE", name: "MADHUSREE", dept: "AIR 365"  },
    { Image: ph149 , alt: "HARISHANKAR GANESAN", name: "HARISHANKAR GANESAN", dept: "AIR 367"  },
    { Image: ph150 , alt: "GARUD SANKET SUNIL", name: "GARUD SANKET SUNIL", dept: "AIR 370"  },
    { Image: ph151 , alt: "A JHA", name: "A JHA", dept: "AIR 371"  },
    { Image: ph152 , alt: "DIKSHA RAI", name: "DIKSHA RAI", dept: "AIR 374"  },
    { Image: ph153 , alt: "RAJAT SINGH", name: "RAJAT SINGH", dept: "AIR 379"  },
    { Image: ph154 , alt: "MANNAT LUTHRA", name: "MANNAT LUTHRA", dept: "AIR 382"  },
    { Image: ph155 , alt: "EPPALAPALLY SUSMITHA", name: "EPPALAPALLY SUSMITHA", dept: "AIR 384"  },
    { Image: ph156 , alt: "POOJA M", name: "POOJA M", dept: "AIR 390"  },
    { Image: ph157 , alt: "VIRUPAKSH VS KACHWAHA", name: "VIRUPAKSH VS KACHWAHA", dept: "AIR 392"  },
    { Image: ph158 , alt: "VISHNU SASIKUMAR", name: "VISHNU SASIKUMAR", dept: "AIR 394"  },
    { Image: ph159 , alt: "AIMAN RIZWAN", name: "AIMAN RIZWAN", dept: "AIR 398"  },
    { Image: ph160 , alt: "YASH PAL SINGH", name: "YASH PAL SINGH", dept: "AIR 399"  },
    { Image: ph161 , alt: "ATUL SAGAR", name: "ATUL SAGAR", dept: "AIR 403"  },
    { Image: ph162 , alt: "ISHAN AGARWAL", name: "ISHAN AGARWAL", dept: "AIR 409"  },
    { Image: ph163 , alt: "DONGRE REVAIAH", name: "DONGRE REVAIAH", dept: "AIR 410"  },
    { Image: ph164 , alt: "ANJIT A NAYAR", name: "ANJIT A NAYAR", dept: "AIR 412"  },
    { Image: ph165 , alt: "SHREYANSH SURANA", name: "SHREYANSH SURANA", dept: "AIR 413"  },
    { Image: ph166 , alt: "CHANDRESHKUMAR SHANKHALA", name: "CHANDRESHKUMAR SHANKHALA", dept: "AIR 414"  },
    { Image: ph167 , alt: "HARSHVARDHAN SINGH", name: "HARSHVARDHAN SINGH", dept: "AIR 418"  },
    { Image: ph168 , alt: "ARCHIT DHOOPAR", name: "ARCHIT DHOOPAR", dept: "AIR 424"  },
    { Image: ph169 , alt: "CH SHRAVAN KUMAR REDDY", name: "CH SHRAVAN KUMAR REDDY", dept: "AIR 426"  },
    { Image: ph170 , alt: "VAISHALI R", name: "VAISHALI R", dept: "AIR 427"  },
    { Image: ph171 , alt: "ANKIT YADAV", name: "ANKIT YADAV", dept: "AIR 429"  },
    { Image: ph172 , alt: "ARUN", name: "ARUN", dept: "AIR 436"  },
    { Image: ph173 , alt: "SAHIL KUMAR", name: "SAHIL KUMAR", dept: "AIR 438"  },
    { Image: ph174 , alt: "SWATI SHEEMAR", name: "SWATI SHEEMAR", dept: "AIR 439"  },
    { Image: ph175 , alt: "MADHIVADHANI R", name: "MADHIVADHANI R", dept: "AIR 447"  },
    { Image: ph176 , alt: "BHANU PRAKASH J", name: "BHANU PRAKASH J", dept: "AIR 448"  },
    { Image: ph177 , alt: "ANJALI SHARMA", name: "ANJALI SHARMA", dept: "AIR 450"  },
    { Image: ph178 , alt: "NITIN CHOUDHARY", name: "NITIN CHOUDHARY", dept: "AIR 451"  },
    { Image: ph179 , alt: "SWATHIKA R P", name: "SWATHIKA R P", dept: "AIR 456"  },
    { Image: ph180 , alt: "CHANAKYA VUDAYAGIRI", name: "CHANAKYA VUDAYAGIRI", dept: "AIR 459"  },
    { Image: ph181 , alt: "PATHIPAKA SAIKIRAN", name: "PATHIPAKA SAIKIRAN", dept: "AIR 460"  },
    { Image: ph182 , alt: "ARUNKUMAR S", name: "ARUNKUMAR S", dept: "AIR 461"  },
    { Image: ph183 , alt: "BOLLIPALLI VINUTNA", name: "BOLLIPALLI VINUTNA", dept: "AIR 462"  },
    { Image: ph184 , alt: "C SAMEER RAJA", name: "C SAMEER RAJA", dept: "AIR 464"  },
    { Image: ph185 , alt: "VIKAS GUPTA", name: "VIKAS GUPTA", dept: "AIR 468"  },
    { Image: ph186 , alt: "BODDU HEMANTH", name: "BODDU HEMANTH", dept: "AIR 469"  },
    { Image: ph187 , alt: "LAKSHMI PRABHA A", name: "LAKSHMI PRABHA A", dept: "AIR 472"  },
    { Image: ph188 , alt: "PARIHAR SHUBHALI LAXMIKANT", name: "PARIHAR SHUBHALI LAXMIKANT", dept: "AIR 473"  },
    { Image: ph189 , alt: "MOHD IRFAN", name: "MOHD IRFAN", dept: "AIR 476"  },
    { Image: ph190 , alt: "ABHISHEK VASHISHTHA", name: "ABHISHEK VASHISHTHA", dept: "AIR 479"  },
    { Image: ph191 , alt: "GOPIKRISHNA B", name: "GOPIKRISHNA B", dept: "AIR 480"  },
    { Image: ph192 , alt: "C SARAVANAN", name: "C SARAVANAN", dept: "AIR 487"  },
    { Image: ph193 , alt: "KARTHIK B", name: "KARTHIK B", dept: "AIR 488"  },
    { Image: ph194 , alt: "SWATI SANDEEP", name: "SWATI SANDEEP", dept: "AIR 490"  },
    { Image: ph195 , alt: "RAHUL BALHARA", name: "RAHUL BALHARA", dept: "AIR 494"  },
    { Image: ph196 , alt: "VINEY KUMAR YADAV", name: "VINEY KUMAR YADAV", dept: "AIR 496"  },
    { Image: ph197 , alt: "RAHUL KANT", name: "RAHUL KANT", dept: "AIR 497"  },
    { Image: ph198 , alt: "ANUPAM ANAND KISHORE", name: "ANUPAM ANAND KISHORE", dept: "AIR 498"  },
    { Image: ph199 , alt: "AKSHAT TIWARI", name: "AKSHAT TIWARI", dept: "AIR 499"  },
    { Image: ph200 , alt: "DHANUSH KUMAR B S", name: "DHANUSH KUMAR B S", dept: "AIR 501"  },
    { Image: ph201 , alt: "KUMARI SOMEYA", name: "KUMARI SOMEYA", dept: "AIR 502"  },
    { Image: ph202 , alt: "SWAPNIL BAGAL", name: "SWAPNIL BAGAL", dept: "AIR 504"  },
    { Image: ph203 , alt: "BHUVANA PRANITH PAPPULA", name: "BHUVANA PRANITH PAPPULA", dept: "AIR 510"  },
    { Image: ph204 , alt: "POOJA MALANI", name: "POOJA MALANI", dept: "AIR 511"  },
    { Image: ph205 , alt: "MOHIT KUMAR", name: "MOHIT KUMAR", dept: "AIR 512"  },
    { Image: ph206 , alt: "SATHYA PARVATHY R", name: "SATHYA PARVATHY R", dept: "AIR 518"  },
    { Image: ph207 , alt: "EZHILARASAN V", name: "EZHILARASAN V", dept: "AIR 523"  },
    { Image: ph208 , alt: "DANIEL RAJ C", name: "DANIEL RAJ C", dept: "AIR 524"  },
    { Image: ph209 , alt: "SUSHMITHA R", name: "SUSHMITHA R", dept: "AIR 528"  },
    { Image: ph210 , alt: "BHANUPRIYA GURJAR", name: "BHANUPRIYA GURJAR", dept: "AIR 531"  },
    { Image: ph211 , alt: "SHRUTI KAMBOJ", name: "SHRUTI KAMBOJ", dept: "AIR 532"  },
    { Image: ph212 , alt: "MADHAV BHARADWAJ", name: "MADHAV BHARADWAJ", dept: "AIR 536"  },
    { Image: ph213 , alt: "CHOUDHARY SHIPRA VIJAYKUMAR", name: "CHOUDHARY SHIPRA VIJAYKUMAR", dept: "AIR 544"  },
    { Image: ph214 , alt: "DAMERA HIMA VAMSHEE", name: "DAMERA HIMA VAMSHEE", dept: "AIR 548"  },
    { Image: ph215 , alt: "REPUDI NAVEEN CHAKRAVARTHY", name: "REPUDI NAVEEN CHAKRAVARTHY", dept: "AIR 550"  },
    { Image: ph216 , alt: "KIRTHICK VIJAY M", name: "KIRTHICK VIJAY M", dept: "AIR 551"  },
    { Image: ph217 , alt: "PATIL LOKESH MANOHAR", name: "PATIL LOKESH MANOHAR", dept: "AIR 552"  },
    { Image: ph218 , alt: "M BHARGAV", name: "M BHARGAV", dept: "AIR 554"  },
    { Image: ph219 , alt: "GAGAN KUMAR", name: "GAGAN KUMAR", dept: "AIR 556"  },
    { Image: ph220 , alt: "KADAM PRATIKSHA SANJAY", name: "KADAM PRATIKSHA SANJAY", dept: "AIR 560"  },
    { Image: ph221 , alt: "CHANDRA PRAKASH", name: "CHANDRA PRAKASH", dept: "AIR 562"  },
    { Image: ph222 , alt: "ADINATH PADMANNA TAMADADDI", name: "ADINATH PADMANNA TAMADADDI", dept: "AIR 566"  },
    { Image: ph223 , alt: "SAYED MOHAMMED HUSAIN", name: "SAYED MOHAMMED HUSAIN", dept: "AIR 570"  },
    { Image: ph224 , alt: "DEVIPRIYA AJITH", name: "DEVIPRIYA AJITH", dept: "AIR 573"  },
    { Image: ph225 , alt: "SUDHIR KUMAR", name: "SUDHIR KUMAR", dept: "AIR 576"  },
    { Image: ph226 , alt: "S MOHANA PRIYA", name: "S MOHANA PRIYA", dept: "AIR 577"  },
    { Image: ph227 , alt: "SIVAPRAKASH S V", name: "SIVAPRAKASH S V", dept: "AIR 578"  },
    { Image: ph228 , alt: "YERRAMSETTI U S L RAMANI", name: "YERRAMSETTI U S L RAMANI", dept: "AIR 583"  },
    { Image: ph229 , alt: "MARINA VICTOR", name: "MARINA VICTOR", dept: "AIR 585"  },
    { Image: ph230 , alt: "SATISH SHRISHAIL SOMJAL", name: "SATISH SHRISHAIL SOMJAL", dept: "AIR 588"  },
    { Image: ph231 , alt: "SHIDDALINGAPPA K PUJAR", name: "SHIDDALINGAPPA K PUJAR", dept: "AIR 589"  },
    { Image: ph232 , alt: "JOSHI VIKRAM NARASINHA", name: "JOSHI VIKRAM NARASINHA", dept: "AIR 590"  },
    { Image: ph233 , alt: "SHIVAM", name: "SHIVAM", dept: "AIR 591"  },
    { Image: ph234 , alt: "VARUN K GOWDA", name: "VARUN K GOWDA", dept: "AIR 594"  },
    { Image: ph235 , alt: "MUHAMMED AFZEL", name: "MUHAMMED AFZEL", dept: "AIR 599"  },
    { Image: ph236 , alt: "SHRISHTI DEEP", name: "SHRISHTI DEEP", dept: "AIR 600"  },
    { Image: ph237 , alt: "PRADEEP KUMAR BARNWAL", name: "PRADEEP KUMAR BARNWAL", dept: "AIR 601"  },
    { Image: ph238 , alt: "NAMASHAA KESARIA", name: "NAMASHAA KESARIA", dept: "AIR 603"  },
    { Image: ph239 , alt: "BHAVIRI SANTOSH KUMAR", name: "BHAVIRI SANTOSH KUMAR", dept: "AIR 607"  },
    { Image: ph240 , alt: "S MOHAMMED YAKUB", name: "S MOHAMMED YAKUB", dept: "AIR 612"  },
    { Image: ph241 , alt: "RAHUL KUMAR AGRAWAL", name: "RAHUL KUMAR AGRAWAL", dept: "AIR 614"  },
    { Image: ph242 , alt: "MANPREET SINGH", name: "MANPREET SINGH", dept: "AIR 616"  },
    { Image: ph243 , alt: "MEGHANA I N", name: "MEGHANA I N", dept: "AIR 617"  },
    { Image: ph244 , alt: "V SOILEMTHANG VAIPHEI", name: "V SOILEMTHANG VAIPHEI", dept: "AIR 619"  },
    { Image: ph245 , alt: "KACHHAWA ROSHAN KEVALSING", name: "KACHHAWA ROSHAN KEVALSING", dept: "AIR 620"  },
    { Image: ph246 , alt: "SUBBURAJ G", name: "SUBBURAJ G", dept: "AIR 621"  },
    { Image: ph247 , alt: "DEEPESH GAUR", name: "DEEPESH GAUR", dept: "AIR 622"  },
    { Image: ph248 , alt: "ACM ABINESH KUMAR", name: "ACM ABINESH KUMAR", dept: "AIR 629"  },
    { Image: ph249 , alt: "S DEEPTHI CHOWHAN", name: "S DEEPTHI CHOWHAN", dept: "AIR 630"  },
    { Image: ph250 , alt: "ANUSHRI SACHAN", name: "ANUSHRI SACHAN", dept: "AIR 633"  },
    { Image: ph251 , alt: "KORDE PRATIK NANDKUMAR", name: "KORDE PRATIK NANDKUMAR", dept: "AIR 638"  },
    { Image: ph252 , alt: "SHREYA SINGH", name: "SHREYA SINGH", dept: "AIR 639"  },
    { Image: ph253 , alt: "THUMMALA SAIKRISHNA REDDY", name: "THUMMALA SAIKRISHNA REDDY", dept: "AIR 640"  },
    { Image: ph254 , alt: "MOHD SHADAB", name: "MOHD SHADAB", dept: "AIR 642"  },
    { Image: ph255 , alt: "APOORVA MANDA", name: "APOORVA MANDA", dept: "AIR 646"  },
    { Image: ph256 , alt: "AKSHITA YADAV", name: "AKSHITA YADAV", dept: "AIR 649"  },
    { Image: ph257 , alt: "ADITI VERMA", name: "ADITI VERMA", dept: "AIR 652"  },
    { Image: ph258 , alt: "NIMISHAMBA C P", name: "NIMISHAMBA C P", dept: "AIR 659"  },
    { Image: ph259 , alt: "PRATHAMA PRATEEKSHYA PRADHAN", name: "PRATHAMA PRATEEKSHYA PRADHAN", dept: "AIR 670"  },
    { Image: ph260 , alt: "CHANDAN PRASAD", name: "CHANDAN PRASAD", dept: "AIR 671"  },
    { Image: ph261 , alt: "ABHISHEK BIND", name: "ABHISHEK BIND", dept: "AIR 673"  },
    { Image: ph262 , alt: "ARDRA ASOK", name: "ARDRA ASOK", dept: "AIR 681"  },
    { Image: ph263 , alt: "RASHEEK M P", name: "RASHEEK M P", dept: "AIR 682"  },
    { Image: ph264 , alt: "RAHUL R", name: "RAHUL R", dept: "AIR 686"  },
    { Image: ph265 , alt: "JADHAO SUMEDH MILIND", name: "JADHAO SUMEDH MILIND", dept: "AIR 687"  },
    { Image: ph266 , alt: "SHUBHAM MISHRA", name: "SHUBHAM MISHRA", dept: "AIR 688"  },
    { Image: ph267 , alt: "RAMKRISHNA SARAN", name: "RAMKRISHNA SARAN", dept: "AIR 689"  },
    { Image: ph268 , alt: "THANMY M S", name: "THANMY M S", dept: "AIR 690"  },
    { Image: ph269 , alt: "ANJU", name: "ANJU", dept: "AIR 701"  },
    { Image: ph270 , alt: "SHUMAILA CHOUDHARY", name: "SHUMAILA CHOUDHARY", dept: "AIR 703"  },
    { Image: ph271 , alt: "NIHALA K SHEREEF", name: "NIHALA K SHEREEF", dept: "AIR 706"  },
    { Image: ph272 , alt: "AJITH P", name: "AJITH P", dept: "AIR 714"  },
    { Image: ph273 , alt: "SHREY SINGH", name: "SHREY SINGH", dept: "AIR 716"  },
    { Image: ph274 , alt: "DESHMUKH RAJASHREE SHANTARAM", name: "DESHMUKH RAJASHREE SHANTARAM", dept: "AIR 719"  },
    { Image: ph275 , alt: "UMESH MEENA", name: "UMESH MEENA", dept: "AIR 729"  },
    { Image: ph276 , alt: "PALLAVI VIJAYWANSHI", name: "PALLAVI VIJAYWANSHI", dept: "AIR 730"  },
    { Image: ph277 , alt: "T VASUMATHI", name: "T VASUMATHI", dept: "AIR 731"  },
    { Image: ph278 , alt: "TASKEEN KHAN", name: "TASKEEN KHAN", dept: "AIR 736"  },
    { Image: ph279 , alt: "ATUL NIVRUTTIRAO DHAKNE", name: "ATUL NIVRUTTIRAO DHAKNE", dept: "AIR 737"  },
    { Image: ph280 , alt: "RAMDENI SAINATH", name: "RAMDENI SAINATH", dept: "AIR 742"  },
    { Image: ph281 , alt: "MOHAMMED SIDDIQ SHARIFF", name: "MOHAMMED SIDDIQ SHARIFF", dept: "AIR 745"  },
    { Image: ph282 , alt: "BHOR MAHARUDRA JAGANNATH", name: "BHOR MAHARUDRA JAGANNATH", dept: "AIR 750"  },
    { Image: ph283 , alt: "PRADEEP P", name: "PRADEEP P", dept: "AIR 757"  },
    { Image: ph284 , alt: "G AKSHAY DEEPAK", name: "G AKSHAY DEEPAK", dept: "AIR 759"  },
    { Image: ph285 , alt: "AKHILA B S", name: "AKHILA B S", dept: "AIR 760"  },
    { Image: ph286 , alt: "P ASWIN", name: "P ASWIN", dept: "AIR 761"  },
    { Image: ph287 , alt: "KOMAL MEENA", name: "KOMAL MEENA", dept: "AIR 765"  },
    { Image: ph288 , alt: "KARTIKEYA VERMA", name: "KARTIKEYA VERMA", dept: "AIR 767"  },
    { Image: ph289 , alt: "MD BURHAN ZAMAN", name: "MD BURHAN ZAMAN", dept: "AIR 768"  },
    { Image: ph290 , alt: "DIVYANSHI SINGH", name: "DIVYANSHI SINGH", dept: "AIR 769"  },
    { Image: ph291 , alt: "PRAJWAL CHAURASIA", name: "PRAJWAL CHAURASIA", dept: "AIR 770"  },
    { Image: ph292 , alt: "FATHIMA HARIS", name: "FATHIMA HARIS", dept: "AIR 774"  },
    { Image: ph293 , alt: "DIA DUTTA", name: "DIA DUTTA", dept: "AIR 782"  },
    { Image: ph294 , alt: "ADITYA KUMAR SINGH", name: "ADITYA KUMAR SINGH", dept: "AIR 787"  },
    { Image: ph295 , alt: "AMAN SAURABH", name: "AMAN SAURABH", dept: "AIR 788"  },
    { Image: ph296 , alt: "PRIYANKA MONDAL", name: "PRIYANKA MONDAL", dept: "AIR 802"  },
    { Image: ph297 , alt: "MANNAM SUJITH SAMPATH", name: "MANNAM SUJITH SAMPATH", dept: "AIR 805"  },
    { Image: ph298 , alt: "SATENDER SINGH", name: "SATENDER SINGH", dept: "AIR 808"  },
    { Image: ph299 , alt: "ABHISHEK K H", name: "ABHISHEK K H", dept: "AIR 813"  },
    { Image: ph300 , alt: "MEHTA MAUSAM HARSHADBHAI", name: "MEHTA MAUSAM HARSHADBHAI", dept: "AIR 814"  },
    { Image: ph301 , alt: "DHARAM SINGH MEENA", name: "DHARAM SINGH MEENA", dept: "AIR 820"  },
    { Image: ph302 , alt: "PUJA MANORAMA DILIP KHEDKAR", name: "PUJA MANORAMA DILIP KHEDKAR", dept: "AIR 821"  },
    { Image: ph303 , alt: "KSHITIZ RANA", name: "KSHITIZ RANA", dept: "AIR 824"  },
    { Image: ph304 , alt: "DONEPUDI VIJAY BABU", name: "DONEPUDI VIJAY BABU", dept: "AIR 827"  },
    { Image: ph305 , alt: "SARAH SHANKAR", name: "SARAH SHANKAR", dept: "AIR 832"  },
    { Image: ph306 , alt: "SOUVIK", name: "SOUVIK", dept: "AIR 833"  },
    { Image: ph307 , alt: "PRASHANT KUMAR MEENA", name: "PRASHANT KUMAR MEENA", dept: "AIR 838"  },
    { Image: ph308 , alt: "ADITYA MAHAR", name: "ADITYA MAHAR", dept: "AIR 839"  },
    { Image: ph309 , alt: "ABHIJAY PAGARE", name: "ABHIJAY PAGARE", dept: "AIR 844"  },
    { Image: ph310 , alt: "KSHITIJ GYANRAJ SA", name: "KSHITIJ GYANRAJ SA", dept: "AIR 845"  },
    { Image: ph311 , alt: "SRINATH T", name: "SRINATH T", dept: "AIR 847"  },
    { Image: ph312 , alt: "A RAGHUL", name: "A RAGHUL", dept: "AIR 858"  },
    { Image: ph313 , alt: "SHRUTI UTTAM SHROTE", name: "SHRUTI UTTAM SHROTE", dept: "AIR 859"  },
    { Image: ph314 , alt: "GURSIMRAT SINGH", name: "GURSIMRAT SINGH", dept: "AIR 860"  },
    { Image: ph315 , alt: "PAWAR TUSHAR DEEPAK", name: "PAWAR TUSHAR DEEPAK", dept: "AIR 861"  },
    { Image: ph316 , alt: "HIMANSHU KUMAR", name: "HIMANSHU KUMAR", dept: "AIR 864"  },
    { Image: ph317 , alt: "NAGULA KRUPAKAR", name: "NAGULA KRUPAKAR", dept: "AIR 866"  },
    { Image: ph318 , alt: "NIKHIL KUMAR", name: "NIKHIL KUMAR", dept: "AIR 868"  },
    { Image: ph319 , alt: "GURPREET KAUR", name: "GURPREET KAUR", dept: "AIR 870"  },
    { Image: ph320 , alt: "AVDHESH", name: "AVDHESH", dept: "AIR 873"  },
    { Image: ph321 , alt: "RAJESH GHUNAWAT", name: "RAJESH GHUNAWAT", dept: "AIR 880"  },
    { Image: ph322 , alt: "KOYYADA PRANAY KUMAR", name: "KOYYADA PRANAY KUMAR", dept: "AIR 885"  },
    { Image: ph323 , alt: "SIDDHANT BESRA", name: "SIDDHANT BESRA", dept: "AIR 887"  },
    { Image: ph324 , alt: "YALAGURESH ARJUN NAYAK", name: "YALAGURESH ARJUN NAYAK", dept: "AIR 890"  },
    { Image: ph325 , alt: "MANAS MANU", name: "MANAS MANU", dept: "AIR 892"  },
    { Image: ph326 , alt: "MANGERA KAUSHIK BHANUBHAI", name: "MANGERA KAUSHIK BHANUBHAI", dept: "AIR 894"  },
    { Image: ph327 , alt: "NAVKIRAN KAUR", name: "NAVKIRAN KAUR", dept: "AIR 905"  },
    { Image: ph328 , alt: "ABHISHEK PARIHAR", name: "ABHISHEK PARIHAR", dept: "AIR 906"  },
    { Image: ph329 , alt: "DHANDE VAISHALI VILAS", name: "DHANDE VAISHALI VILAS", dept: "AIR 908"  },
    { Image: ph330 , alt: "SUNIL KUMAR", name: "SUNIL KUMAR", dept: "AIR 909"  },
    { Image: ph331 , alt: "NEHA KUMARI", name: "NEHA KUMARI", dept: "AIR 916"  },
    { Image: ph332 , alt: "MANOJ H P", name: "MANOJ H P", dept: "AIR 929"  },
    { Image: ph333 , alt: "HARE KRISHNA MEHER", name: "HARE KRISHNA MEHER", dept: "AIR 931"  }
]

const boxlist2024 = [
    { number: "238", alt: "Selections Out Of 1009 at", alt1: "all India Level" },
    { number: "25", alt: "Candidates In", alt1: "Top 100" },
    { number: "9", alt: "Out Of Top 10 Candidates From Tamilnadu Are Our Students", alt1: "" },
    { number: "57", alt: "Candidates Have Cleared From Tamil Nadu, Of Which", alt1: "45 Studied At Shankar IAS Academy" }
]


const boxlist = [
    { number: "273", alt: "Selections Out Of 1016 at", alt1: "all India Level" },
    { number: "21", alt: "Candidates In", alt1: "Top 100" },
    { number: "9", alt: "Out Of Top 10 Candidates From Tamilnadu Are Our Students", alt1: "" },
    { number: "42", alt: "Candidates Have Cleared From Tamil Nadu, Of Which", alt1: "40 Studied At Shankar IAS Academy" }
]

const boxlist1 = [
    { number: "260", alt: "candidates from the academy have cleared the prestigious UPSC Civil Services 2021 Exam." },
    { number: "19", alt: "students have cleared the examination in their very first attempt." },
    { number: "41", alt: "of SIA students have secured the Top 100 ranks of which 15 Women candidates arfrom Shankar IAS Academy." },
    { number: "24", alt: "successful candidates in the top 50." }
]

const boxlist3 = [
    { number: "363", alt: "out of 761 48% Selections in UPSC CSE 2020" },
    { number: "363", alt: "students got selected for Civil Services 2020, from Shankar IAS Academy across Tamil Nadu, Delhi, Bengaluru and Thiruvananthapuram branches." },
    { number: "215", alt: "First highest mark across India in UPSC interview 2020 (2 candidates)" },
    { number: "70:30", alt: "(Male: Female) Gender wise break up of selected candidates" },
    { number: "60", alt: "candidates in Top 100 ranks of which 25 are females" }
]

const boxlist5 = [
    { number: "201", alt: "students got selected for Civil Services 2019, from Shankar IAS Academy across Chennai, Bengaluru and Thiruvananthapuram branches 24% Selections in UPSC CSE 2019." },
    { number: "13", alt: "candidates have cleared in first attempt in UPSC 2019." },
    { number: "85", alt: "candidates who attended mock interview with us have cleared in UPSC 2019 Civilization Programme includes Interview Current affairs sessions, Domain expert Guest lectures, One-on-One Mock, Group Mock ,DAF profiling, 200 DAF based questions,Mock Interview with Five panelists (Actual UPSC atmosphere)." },
    { number: "20", alt: "candidates in Top 100 ranks of which 9 are females" }
]

const boxlist7 = [
    { number: "126", alt: "out of 759 17% Selections in UPSC CSE 2018" },
    { number: "126", alt: "students got selected for Civil Services 2018, from Shankar IAS Academy across Chennai, Bengaluru and Thiruvananthapuram branches." },
    { number: "206", alt: "Second highest mark across India in UPSC interview 2018 (2 candidates)" },
    { number: "82:44", alt: "(Male: Female) Gender wise break up of selected candidates" },
    { number: "12", alt: "candidates in Top 100 ranks of which 6 are females" }
]

const boxlist11 = [
    { number: "102", alt: "students got selected for Civil Services 2016, from Shankar IAS Academy across Chennai, Bengaluru and Thiruvananthapuram branches." },
    { number: "206", alt: "Second highest mark across India in UPSC interview." },
    { number: "20", alt: "students of Shankar IAS Academy, who cracked the UPSC, hail from states like Rajasthan, Assam, Arunachal Pradesh, Punjab, Bihar, Telangana, Andhra Pradesh and Maharashtra." },
    { number: "76", alt: "Male Gender wise selected" },
    { number: "28", alt: "Femalestudents break-up" }
]

const tnpscresult2024 = [
    { Image: tn1 , alt: "Kathirselvi K", name: "Kathirselvi K ", dept: "Rank 1", cont: "Deputy Collector" },
    { Image: tn2 , alt: "Hari Priyankka N", name: "Hari Priyankka N", dept: "Rank 3",  cont:"Deputy Collector" },
    { Image: tn3 , alt: "Keranapuk Lythia P", name: "Keranapuk Lythia P", dept: "Rank 4",  cont:"Deputy Collector" },
    { Image: tn4 , alt: "Larson Israel", name: "Larson Israel", dept: "Rank 7",  cont:"DSP" },
    { Image: tn5 , alt: "Duke Parker ", name: " Duke Parker", dept: "Rank 8",  cont:"Deputy Collector" },
    { Image: tn6 , alt: "Madhuvarshini M ", name: "Madhuvarshini M ", dept: "Rank 11", cont:"AC-CT" },
    { Image: tn7 , alt: "Harsha U", name: "Harsha U", dept: "Rank 13", cont:"AD-RD" },
    { Image: tn8 , alt: "Sathishkumar", name: " Sathishkumar", dept: "Rank 14", cont:"DSP" },
    { Image: tn9 , alt: "Abinayavembar S A", name: "Abinayavembar S A", dept: "Rank 15", cont:"AC-CT" },
    { Image: tn10 , alt: "Mahendran", name: "Mahendran", dept: "Rank 16", cont:"Deputy Collector" },
    { Image: tn11 , alt: "Karthikeyan E", name: "Karthikeyan E", dept: "Rank 18", cont:"Deputy Collector" },
    { Image: tn12 , alt: "Saravanan V", name: "Saravanan V", dept: "Rank 19", cont:"DSP" },
    { Image: tn13 , alt: "Keerthiga S R", name: "Keerthiga S R", dept: "Rank 21", cont:"AC-CT" },
    { Image: tn14 , alt: "Priyanka", name: "Priyanka", dept: "Rank 25", cont:"Deputy Collector" },
    { Image: tn15 , alt: "Akash S", name: "Akash S", dept: "Rank 31", cont:"DR-CS" },
    { Image: tn16 , alt: "C.Rmkumar", name: "C.Ramkumar", dept: "Rank 32", cont:"DSP" },
    { Image: tn17 , alt: "Kavitha S", name: "Kavitha S", dept: "Rank 33", cont:"DR-CS" },
    { Image: tn18 , alt: "Paulkumar P", name: "Paulkumar P", dept: "Rank 35", cont:"DSP" },
    { Image: tn19 , alt: "Divya Perumal ", name: "Divya Perumal ", dept: "Rank 39", cont:"AD-RD" },
    { Image: tn20 , alt: "SanthoshKumar V", name: "SanthoshKumar V", dept: "Rank 42", cont:"Deputy Collector" },
    { Image: tn21 , alt: "Maniyarasan M", name: "Maniyarasan M", dept: "Rank 43", cont:"Deputy Collector" },
    { Image: tn22 , alt: "Vivek K", name: "Vivek K", dept: "Rank 45", cont:"AC-CT" },
    { Image: tn23 , alt: "Gayathri S", name: "Gayathri S", dept: "Rank 46", cont:"DSP" },
    { Image: tn24 , alt: "Kalaiyarasi", name: "Kalaiyarasi", dept: "Rank 48", cont:"DR-CS" },
    { Image: tn25 , alt: "Dineshkumar", name: "Dineshkumar", dept: "Rank 49", cont:"AD-RD" },
    { Image: tn26 , alt: "Dhivyaa PS", name: "Dhivyaa PS", dept: "Rank 50", cont:"DSP" },
    { Image: tn27 , alt: "Muthamizh Selvan", name: "Muthamizh Selvan", dept: "Rank 60", cont:"AD-RD" },
    { Image: tn28 , alt: "Mathan MS", name: "Mathan MS", dept: "Rank 68", cont:"DSP" },
    { Image: tn29 , alt: "Sandhiya", name: "Sandhiya", dept: "Rank 71", cont:"AC-CT" },
    { Image: tn30 , alt: "Ramalingam S", name: "Ramalingam S", dept: "Rank 75", cont:"DSP" },
    { Image: tn31 , alt: "Roshini S", name: "Roshini S", dept: "Rank 78", cont:"AC-CT" },
    { Image: tn32 , alt: "Akila B", name: "Akila B", dept: "Rank 79", cont:"DSP" },
    { Image: tn33 , alt: "Thirumahalakshmi R", name: "Thirumahalakshmi R", dept: "Rank 85", cont:"AC-CT" },
    { Image: tn34 , alt: "Aanish pradeep D", name: "Aanish pradeep D", dept: "Rank 89", cont:"DSP" },
    { Image: tn35 , alt: " Abinaya AP ", name: " Abinaya AP ", dept: "Rank 94", cont:"DSP" },
    { Image: tn36 , alt: "Prem kumar AS", name: "prem kumar AS", dept: "Rank 96", cont:"AC-CT" },
    { Image: tn37 , alt: "Sarathy Sankar S ", name: "Sarathy Sankar S ", dept: "Rank 103", cont:"DR-CS" },
    { Image: tn38 , alt: "Jeevitha B", name: "Jeevitha B", dept: "Rank 106", cont:"DR-CS" },
    { Image: tn39 , alt: "Sivarajan", name: "Sivarajan", dept: "Rank 108", cont:"DR-CS" },
    { Image: tn40 , alt: "Shankari vb", name: "Shankari vb", dept: "Rank 109", cont:"DR-CS" },
    { Image: tn41 , alt: "Kousalya J", name: "Kousalya J", dept: "Rank 112", cont:"DR-CS" },
    { Image: tn42 , alt: "Jagan A", name: "Jagan A", dept: "Rank 121", cont:"DR-CS" },
    { Image: tn43 , alt: "Jeevan  M", name: "Jeevan  M", dept: "Rank 124", cont:"DR-CS" },
    { Image: tn44 , alt: "Mounika S", name: "Mounika S", dept: "Rank 126", cont:"DR-CS" },
    { Image: tn45 , alt: "Mythili  M", name: "Mythili  M", dept: "Rank 129", cont:"DR-CS" },
    { Image: tn46 , alt: "Kabilavadhani M", name: "Kabilavadhani M", dept: "Rank 130", cont:"DR-CS" },
    { Image: tn47 , alt: "Arsath Hussain", name: "Arsath Hussain", dept: "Rank 134", cont:"AD-RD" },
    { Image: tn48 , alt: "Sathishkumar A", name: "Sathishkumar A", dept: "Rank 148", cont:"DR-CS" },
    { Image: tn49 , alt: "Beulah Violet S.R", name: "Beulah Violet S.R", dept: "Rank 154", cont:"DR-CS" },
    { Image: tn50 , alt: "Subhash M", name: "Subhash M", dept: "Rank 174", cont:"DR-CS" },
    { Image: tn51 , alt: "Karthika", name: "Karthika", dept: "Rank 176", cont:"AD-RD" },
    // { Image: tn52 , alt: "Sathya V", name: "Sathya V", dept: "Rank 178", cont:"DR-CS" }

]



const img0 = [

    { Image: picli1 , alt: "Maruthip Priya", name: "Maruthip Priya", dept: "Rank 1", cont: "Deputy Collector" },
    { Image: picli2 , alt: "Ganthiriyaa MMT", name: "Ganthiriyaa MMT", dept: "Rank 2", cont: "Deputy Collector" },
    { Image: picli3 , alt: "Dinuarvind K", name: "Dinuarvind K", dept: "Rank 4", cont: "Deputy Collector" },
    { Image: picli4 , alt: "Siva Prakash", name: "Siva Prakash", dept: "Rank 6", cont: "Deputy Collector" },
    { Image: picli5 , alt: "Madhubbhinaya TM", name: "Madhubbhinaya TM", dept: "Rank 7", cont: "Deputy Collector" },
    { Image: picli6 , alt: "Nithya P", name: "Nithya P", dept: "Rank 10", cont: "Deputy Collector" },
    { Image: picli7 , alt: "George P", name: "George P", dept: "Rank 12", cont: "Deputy Collector" },
    { Image: picli8 , alt: "RAJI k", name: "RAJI k", dept: "Rank 18", cont: "Deputy Collector" },
    { Image: picli9 , alt: "Murugan ", name: "Murugan ", dept: "Rank 25", cont: "Deputy Collector" },
    { Image: picli10 , alt: "SANKARANARAYANAN ", name: "SANKARANARAYANAN ", dept: "Rank 91", cont: "Deputy Collector" },
    { Image: picli11 , alt: "PRIYA M ", name: "PRIYA M ", dept: "Rank 152", cont: "Deputy Collector" },
    { Image: picli12 , alt: "Adithyan", name: "Adithyan", dept: "Rank 23", cont: "DSP" },
    { Image: picli13 , alt: "Vignesh K ", name: "Vignesh K", dept: "Rank 26", cont: "DSP" },
    { Image: picli14 , alt: "MALATHI ", name: "MALATHI", dept: "Rank 57", cont: "DSP" },
    { Image: picli15 , alt: "PREETHY KS ", name: "PREETHY KS", dept: "Rank 59", cont: "DSP" },
    { Image: picli16 , alt: "VINODH P", name: "VINODH P", dept: "Rank 98", cont: "DSP" },
    { Image: picli17 , alt: "GAYATHRI T ", name: "GAYATHRI T", dept: "Rank 119 ", cont: "DSP" },
    { Image: picli18 , alt: "K KESAVAN", name: "K KESAVAN", dept: "Rank 125 ", cont: "DSP" },
    { Image: picli19 , alt: "VEL MURUGAN", name: "VEL MURUGAN", dept: "Rank 140 ", cont: "DSP" },
    { Image: picli20 , alt: "SEETHALAKSHMI ", name: "SEETHALAKSHMI", dept: "Rank 150 ", cont: "DSP" },
    { Image: picli21 , alt: "LOGANATHAN", name: "LOGANATHAN", dept: "Rank 153", cont: "DSP" },

    { Image: picli22 , alt: " Ganesh A B ", name: "Ganesh A B", dept: "Rank 22", cont: "AC-CT" },
    { Image: picli23 , alt: "Mariselvi M", name: "Mariselvi M", dept: "Rank 27", cont: "AC-CT" },
    { Image: picli24 , alt: "Bhavadharini R", name: "Bhavadharini R", dept: "Rank 31 ", cont: "AC-CT" },
    { Image: picli25 , alt: "Pechiyammal M", name: "Pechiyammal M", dept: "Rank 33", cont: "AC-CT" },
    { Image: picli26 , alt: " Babitha", name: "Babitha", dept: "Rank 34", cont: "AC-CT" },
    { Image: picli27 , alt: "ATHITHYAN N", name: "ATHITHYAN N", dept: "Rank 39", cont: "AC-CT" },
    { Image: picli28 , alt: "PRIYANKA", name: "PRIYANKA", dept: "Rank 42", cont: "AC-CT" },
    { Image: picli29 , alt: "Asfiya Parveen", name: "Asfiya Parveen", dept: "Rank 43", cont: "AC-CT" },
    { Image: picli30 , alt: "MANIKANDAN R", name: "MANIKANDAN R", dept: "Rank 87", cont: "AC-CT" },
    { Image: picli31 , alt: "SRI JEYA RADHA", name: "SRI JEYA RADHA", dept: "Rank 127", cont: "AC-CT" },
    { Image: picli32 , alt: "PRAVEEN KUMAR", name: "PRAVEEN KUMAR", dept: "Rank 142", cont: "AC-CT" },
    { Image: picli33 , alt: "PRADEEP R", name: "PRADEEP R", dept: "Rank 158", cont: "AC-CT" },

    { Image: picli34 , alt: "KARUMARIDHASAN", name: "KARUMARIDHASAN", dept: "Rank 29", cont: "DRCS" },
    { Image: picli35 , alt: "Jeevitha", name: "Jeevitha", dept: "Rank 45", cont: "DRCS" },
    { Image: picli36 , alt: "SANTHIYASRI", name: "SANTHIYASRI", dept: "Rank 52", cont: "DRCS" },
    { Image: picli37 , alt: "FRANCIS SAHAYA AROKIYA MARY", name: "FRANCIS SAHAYA AROKIYA MARY", dept: "Rank 88", cont: "DRCS" },
    { Image: picli38 , alt: "MOHAN P", name: "MOHAN P", dept: "Rank 110 ", cont: "DRCS" },
    { Image: picli39 , alt: "DINESH KUMAR", name: "DINESH KUMAR", dept: "Rank 174", cont: "DRCS" },
    
    { Image: picli40 , alt: "VIJAY S", name: "VIJAY S", dept: "Rank 15", cont: "AD" },
    { Image: picli41 , alt: "Deepika", name: "Deepika", dept: "Rank 20", cont: "AD" },
    { Image: picli42 , alt: "Bharathi Vijayalakshmi. S", name: "Bharathi Vijayalakshmi. S", dept: "Rank 46", cont: "AD" },
    { Image: picli43 , alt: "BAVANI", name: "BAVANI", dept: "Rank 103", cont: "AD" },
    
    { Image: picli44 , alt: "DEEPA R", name: "DEEPA R", dept: "Rank 51", cont: "DEO" },
     

]


const img1 = [
    { Image: picl1 , alt: "P.LAVANYA", name: "P.LAVANYA", dept: "Rank 1", cont: "Deputy Collector" },
    { Image: picl2 , alt: "G.SATHYANANDHI", name: "G.SATHYANANDHI", dept: "Rank 2", cont: "Deputy Collector" },
    { Image: picl3 , alt: "R.GAYATHIRI", name: "R.GAYATHIRI", dept: "Rank 3", cont: "Deputy Collector" },
    { Image: picl4 , alt: "S.SUBHALAKSHMI", name: "S.SUBHALAKSHMI", dept: "Rank 4", cont: "Deputy Collector" },
    { Image: picl5 , alt: "D.PRIYADHARSHINI", name: "D.PRIYADHARSHINI", dept: "Rank 6", cont: "Deputy Collector" },
    { Image: picl6 , alt: "E.ABINAYA", name: "E.ABINAYA", dept: "Rank 8", cont: "Deputy Collector" },
    { Image: picl7 , alt: "M.MOHAMED BAISAL", name: "M.MOHAMED BAISAL", dept: "Rank 15", cont: "DC" },
    { Image: picl8 , alt: "B.ISHWARYA", name: "B.ISHWARYA", dept: "Rank 17", cont: "DC" },
    { Image: picl9 , alt: "J.KAVITHA", name: "J.KAVITHA", dept: "Rank 77", cont: "DC" },
    { Image: picl10 , alt: "M.KALAIVANI", name: "M.KALAIVANI", dept: "Rank 95", cont: "DC" },
    { Image: picl11 , alt: "A.SENTHIL KUMAR ", name: "A.SENTHIL KUMAR ", dept: "Rank 115", cont: "DC" },
    { Image: picl12 , alt: "C.JAISHREE", name: "C.JAISHREE", dept: "Rank 19", cont: "DSP" },
    { Image: picl13 , alt: "V.KARTHIKAPRIYA", name: "V.KARTHIKAPRIYA", dept: "Rank 20", cont: "DSP" },
    { Image: picl14 , alt: "SARANAYADEVI ", name: "SARANAYADEVI ", dept: "Rank 35", cont: "DSP" },
    { Image: picl15 , alt: "N.DHARSHIKA ", name: "N.DHARSHIKA ", dept: "Rank 36", cont: "DSP" },
    { Image: picl16 , alt: "C.SINDHU ", name: "C.SINDHU ", dept: "Rank 48", cont: "DSP" },
    { Image: picl17 , alt: "P.M YASMEENBANU ", name: "P.M YASMEENBANU ", dept: "Rank 56", cont: "DSP" },
    { Image: picl18 , alt: "D.PANDESWARI ", name: "D.PANDESWARI ", dept: "Rank 57", cont: "DSP" },
    { Image: picl19 , alt: "J.P KIRUTHIKA", name: "J.P KIRUTHIKA", dept: "Rank 13", cont: "ACT" },
    { Image: picl20 , alt: "P. PRATHYUSHA", name: "P. PRATHYUSHA", dept: "Rank 14", cont: "ACT" },
    { Image: picl21 , alt: "K.BHARATHI", name: "K.BHARATHI", dept: "Rank 39", cont: "ACT" },
    { Image: picl22 , alt: "S.NIVETHA", name: "S.NIVETHA", dept: "Rank 64", cont: "ACT" },
    { Image: picl23 , alt: "R.JAYAPRAKASH", name: "R.JAYAPRAKASH", dept: "Rank 128", cont: "ACT" },
    { Image: picl24 , alt: "N.VISHNU PRIYA ", name: "N.VISHNU PRIYA ", dept: "Rank 21", cont: "DRCS" },
    { Image: picl25 , alt: "B.POORVISA ", name: "B.POORVISA ", dept: "Rank 27", cont: "DRCS" },
    { Image: picl26 , alt: "A.S LEGKHA ", name: "A.S LEGKHA ", dept: "Rank 33", cont: "DRCS" },
    { Image: picl27 , alt: "Z. KHALIDHA BANU ", name: "Z. KHALIDHA BANU ", dept: "Rank 34", cont: "DRCS" },
    { Image: picl28 , alt: "R.VINACHANDNI ", name: "R.VINACHANDNI ", dept: "Rank 54", cont: "DRCS" },
    { Image: picl29 , alt: "P.RATHINAVELU", name: "P.RATHINAVELU", dept: "Rank 58", cont: "DRCS" },
    { Image: picl30 , alt: "MOHAMMAD SHAFFI", name: "MOHAMMAD SHAFFI", dept: "Rank 80", cont: "AD" },
    { Image: picl31 , alt: "P.VINODH", name: "P.VINODH", dept: "Rank 90", cont: "DRCS" },
    { Image: picl32 , alt: "S.JESUDASS", name: "S.JESUDASS", dept: "Rank 126", cont: "DRCS" },
    { Image: picl33 , alt: "C.VIGNESH ", name: "C.VIGNESH ", dept: "Rank 25", cont: "AD" },
    { Image: dummy , alt: "P.SARAVANAN", name: "P.SARAVANAN", dept: "Rank 123", cont: "AD" }
]

const img2 = [
    { Image: picl34, alt: "J.Ajitha Begum", name: "J. Ajitha Begum", dept: "Rank 5", cont: "Deputy Collector" },
    { Image: picl35, alt: "B.Vinoth Kumar", name: "B. Vinoth Kumar", dept: "Rank 19", cont: "Deputy Collector" },
    { Image: picl36, alt: "R.viswanathan", name: "R. viswanathan", dept: "Rank 93", cont: "Deputy Collector" },
    { Image: picl37, alt: "K Deepa", name: "K. Deepa", dept: "Rank 201", cont: "Deputy Collector" },
    { Image: picl38, alt: "M.Anandraj", name: "M. Anandraj", dept: "Rank 30", cont: "DSP" },
    { Image: picl39, alt: "P.Mithran", name: "P. Mithran", dept: "Rank 55", cont: "DSP" },
    { Image: picl40, alt: "T.Vignesh", name: "T. Vignesh", dept: "Rank 60", cont: "DSP" },
    { Image: picl41, alt: "S.Sangeetha", name: "S. Sangeetha", dept: "Rank 61", cont: "DSP" },
    { Image: picl42, alt: "A.Amala Advin", name: "A. Amala Advin", dept: "Rank 62", cont: "DSP" },
    { Image: picl43, alt: "Jaffar Siddiky", name: "Jaffar Siddiky", dept: "Rank 73", cont: "DSP" },
    { Image: picl44, alt: "Karthick", name: "Karthick", dept: "Rank 74", cont: "DSP" },
    { Image: picl45, alt: "KV.Kavya", name: "KV. Kavya", dept: "Rank 75", cont: "DSP" },
    { Image: picl46, alt: "Thanusiya", name: "Thanusiya", dept: "Rank 77", cont: "DSP" },
    { Image: picl47, alt: "R.Nivetha Lakshmi", name: "R. Nivetha Lakshmi", dept: "Rank 83", cont: "DSP" },
    { Image: picl48, alt: "S.Aswini", name: "S. Aswini", dept: "Rank 86", cont: "DSP" },
    { Image: picl49, alt: "PS.Preethi", name: "PS. Preethi", dept: "Rank 88", cont: "DSP" },
    { Image: picl50, alt: "D.Elakiyaa", name: "D. Elakiyaa", dept: "Rank 90", cont: "DSP" },
    { Image: picl51, alt: "G Ragavi", name: "G. Ragavi", dept: "Rank 92", cont: "DSP" },
    { Image: picl52, alt: "Vivek Kannan", name: "Vivek Kannan", dept: "Rank 95", cont: "DSP" },
    { Image: picl53, alt: "R.Priyadharshini", name: "R. Priyadharshini", dept: "Rank 99", cont: "DSP" },
    { Image: picl54, alt: "Rajeshwaran", name: "Rajeshwaran", dept: "Rank 106", cont: "DSP" },
    { Image: picl55, alt: "Mayavan", name: "Mayavan", dept: "Rank 109", cont: "DSP" },
    { Image: picl56, alt: "P.Mahalakshmi", name: "P. Mahalakshmi", dept: "Rank 116", cont: "DSP" },
    { Image: picl57, alt: "Prithivraj", name: "Prithivraj", dept: "Rank 136", cont: "DSP" },
    { Image: picl58, alt: "Vijayalakshmi", name: "Vijayalakshmi", dept: "Rank 142", cont: "DSP" },
    { Image: picl59, alt: "Manoj Kumar", name: "Manoj Kumar", dept: "Rank 150", cont: "DSP" },
    { Image: picl60, alt: "Sri Nidhi", name: "Sri Nidhi", dept: "Rank 156", cont: "DSP" },
    { Image: picl61, alt: "M.Selvakumar", name: "M. Selvakumar", dept: "Rank 225", cont: "DSP" },
    { Image: picl62, alt: "K.Kriyasakthi", name: "K. Kriyasakthi", dept: "Rank 226", cont: "DSP" },
    { Image: picl63, alt: "S.Tamizh Iniyan", name: "S. Tamizh Iniyan", dept: "Rank 241", cont: "DSP" },
    { Image: picl64, alt: "Balakrishnan", name: "Balakrishnan", dept: "Rank 254", cont: "DSP" },
    { Image: picl65, alt: "G.Parthiban", name: "G. Parthiban", dept: "Rank 258", cont: "DSP" },
    { Image: picl66, alt: "Lakshmi priya", name: "Lakshmi priya", dept: "Rank 263", cont: "DSP" },
    { Image: picl67, alt: "A.Madhumathi", name: "A. Madhumathi", dept: "Rank 309", cont: "DSP" },
    { Image: picl68, alt: "Deepak Rajini", name: "Deepak Rajini", dept: "Rank 310", cont: "DSP" },
    { Image: picl69, alt: "S.Dharani", name: "S. Dharani", dept: "Rank 24", cont: "District Registrar" },
    { Image: picl70, alt: "K.Sunitha", name: "K. Sunitha", dept: "Rank 41", cont: "District Registrar" },
    { Image: picl71, alt: "M.Pavendhan", name: "M. Pavendhan", dept: "Rank 331", cont: "District Registrar" },
    { Image: picl72, alt: "Sai Nandhini", name: "Sai Nandhini", dept: "Rank 47", cont: "Director DRCS (Co-operative Socities)" },
    { Image: picl73, alt: "R.Priyadharshini", name: "R. Priyadharshini", dept: "Rank 48", cont: "Director DRCS (Co-operative Socities)" },
    { Image: picl74, alt: "R.Divya", name: "R. Divya", dept: "Rank 57", cont: "Director DRCS (Co-operative Socities)" },
    { Image: picl75, alt: "S.Swetha", name: "S. Swetha", dept: "Rank 234", cont: "Director DRCS (Co-operative Socities)" },
    { Image: picl76, alt: "M.Aravind", name: "M. Aravind", dept: "Rank 21", cont: "Assistant Director (Panchayat)" },
    { Image: picl77, alt: "F.Vishali", name: "F. Vishali", dept: "Rank 46", cont: "Assistant Director (Panchayat)" },
    { Image: picl78, alt: "A.Shanthi", name: "A. Shanthi", dept: "Rank 338", cont: "Assistant Director (Panchayat)" },
    { Image: picl79, alt: "R.Divya", name: "R. Divya", dept: "Rank 43", cont: "Assistant Commissioner" },
    { Image: picl80, alt: "M.Shobana", name: "M. Shobana", dept: "Rank 45", cont: "Assistant Commissioner" },
    { Image: picl81, alt: "Preethi", name: "Preethi", dept: "Rank 98", cont: "Assistant Commissioner (Commercial Tax)" },
    { Image: picl82, alt: "S.Swapna", name: "S. Swapna", dept: "Rank 228", cont: "Assistant Commissioner (Commercial Tax)" },
    { Image: picl83, alt: "Sathya Parvathy", name: "Sathya Parvathy", dept: "Rank 103", cont: "District Employment Officer" },
    { Image: picl84, alt: "A.Priyadharshini", name: "A. Priyadharshini", dept: "Rank 107", cont: "District Employment Officer" },
    { Image: picl85, alt: "M.Palanivel", name: "M. Palanivel", dept: "Rank 351", cont: "District Employment Officer" },
    { Image: picl86, alt: "R.Appash", name: "R. Appash", dept: "Rank 110", cont: "District Officer",cont1:"(Fire Rescue Services)"}
]

const img3 = [
    { Image: picl87, alt: "Subhashini", name: "Subhashini", dept: "Rank 1 - 320129150", cont: "PMI" },
    { Image: picl88, alt: "P. Lavanya", name: "P. Lavanya", dept: "Rank 3 - 014623276", cont: "PMI" },
    { Image: picl89, alt: "KS. Kanagha Dhurgha", name: "KS. Kanagha Dhurgha", dept: "Rank 5 - 010127009", cont: "PMI" },
    { Image: picl90, alt: "Nivetha Lakshmi", name: "Nivetha Lakshmi", dept: "Rank 6 - 100137037", cont: "I" },
    { Image: picl91, alt: "X. Sahaya Jerwin Singh", name: "X. Sahaya Jerwin Singh", dept: "Rank 7 - 010126178", cont: "PMI" },
    { Image: picl92, alt: "Aishwarya", name: "Aishwarya", dept: "Rank 8 - 210308090", cont: "I" },
    { Image: dummy, alt: "G. Mageshwari", name: "G. Mageshwari", dept: "Rank 9 - 210308090", cont: "I" },
    { Image: picl93, alt: "S. Rajkumar", name: "S. Rajkumar", dept: "Rank 10 - 050114053", cont: "PMI" },
    { Image: picl94,  alt: "K. Indhumathi", name: "K. Indhumathi", dept: "Rank 18 - 010134005", cont: "PMI" },
    { Image: picl95,  alt: "T. Asha", name: "T. Asha", dept: "Rank 22 - 120317157", cont: "PMI" },
    { Image: picl96,  alt: "M. Ashwini", name: "M. Ashwini", dept: "Rank 23 - 010138107", cont: "I" },
    { Image: picl97,  alt: "K. Jeyashree", name: "K. Jeyashree", dept: "Rank 25 - 160521157", cont: "PMI" },
    { Image: picl98 , alt: "P. Indhumathi", name: "P. Indhumathi", dept: "Rank 30 - 18204236", cont: "PMI" },
    { Image: picl99  , alt: "R. Priyadharshini", name: "R. Priyadharshini", dept: "Rank 35 - 300119100", cont: "PMI" },
    { Image: picl100  , alt: "N. Dharani", name: "N. Dharani", dept: "Rank 36 - 020127143", cont: "PMI" },
    { Image: picl101  , alt: "M. Maniyarasan", name: "M. Maniyarasan", dept: "Rank 37 - 010115109", cont: "I" },
    { Image: picl102  , alt: "S. Meenakshi Poorani", name: "S. Meenakshi Poorani", dept: "Rank 39 - 014210380", cont: "PMI" },
    { Image: picl103  , alt: "K. Virgin Synthya", name: "K. Virgin Synthya", dept: "Rank 77 - 090124267", cont: "OBCM" },
    { Image: picl104  , alt: "D. Selva Kumar", name: "D. Selva Kumar", dept: "10107033", cont: "PMI" },
    { Image: picl105  , alt: "PS. Sanjay Manjrekar", name: "PS. Sanjay Manjrekar", dept: "10118071", cont: "I" },
    { Image: picl106  , alt: "N. Krithiga", name: "N. Krithiga", dept: "10128031", cont: "PMI" },
    { Image: picl107  , alt: "K. KriyasakthiI", name: "K. KriyasakthiI", dept: "10129201", cont: "PMI" },
    { Image: picl108  , alt: "M. Shobana", name: "M. Shobana", dept: "10134087", cont: "I" },
    { Image: picl109  , alt: "P. Anushya", name: "P. Anushya", dept: "10142233", cont: "PMI" },
    { Image: picl110  , alt: "S. Sowmiya", name: "S. Sowmiya", dept: "10147083", cont: "I" },
    { Image: picl111  , alt: "Selva Sankar", name: "Selva Sankar", dept: "10153103", cont: "" },
    { Image: picl112  , alt: "M. Dhanalakshmi", name: "M. Dhanalakshmi", dept: "11218174", cont: "I" },
    { Image: picl113  , alt: "Bala Subramanian", name: "Bala Subramanian", dept: "11224072", cont: "PI" },
    { Image: picl114  , alt: "E. Valson Gautham", name: "E. Valson Gautham", dept: "14324116", cont: "I" },
    { Image: picl115  , alt: "T. Jaikumar", name: "T. Jaikumar", dept: "14607002", cont: "I" },
    { Image: picl116  , alt: "B. Shivani", name: "B. Shivani", dept: "14637166", cont: "I" },
    { Image: picl117  , alt: "K. Deepa", name: "K. Deepa", dept: "30211260", cont: "I" },
    { Image: picl118  , alt: "A. Saranya", name: "A. Saranya", dept: "70140232", cont: "I" },
    { Image: picl119  , alt: "Jagan Raj", name: "Jagan Raj", dept: "170610153", cont: "I" },
    { Image: picl120  , alt: "S. Viji", name: "S. Viji", dept: "210110119", cont: "PMI" },
    { Image: picl121  , alt: "SR. Jeeva", name: "SR. Jeeva", dept: "210705032", cont: "MI" },
    { Image: picl122  , alt: "V. Udhya Kumar", name: "V. Udhya Kumar", dept: "210801003", cont: "I" },
    { Image: picl123  , alt: "SE. Ramya", name: "SE. Ramya", dept: "211007003", cont: "MI" },
    { Image: picl124  , alt: "K. Murthy", name: "K. Murthy", dept: "220120171", cont: "I" },
    { Image: picl125  , alt: "A. Deepika", name: "A. Deepika", dept: "220132059", cont: "I" },
    { Image: picl126  , alt: "K. Kaviya", name: "K. Kaviya", dept: "220132135", cont: "I" },
    { Image: picl127  , alt: "V. Vaishalini", name: "V. Vaishalini", dept: "270310079", cont: "PMI" },
    { Image: picl128  , alt: "P. Omsakthivel", name: "P. Omsakthivel", dept: "320101197", cont: "I" }
]

const img4 = [
    { Image: picl129  , alt: "N. SINDHUJA ", name: "N. SINDHUJA ", dept: "Rank 6" },
    { Image: picl130  , alt: "S. SARANYA", name: "S. SARANYA", dept: "Rank 13" },
    { Image: picl131  , alt: "P. HARI SHANKARI", name: "P. HARI SHANKARI", dept: "Rank 31" },
    { Image: picl132  , alt: "S.UMADEVI", name: "S.UMADEVI", dept: "Rank 39" },
    { Image: picl133  , alt: "SHALINI .R.D", name: "SHALINI .R.D", dept: "Rank 40" },
    { Image: picl134  , alt: "JANANI PRIYA .D", name: "JANANI PRIYA .D", dept: "Rank 41" },
    { Image: picl135  , alt: "MANO PRASANNA . M", name: "MANO PRASANNA . M", dept: "Rank 53" },
    { Image: picl136  , alt: "V. SURESH KUMAR", name: "V. SURESH KUMAR", dept: "Rank 121" },
    { Image: picl137  , alt: "M.VASANTH RAJ", name: "M.VASANTH RAJ", dept: "Rank 125" },
    { Image: picl138  , alt: "P.KOWSELYA", name: "P.KOWSELYA", dept: "Rank 163" }
]

const img5 = [
    { Image: picl139  , alt: "Jayapritha C ", name: "Jayapritha C ", cont: "Deputy Collector" },
    { Image: picl140  , alt: "Mehala R ", name: "Mehala R ", cont: "Deputy Superintendant of Police" },
    { Image: picl141  , alt: "Shanthi ", name: "Shanthi ", cont: "Deputy Superintendant of Police" },
    { Image: picl142  , alt: "Arun R ", name: "Arun R ", cont: "Assistant Director (Panchayat)" },
    { Image: picl143  , alt: "Ravi Abiraam", name: "Ravi Abiraam", cont: "Assistant Director (Panchayat)" },
    { Image: picl144  , alt: "Kiruthikaa K ", name: "Kiruthikaa K ", cont: "Assistant Commissioner (Commercial Taxes)" },
    { Image: picl145  , alt: "Karthick M ", name: "Karthick M ", cont: "Assistant Commissioner (Commercial Taxes)" },
    { Image: picl146  , alt: "ArulMozhi ", name: "ArulMozhi ", cont: "Assistant Commissioner (Commercial Taxes)" },
    { Image: picl147  , alt: "Diya Darshini Y", name: "Diya Darshini Y", cont: "Assistant Commissioner (Commercial Taxes)" },
    { Image: picl148  , alt: "Vignesh M ", name: "Vignesh M ", cont: "Deputy Collector" },
    { Image: picl149  , alt: "Usha Kannan", name: "Usha Kannan", cont: "Assistant Commissioner (Commercial Taxes)" }
]

const img6 = [
    { Image: picl150  , alt: "BHAVANI ", name: "BHAVANI ", cont: "Deputy Commercial Tax Officer" },
    { Image: picl151  , alt: "SHARMILA", name: "SHARMILA", cont: "Sub Registrar" },
    { Image: picl152  , alt: "PRAVEEN", name: "PRAVEEN", cont: "Assistant Inspector in Local Fund Audit" },
    { Image: picl153  , alt: "BHAVANI", name: "BHAVANI", cont: "Labour Inspector" },
    { Image: picl154  , alt: "SIVALINGAM", name: "SIVALINGAM", cont: "Senior Inspector of Co-operatives" },
    { Image: picl155  , alt: "ANBALAGAN", name: "ANBALAGAN", cont: "Labour Inspector" },
    { Image: picl156  , alt: "MANJU", name: "MANJU", cont: "Handloom Inspector" },
    { Image: picl157  , alt: "SAKUNTHALA", name: "SAKUNTHALA", cont: "Revenue Assistant" },
    { Image: picl158  , alt: "SIVANJOTHI", name: "SIVANJOTHI", cont: "Revenue Assistant" },
    { Image: picl159  , alt: "SAKTHIVEL", name: "SAKTHIVEL", cont: "Revenue Assistant" },
    { Image: picl160  , alt: "REVATHI", name: "REVATHI", cont: "Revenue Assistant" },
    { Image: picl161  , alt: "SASI", name: "SASI", cont: "Revenue Assistant" },
    { Image: picl162  , alt: "DIWAKER", name: "DIWAKER", cont: "Senior Inspector of Co-Operatives" },
    { Image: picl163  , alt: "GOWREESHWARI", name: "GOWREESHWARI", cont: "Assistant Inspector in Local Fund Audit" },
    { Image: picl164  , alt: "RAJESHWARI", name: "RAJESHWARI", cont: "Senior Inspector of Co-Operatives" },
    { Image: picl165  , alt: "BHARANISHREE", name: "BHARANISHREE", cont: "Handloom Inspector" },
    { Image: picl166  , alt: "KARTHIKAIRAJ", name: "KARTHIKAIRAJ", cont: "Revenue Assistant" },
    { Image: picl167  , alt: "MATHURA", name: "MATHURA", cont: "Revenue Assistant" },
    { Image: picl168  , alt: "KIRUBANITHI", name: "KIRUBANITHI", cont: "Assistant Inspector in Local Fund Audit" },
    { Image: picl169  , alt: "SARADHA", name: "SARADHA", cont: "Revenue Assistant" },
    { Image: picl170  , alt: "MANI", name: "MANI", cont: "Revenue Assistant" },
    { Image: picl171  , alt: "DEVENDIRAN", name: "DEVENDIRAN", cont: "Senior Inspector of Co-Operatives" },
    { Image: picl172  , alt: "PONRAJESHWARAN", name: "PONRAJESHWARAN", cont: "Handloom Inspector" },
    { Image: picl173  , alt: "VIJAY KUMAR", name: "VIJAY KUMAR", cont: "Senior Inspector of Co-operatives" },
    { Image: picl174  , alt: "SOUNDARIYALAKSHMI", name: "SOUNDARIYALAKSHMI", cont: "Assistant Inspector in Local Fund Audit" },
    { Image: picl175  , alt: "NANDHAGOPAL", name: "NANDHAGOPAL", cont: "Revenue Assistant" },
    { Image: picl176  , alt: "ANJALI", name: "ANJALI", cont: "Assistant Inspector in Local Fund Audit" },
    { Image: picl177  , alt: "KARTHIGAISELVI", name: "KARTHIGAISELVI", cont: "Senior Inspector of Co operative Societies" },
    { Image: picl178  , alt: "VASUKI", name: "VASUKI", cont: "Assistant Inspector in local Fund Audit" },
    { Image: picl179  , alt: "RAMA DEVI", name: "RAMA DEVI", cont: "Senior Inspector of Co operative Societies" },
    { Image: picl180  , alt: "R. PRABAVATHI", name: "R. PRABAVATHI", cont: "Assistant Inspector in local Fund Audit" },
    { Image: picl181  , alt: "M. KOKILA", name: "M. KOKILA", cont: "Senior Inspector of Co-operatives" }
]

const img7 = [
    { Image: picl182  , alt: "A J SHAHID ISQUAKE ", name: "A J SHAHID ISQUAKE " },
    { Image: picl183  , alt: "A PALVANNANATHAN", name: "A PALVANNANATHAN" },
    { Image: picl184  , alt: "ANANDAKUMAR V", name: "ANANDAKUMAR V" },
    { Image: picl185  , alt: "ANANDHARAJ K", name: "ANANDHARAJ K" },
    { Image: picl186  , alt: "ANTONY THILIP", name: "ANTONY THILIP" },
    { Image: picl187  , alt: "ARIKANNAN", name: "ARIKANNAN" },
    { Image: picl188  , alt: "ARUL M", name: "ARUL M" },
    { Image: picl189  , alt: "ARUN JOSE T C", name: "ARUN JOSE T C" },
    { Image: picl190  , alt: "ASWATH S", name: "ASWATH S" },
    { Image: picl191  , alt: "BARATHA NEHRU", name: "BARATHA NEHRU" },
    { Image: picl192  , alt: "D PREETHAM RAM", name: "D PREETHAM RAM" },
    { Image: picl193  , alt: "D RAJESH", name: "D RAJESH" },
    { Image: picl194  , alt: "DEEPAK", name: "DEEPAK" },
    { Image: picl195  , alt: "DHINESH M", name: "DHINESH M" },
    { Image: picl196  , alt: "DHIVAGAR A", name: "DHIVAGAR A" },
    { Image: picl197  , alt: "EMMANUVEL Y", name: "EMMANUVEL Y" },
    { Image: picl198  , alt: "ESAKKIRAJA E ", name: "ESAKKIRAJA E " },
    { Image: picl199  , alt: "ETHALSA REENA L", name: "ETHALSA REENA L" },
    { Image: picl200  , alt: "G BALARAMAN", name: "G BALARAMAN" },
    { Image: picl201  , alt: "G VISWANATHAN", name: "G VISWANATHAN" },
    { Image: picl202  , alt: "G.ALAGUPANDI", name: "G.ALAGUPANDI" },
    { Image: picl203  , alt: "JAYAKUMAR", name: "JAYAKUMAR" },
    { Image: picl204  , alt: "JAYALAKSHMI M", name: "JAYALAKSHMI M" },
    { Image: picl205  , alt: "JEGATHEESWARAN C", name: "JEGATHEESWARAN C" },
    { Image: picl206  , alt: "K JEYAM PANDIAN", name: "K JEYAM PANDIAN" },
    { Image: picl207  , alt: "K KUKANESWARAN", name: "K KUKANESWARAN" },
    { Image: picl208  , alt: "K PON PONDIAN", name: "K PON PONDIAN" },
    { Image: picl209  , alt: "K SELVI", name: "K SELVI" },
    { Image: picl210  , alt: "K SURYA", name: "K SURYA" },
    { Image: picl211  , alt: "KALAISELVAN D", name: "KALAISELVAN D" },
    { Image: picl212  , alt: "KAMALAKANNAN", name: "KAMALAKANNAN" },
    { Image: picl213  , alt: "KAMALAKANNAN-V", name: "KAMALAKANNAN-V" },
    { Image: picl214  , alt: "KARTHIKEYAN S", name: "KARTHIKEYAN S" },
    { Image: picl215  , alt: "KARTHIKKUMAR T", name: "KARTHIKKUMAR T" },
    { Image: picl216  , alt: "M DEEPAK", name: "M DEEPAK" },
    { Image: picl217  , alt: "M KARUPIAH", name: "M KARUPIAH" },
    { Image: picl218  , alt: "M RAJA", name: "M RAJA" },
    { Image: picl219  , alt: "M UDHAYA PRAKASH", name: "M UDHAYA PRAKASH" },
    { Image: picl220  , alt: "MAHENDRAN", name: "MAHENDRAN" },
    { Image: picl221  , alt: "MARIMUTHU", name: "MARIMUTHU" },
    { Image: picl222  , alt: "MARIMUTHU", name: "MARIMUTHU" },
    { Image: picl223  , alt: "MENAKA D", name: "MENAKA D" },
    { Image: picl224  , alt: "N SATHIYA MOORTHI", name: "N SATHIYA MOORTHI" },
    { Image: picl225  , alt: "P B THEERTHAGIRI", name: "P B THEERTHAGIRI" },
    { Image: picl226  , alt: "P BERLIN PAUL", name: "P BERLIN PAUL" },
    { Image: picl227  , alt: "P JAYAKUMAR", name: "P JAYAKUMAR" },
    { Image: picl228  , alt: "P MUNIYAMMAL", name: "P MUNIYAMMAL" },
    { Image: picl229  , alt: "P S AMARNATH", name: "P S AMARNATH" },
    { Image: picl230  , alt: "P VALAGURU", name: "P VALAGURU" },
    { Image: picl231  , alt: "P SELVAKUMAR", name: "P SELVAKUMAR" },
    { Image: picl232  , alt: "P VISWANATHAN", name: "P VISWANATHAN" },
    { Image: picl233  , alt: "PALVANNANATHAN A", name: "PALVANNANATHAN A" },
    { Image: picl234  , alt: "PERUMAL G", name: "PERUMAL G" },
    { Image: picl235  , alt: "PRAKASH", name: "PRAKASH" },
    { Image: picl236  , alt: "R G RAMYAA", name: "R G RAMYAA" },
    { Image: picl237  , alt: "R MAHENDRAN", name: "R MAHENDRAN" },
    { Image: picl238  , alt: "R BHASKARAN", name: "R BHASKARAN" },
    { Image: picl239  , alt: "RAJASEKARAN", name: "RAJASEKARAN" },
    { Image: picl240  , alt: "RAJEEVGANDHI M", name: "RAJEEVGANDHI M" },
    { Image: picl241  , alt: "RAJESH D", name: "RAJESH D" },
    { Image: picl242  , alt: "ROSELIN ANTHONI AMMAL D", name: "ROSELIN ANTHONI AMMAL D" },
    { Image: picl243  , alt: "RR VENKATESAN", name: "RR VENKATESAN" },
    { Image: picl244  , alt: "S JAFFAR HUSSIN", name: "S JAFFAR HUSSIN" },
    { Image: picl245  , alt: "S MARI SELVAN", name: "S MARI SELVAN" },
    { Image: picl246  , alt: "S PREMKUMAR", name: "S PREMKUMAR" },
    { Image: picl247  , alt: "S RADHA", name: "S RADHA" },
    { Image: picl248  , alt: "S SHUNMUGA SUNDARAM", name: "S SHUNMUGA SUNDARAM" },
    { Image: picl249  , alt: "S SURESH", name: "S SURESH" },
    { Image: picl250  , alt: "S VIJAY", name: "S VIJAY" },
    { Image: picl251  , alt: "SAKTHIVEL M", name: "SAKTHIVEL M" },
    { Image: picl252  , alt: "SARANYA", name: "SARANYA" },
    { Image: picl253  , alt: "SATHISHKUMAR D", name: "SATHISHKUMAR D" },
    { Image: picl254  , alt: "SHAHID ISQUAKE", name: "SHAHID ISQUAKE" },
    { Image: picl255  , alt: "SUBRAMANI", name: "SUBRAMANI" },
    { Image: picl256  , alt: "T BALA MURUGAN", name: "T BALA MURUGAN" },
    { Image: picl257  , alt: "UDHAYAKUMAR", name: "UDHAYAKUMAR" },
    { Image: picl258  , alt: "VELMURUGAN K", name: "VELMURUGAN K" },
    { Image: picl259  , alt: "VIJAYAKRISHNAN", name: "VIJAYAKRISHNAN" },
    { Image: picl260  , alt: "VIMAL KUMAR V", name: "VIMAL KUMAR V" },
    { Image: picl261  , alt: "VIVEKRAVIRAJ", name: "VIVEKRAVIRAJ" },
    { Image: picl262  , alt: "YUVARAJ P", name: "YUVARAJ P" }
]

const resultimages27 = [
    { Image: photo1  , alt: "KOLLURU VENKATA SRIKANTH", name: "KOLLURU VENKATA SRIKANTH", dept: "AIR 1" },
    { Image: photo2  , alt: "SAHIL POSWAL", name: "SAHIL POSWAL", dept: "AIR 2" },
    { Image: photo3 , alt: "LOHIYA ANUSHKA ABHIJIT", name: "LOHIYA ANUSHKA ABHIJIT", dept: "AIR 4" },
    { Image: photo4  , alt: "AJAY GUPTA", name: "AJAY GUPTA", dept: "AIR 5" },
    { Image: photo5  , alt: "SHWETABH SUMAN", name: "SHWETABH SUMAN", dept: "AIR 7", },
    { Image: photo6  , alt: "INDALKAR PRATIK PRAKSH", name: "INDALKAR PRATIK PRAKSH", dept: "AIR 8" },
    { Image: photo7  , alt: "VIRAJ SHRIKANTH HOSUR", name: "VIRAJ SHRIKANTH HOSUR", dept: "AIR 9" },
    { Image: photo8  , alt: "HITESH SUTHAR", name: "HITESH SUTHAR", dept: "AIR 10" },
    { Image: photo9  , alt: "DINESH JANGID", name: "DINESH JANGID", dept: "AIR 11" },
    { Image: photo10  , alt: "PRANJAL CHOPADE", name: "PRANJAL CHOPADE", dept: "AIR 13" },
    { Image: photo11  , alt: "GAURAV LODHA", name: "GAURAV LODHA", dept: "AIR 14" },
    { Image: photo12  , alt: "SHIVAM MISHRA", name: "SHIVAM MISHRA", dept: "AIR 15" },
    { Image: photo13 , alt: "HARSIMRAN SINGH CHEEMA", name: "HARSIMRAN SINGH CHEEMA", dept: "AIR 16" },
    { Image: photo14  , alt: "PRAJWAL CHAURASIA", name: "PRAJWAL CHAURASIA", dept: "AIR 18" },
    { Image: photo15  , alt: "UDAYAN SUBUDDHI", name: "UDAYAN SUBUDDHI", dept: "AIR 19", },
    { Image: photo16  , alt: "AKARSH T M", name: "AKARSH T M", dept: "AIR 20" },
    { Image: photo17  , alt: "APURV", name: "APURV", dept: "AIR 21" },
    { Image: photo18  , alt: "ARAVIND J", name: "ARAVIND J", dept: "AIR 22" },
    { Image: photo19  , alt: "AKARSH B B", name: "AKARSH B B", dept: "AIR 23" },
    { Image: photo20  , alt: "SENTHILKUMAR V", name: "SENTHILKUMAR V", dept: "AIR 26" },
    { Image: photo21  , alt: "SHREESHAN S", name: "SHREESHAN S", dept: "AIR 27" },
    { Image: photo22  , alt: "MEGHANA I N", name: "MEGHANA I N", dept: "AIR 28" },
    { Image: photo23 , alt: "ABHIMANYU SINGH", name: "ABHIMANYU SINGH", dept: "AIR 29" },
    { Image: photo24  , alt: "SUCHET R BALKAL", name: "SUCHET R BALKAL", dept: "AIR 30" },
    { Image: photo25  , alt: "NARA BHUVANESHWAR BABU", name: "NARA BHUVANESHWAR BABU", dept: "AIR 31", },
    { Image: photo26  , alt: "PULKIT GULATI", name: "PULKIT GULATI", dept: "AIR 34" },
    { Image: photo27  , alt: "SHINDE TUSHAR SHRIHARI", name: "SHINDE TUSHAR SHRIHARI", dept: "AIR 36" },
    { Image: photo28  , alt: "VAISHALI R", name: "VAISHALI R", dept: "AIR 37" },
    { Image: photo29  , alt: "DV SAI CHARAN REDDY", name: "DV SAI CHARAN REDDY", dept: "AIR 38" },
    { Image: photo30  , alt: "SHASHWAT", name: "SHASHWAT", dept: "AIR 39" },
    { Image: photo31  , alt: "ATHARVA TIWARI", name: "ATHARVA TIWARI", dept: "AIR 42" },
    { Image: photo32  , alt: "NISHANT", name: "NISHANT", dept: "AIR 43" },
    { Image: photo33 , alt: "KRISHNA PRASATH B", name: "KRISHNA PRASATH B", dept: "AIR 44" },
    { Image: photo34  , alt: "ANSHUL JAIN", name: "ANSHUL JAIN", dept: "AIR 46" },
    { Image: photo35  , alt: "AKASH VERMA", name: "AKASH VERMA", dept: "AIR 47", },
    { Image: photo36  , alt: "PANNALA SAAHITHI REDDY", name: "PANNALA SAAHITHI REDDY", dept: "AIR 48" },
    { Image: photo37  , alt: "ASHUTOSH RAJ", name: "ASHUTOSH RAJ", dept: "AIR 49" },
    { Image: photo38  , alt: "MOHIT KUMAR BANSAL", name: "MOHIT KUMAR BANSAL", dept: "AIR 50" },
    { Image: photo39  , alt: "ASHUTOSH GUPTA", name: "ASHUTOSH GUPTA", dept: "AIR 52" },
    { Image: photo40  , alt: "BASAV SINGH", name: "BASAV SINGH", dept: "AIR 53" },
    { Image: photo41  , alt: "ARPIT", name: "ARPIT", dept: "AIR 55" },
    { Image: photo42  , alt: "KANHAIYA KUMAR", name: "KANHAIYA KUMAR", dept: "AIR 56" },
    { Image: photo43 , alt: "PRUTHVI RAJ K S B", name: "PRUTHVI RAJ K S B", dept: "AIR 57" },
    { Image: photo44  , alt: "VENKATA SREEKAR PATEL", name: "VENKATA SREEKAR PATEL", dept: "AIR 58" },
    { Image: photo45  , alt: "KUMAR PRIYAM", name: "KUMAR PRIYAM", dept: "AIR 59", },
    { Image: photo46  , alt: "SIVAPRAKASH S V", name: "SIVAPRAKASH S V", dept: "AIR 61" },
    { Image: photo47  , alt: "DEEPANDER", name: "DEEPANDER", dept: "AIR 62" },
    { Image: photo48  , alt: "ADITYA RATNA", name: "ADITYA RATNA", dept: "AIR 63" },
    { Image: photo49  , alt: "LAVANYA SP", name: "LAVANYA SP", dept: "AIR 65" },
    { Image: photo50  , alt: "THOGARU SURYATEJA", name: "THOGARU SURYATEJA", dept: "AIR 66" },
    { Image: photo51  , alt: "BHASWATA SAIKIA", name: "BHASWATA SAIKIA", dept: "AIR 68" },
    { Image: photo52  , alt: "NEELA M", name: "NEELA M", dept: "AIR 69" },
    { Image: photo53 , alt: "DEBASHISH JENA", name: "DEBASHISH JENA", dept: "AIR 70" },
    { Image: photo54  , alt: "HIMANSHU BABAL", name: "HIMANSHU BABAL", dept: "AIR 73" },
    { Image: photo55  , alt: "SHIVAM KUMAR", name: "SHIVAM KUMAR", dept: "AIR 75", },
    { Image: photo56  , alt: "AKANSHA JAIN", name: "AKANSHA JAIN", dept: "AIR 76" },
    { Image: photo57  , alt: "SUGA E", name: "SUGA E", dept: "AIR 78" },
    { Image: photo58  , alt: "NARINDER PAL SINGH", name: "NARINDER PAL SINGH", dept: "AIR 79" },
    { Image: photo59  , alt: "MUTHURASI M", name: "MUTHURASI M", dept: "AIR 83" },
    { Image: photo60  , alt: "NAVANEETH B R", name: "NAVANEETH B R", dept: "AIR 84" },
    { Image: photo61  , alt: "TIJARE PRATHMESH KESHAO", name: "TIJARE PRATHMESH KESHAO", dept: "AIR 85" },
    { Image: photo62  , alt: "YASHASVI MAURYA", name: "YASHASVI MAURYA", dept: "AIR 88" },
    { Image: photo63 , alt: "SIDARTH JAIN", name: "SIDARTH JAIN", dept: "AIR 91" },
    { Image: photo64  , alt: "BODDU HEMANTH", name: "BODDU HEMANTH", dept: "AIR 93" },
    { Image: photo65  , alt: "ANJALI BHAVANA", name: "ANJALI BHAVANA", dept: "AIR 94", },
    { Image: photo66  , alt: "AMRENDRA SINGH", name: "AMRENDRA SINGH", dept: "AIR 95" },
    { Image: photo67  , alt: "JHANSI N", name: "JHANSI N", dept: "AIR 96" },
    { Image: photo68  , alt: "HARPREET KAUR", name: "HARPREET KAUR", dept: "AIR 97" },
    { Image: photo69  , alt: "NIKHIL CHAUHAN", name: "NIKHIL CHAUHAN", dept: "AIR 99" },
    { Image: photo70  , alt: "AKASH SAHU", name: "AKASH SAHU", dept: "AIR 101" },
    { Image: photo71  , alt: "AKELLA CHAITANYA MADHAVUDU", name: "AKELLA CHAITANYA MADHAVUDU", dept: "AIR 102" },
    { Image: photo72  , alt: "ANIL PATIL", name: "ANIL PATIL", dept: "AIR 103" },
    { Image: photo73 , alt: "MD FARAZ ZAHIR", name: "MD FARAZ ZAHIR", dept: "AIR 105" },
    { Image: photo74  , alt: "RAJAT TRIPATHI", name: "RAJAT TRIPATHI", dept: "AIR 106" },
    { Image: photo75  , alt: "PRABHAKAR KUMAR VERMA", name: "PRABHAKAR KUMAR VERMA", dept: "AIR 107", },
    { Image: photo76  , alt: "NAVDEEP SINGH", name: "NAVDEEP SINGH", dept: "AIR 111" },
    { Image: photo77  , alt: "RAHUL", name: "RAHUL", dept: "AIR 113" },
    { Image: photo78  , alt: "ISHANG LAL", name: "ISHANG LAL", dept: "AIR 115" },
    { Image: photo79  , alt: "RAMESH CHAND MEENA", name: "RAMESH CHAND MEENA", dept: "AIR 116" },
    { Image: photo80  , alt: "ANAND JUSTIN", name: "ANAND JUSTIN", dept: "AIR 117" },
    { Image: photo81  , alt: "SHUSHMITHA R", name: "SHUSHMITHA R", dept: "AIR 118" },
    { Image: photo82  , alt: "RINKU MEENA", name: "RINKU MEENA", dept: "AIR 120" },
    { Image: photo83 , alt: "VISHALKUMAR SURESH HOSAMANI", name: "VISHALKUMAR SURESH HOSAMANI", dept: "AIR 122" },
    { Image: photo84  , alt: "POOJA MEENA", name: "POOJA MEENA", dept: "AIR 123" },
    { Image: photo85  , alt: "RAJ BAHADUR SINGH MEENA", name: "RAJ BAHADUR SINGH MEENA", dept: "AIR 124", },
    { Image: photo86  , alt: "AMLAN KUMAR SAHOO", name: "AMLAN KUMAR SAHOO", dept: "AIR 126" },
    { Image: photo87  , alt: "FATE SINGH MEENA", name: "FATE SINGH MEENA", dept: "AIR 128" },
    { Image: photo88  , alt: "KOPPULA BALA RAJU", name: "KOPPULA BALA RAJU", dept: "AIR 129" },
    { Image: photo89  , alt: "SACHIN KUMAR", name: "SACHIN KUMAR", dept: "AIR 131" },
    { Image: photo90  , alt: "CHANCHAL PANWAR", name: "CHANCHAL PANWAR", dept: "AIR 133" },
    { Image: photo91  , alt: "SHAILLEY RAJ", name: "SHAILLEY RAJ", dept: "AIR 134" },
    { Image: photo92  , alt: "YUVRAJ SINGH DIGRA", name: "YUVRAJ SINGH DIGRA", dept: "AIR 135" },
    { Image: photo93 , alt: "YOGENDER MEENA", name: "YOGENDER MEENA", dept: "AIR 136" },
    { Image: photo94  , alt: "SURWADE SUMEDH SANJAY", name: "SURWADE SUMEDH SANJAY", dept: "AIR 137" },
    { Image: photo95  , alt: "GAUTAM PADIBHAR", name: "GAUTAM PADIBHAR", dept: "AIR 139", },
    { Image: photo96  , alt: "GAJENDRA SINGH MEENA", name: "GAJENDRA SINGH MEENA", dept: "AIR 142" },
    { Image: photo97  , alt: "BHOJ KEYUR MAHESHBHAI", name: "BHOJ KEYUR MAHESHBHAI", dept: "AIR 143" },
    { Image: photo98  , alt: "ALANKRIT GAUTAM", name: "ALANKRIT GAUTAM", dept: "AIR 144" },
    { Image: photo99  , alt: "MIDHUNMOHAN S B", name: "MIDHUNMOHAN S B", dept: "AIR 145" },
    { Image: photo100  , alt: "MANOJ H P", name: "MANOJ H P", dept: "AIR 146" },
    { Image: photo101  , alt: "JAY PRAKASH", name: "JAY PRAKASH", dept: "AIR 147" },
    
]


const resultimages29 = [
    { Image: ifsim1 , alt: "KANIKA ANABH", name: "KANIKA ANABH", dept: "AIR 1" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim2 , alt: "KHANDELWAL ANAND ANILKUMAR", name: "KHANDELWAL ANAND ANILKUMAR", dept: "AIR 2" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim3 , alt: "ANUBHAV SINGH", name: "ANUBHAV SINGH", dept: "AIR 3" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim4 , alt: "SANSKAR VIJAY", name: "SANSKAR VIJAY", dept: "AIR 6" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim5 , alt: "MAYANK PUROHIT", name: "MAYANK PUROHIT", dept: "AIR 7" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim6 , alt: "SANISH KUMAR SINGH", name: "SANISH KUMAR SINGH", dept: "AIR 8" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim7 , alt: "CHADA NIKHIL REDDY", name: "CHADA NIKHIL REDDY", dept: "AIR 11" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim8 , alt: "YEDUGURI AISWARYA REDDY", name: "YEDUGURI AISWARYA REDDY", dept: "AIR 13" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim9 , alt: "ROHITH JAYARAJ", name: "ROHITH JAYARAJ", dept: "AIR 14" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim10 ,alt: "NAMRATHA N", name: "NAMRATHA N", dept: "AIR 17" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim11 ,alt: "DIVYANSHU PAL NAGAR", name: "DIVYANSHU PAL NAGAR", dept: "AIR 18" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim12 , alt: "PRANAY PRATAP", name: "PRANAY PRATAP", dept: "AIR 19" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim13 , alt: "RAHUL GUPTA", name: "RAHUL GUPTA", dept: "AIR 20" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim14 , alt: "AKANKSHA PUWAR", name: "AKANKSHA PUWAR", dept: "AIR 21" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim15 , alt: "ANUSHA ROOHI SIDDIQUE", name: "ANUSHA ROOHI SIDDIQUE", dept: "AIR 22" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim16 , alt: "NILABHARATHI M V ", name: "NILABHARATHI M V ", dept:"AIR 24" , toppersupsc: "toppersupsc",cont: "GSPCM,Moksha Freshers, Naan Mudhalvan, Prestorming 2022 ,CivilIASation" },
    { Image: ifsim17 , alt: "SHASHI SHEKHAR ", name: "SHASHI SHEKHAR ", dept:"AIR 29" , toppersupsc: "toppersupsc",cont: "Prestorming 2022 , CivilIASation" },
    { Image: ifsim18 , alt: "C E DEEKSHITH ", name: " C E DEEKSHITH", dept:"AIR 30" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim19 , alt: "VINAY BUDANUR ", name: " VINAY BUDANUR", dept:"AIR 31" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim20 , alt: "TANMAY", name: "TANMAY ", dept:"AIR 32" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim21 , alt: " SHRADDHESH CHANDRA", name: "SHRADDHESH CHANDRA ", dept:"AIR 33" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim22 , alt: "JAVED AHMAD KHAN ", name: "JAVED AHMAD KHAN ", dept:"AIR 36" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim23 , alt: "SUMANT S JANADRI ", name: " SUMANT S JANADRI", dept:"AIR 37" , toppersupsc: "toppersupsc",cont: "Agriculture TS 2023 , CivilIASation" },
    { Image: ifsim24 , alt: "CHERUKU AVINASH REDDY ", name: "CHERUKU AVINASH REDDY ", dept:"AIR 40" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim25 , alt: "ANANDKUMAR ", name: " ANANDKUMAR", dept:"AIR 41" , toppersupsc: "toppersupsc",cont: " Agriculture 2023 ,CivilIASation" },
    { Image: ifsim26 , alt: " SHRUTI CHAUDHARY", name: "SHRUTI CHAUDHARY ", dept:"AIR 42" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim27 , alt: "ARAVINDKUMAR R ", name: " ARAVINDKUMAR R", dept:"AIR 43" , toppersupsc: "toppersupsc",cont: "CivilIASation , TNPSC Group 1 Mains TS" },
    { Image: ifsim28 , alt: " KISHLAY JHA", name: "KISHLAY JHA ", dept:"AIR 44" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim29 , alt: "PRABHUTOSHAN MISHRA ", name: " PRABHUTOSHAN MISHRA", dept:"AIR 45" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim30 , alt: " RAHUL SHEKHAR", name: " RAHUL SHEKHAR", dept:"AIR 46" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim31 , alt: " ABHIGYAN KHAUND", name: " ABHIGYAN KHAUND", dept:"AIR 48" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim32 , alt: "CHINTAKAYALA LAVA KUMAR ", name: " CHINTAKAYALA LAVA KUMAR", dept:"AIR 49" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim33 , alt: "PRANSHU CHANDANI ", name: "PRANSHU CHANDANI ", dept:"AIR 50" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim34 , alt: "SAPNA CHANDEL ", name: "SAPNA CHANDEL ", dept:"AIR 51" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim35 , alt: "SAURABH SHEKHAR ", name: " SAURABH SHEKHAR", dept:"AIR 52" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim36 , alt: "ATLA THARUN TEJA ", name: "ATLA THARUN TEJA ", dept:"AIR 53" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim37 , alt: " ANKIT ABHISHEK", name: " ANKIT ABHISHEK", dept:"AIR 56" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim38 , alt: "ADITYA JHA ", name: "ADITYA JHA ", dept:"AIR 58" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim39 , alt: "MADHU SURYA M ", name: " MADHU SURYA M", dept:"AIR 60" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim40 , alt: "PRASHANT KUMAR SINGH ", name: " PRASHANT KUMAR SINGH", dept:"AIR 61" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim41 , alt: "SUGANYA S ", name: " SUGANYA S", dept:"AIR 62" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim42 , alt: "AHER PRASAD ", name: "AHER PRASAD ", dept:"AIR 63" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim43 , alt: "AKSHAT JAIN", name: "AKSHAT JAIN ", dept:"AIR 64" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim44 , alt: "ANKIT JARWAL ", name: "ANKIT JARWAL ", dept:"AIR 66" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim45 , alt: "SRINJAY KUMAR ", name: "SRINJAY KUMAR ", dept:"AIR 67" , toppersupsc: "toppersupsc",cont: "Moksha Freshers" },
    { Image: ifsim46 , alt: "SOMESH SONI", name: "SOMESH SONI", dept:"AIR 68" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim47 , alt: "VISHWAKARMA DEEPAK RAMESH ", name: "VISHWAKARMA DEEPAK RAMESH ", dept:"AIR 71" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim48 , alt: "SHRIDEVI MALAPPA POL ", name: "SHRIDEVI MALAPPA POL", dept:"AIR 73" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim49 , alt: "UDAYA KUMAR K ", name: "UDAYA KUMAR K", dept:"AIR 77" , toppersupsc: "toppersupsc",cont: "Geology TS , CivilIASation" },
    { Image: ifsim50 , alt: "ADITYA ", name: "ADITYA", dept:"AIR 79" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim51, alt: "BHAVESH BHOJRAJ ROYADA ", name: "BHAVESH BHOJRAJ ROYADA", dept:"AIR 86" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim52, alt: "SISIRA T S ", name: "SISIRA T S", dept:"AIR 87" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim53 , alt: "BIBISHA J ", name: "BIBISHA J", dept:"AIR 88" , toppersupsc: "toppersupsc",cont: "Moksha Freshers, Agriculture TS ,CivilIASation" },
    { Image: ifsim54 , alt: "ANAND SHARMA ", name: "ANAND SHARMA", dept:"AIR 89" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim55 , alt: "RAM PRAKASH B ", name: "RAM PRAKASH B", dept:"AIR 93" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim56 , alt: "SHRUTI JAIN ", name: "SHRUTI JAIN", dept:"AIR 95" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim57 , alt: "VISHWAS S M ", name: "VISHWAS S M", dept:"AIR 98" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim58 , alt: "DHARMADURAI K ", name: "DHARMADURAI K", dept:"AIR 101" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim59 , alt: "KAUSHIK V ", name: "KAUSHIK V", dept:"AIR 102" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim60 , alt: " SHUBHAM SATYARTHI", name: "SHUBHAM SATYARTHI", dept:"AIR 103" , toppersupsc: "toppersupsc",cont: "Moksha AIMT , CivilIASation" },
    { Image: ifsim61 , alt: "SAURABH SHUBHAM ", name: " SAURABH SHUBHAM", dept:"AIR 109" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim62 , alt: "BLESSY STEJIL P ", name: "BLESSY STEJIL P ", dept:"AIR 110" , toppersupsc: "toppersupsc",cont: "Naan Mudhalvan, Sociology TS , CivilIASation" },
    { Image: ifsim63 , alt: "CHANDRAKANT DIGARSE ", name: "CHANDRAKANT DIGARSE ", dept:"AIR 111" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim64 , alt: "TEJPAL SHESHAMA", name: "TEJPAL SHESHAMA ", dept:"AIR 113" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim65 , alt: "AHER ABHIJIT SAHADEO ", name: "AHER ABHIJIT SAHADEO ", dept:"AIR 114" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim66 , alt: "DEEPAK KORKU ", name: "DEEPAK KORKU ", dept:"AIR 115" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim67 , alt: "KENNETH CHAKMA ", name: "KENNETH CHAKMA ", dept:"AIR 116" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim68 , alt: "SUBRAT SINGH ", name: "SUBRAT SINGH ", dept:"AIR 117" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim69 , alt: "RAKESH E ", name: "RAKESH E ", dept:"AIR 122" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim70 , alt: "P ARUN SRINIVAS ", name: "P ARUN SRINIVAS ", dept:"AIR 125" , toppersupsc: "toppersupsc",cont: "Prestorming 2022,23, Mainstorming 2019 , CivilIASation" },
    { Image: ifsim71 , alt: "YAWAN CHOWDHARY ", name: "YAWAN CHOWDHARY ", dept:"AIR 126" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim72 , alt: "GAURAV KUMAR CHARNAWAT ", name: "GAURAV KUMAR CHARNAWAT ", dept:"AIR 130" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim73 , alt: "GAJENDRA SINGH MEENA ", name: "GAJENDRA SINGH MEENA ", dept:"AIR 131" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim74 , alt: "GHULAM HAIDER ", name: "GHULAM HAIDER ", dept:"AIR 132" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim75 , alt: "VISHAL DEV ", name: "VISHAL DEV ", dept:"AIR 135" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim76 , alt: "SANTHOSHKUMAR E K ", name: "SANTHOSHKUMAR E K ", dept:"AIR 138" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim77 , alt: "PATIL SHUBHAM SHATRUGHNA ", name: "PATIL SHUBHAM SHATRUGHNA ", dept:"AIR 141" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifsim78 , alt: "SACHIN K L ", name: "SACHIN K L ", dept:"AIR 143" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    
]  



const resultimages28 = [
    { Image: ifspic1 , alt: "KALE PRATIKSHA NANASAHEB", name: "KALE PRATIKSHA NANASAHEB", dept: "AIR 2" , toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic2 , alt: "SWASTIC YADUVANSHI", name: "SWASTIC YADUVANSHI", dept: "AIR 3" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic3 , alt: "PANDIT SHIRIN SANJAY", name: "PANDIT SHIRIN SANJAY", dept: "AIR 4" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic4 , alt: "VIDYANSHU SHEKHAR JHA", name: "VIDYANSHU SHEKHAR JHA", dept: "AIR 5" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic5 , alt: "ROHAN TIWARI", name: "ROHAN TIWARI", dept: "AIR 6" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic6 , alt: "KAVYA Y S", name: "KAVYA Y S", dept: "AIR 7" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic7 , alt: "ADARSH G", name: "ADARSH G", dept: "AIR 8" ,toppersupsc: "toppersupsc",cont: "Prefit,CivilIASation"  },
    { Image: ifspic8 , alt: "PANKAJ CHOUDHARY", name: "PANKAJ CHOUDHARY", dept: "AIR 9" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic9 , alt: "SHASHANK BHARDWAJ", name: "SHASHANK BHARDWAJ", dept: "AIR 10" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic10 , alt: "SANA FAYAZ", name: "SANA FAYAZ", dept: "AIR 12" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic11, alt: "MEDHA SINHA", name: "MEDHA SINHA", dept: "AIR 13" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic12, alt: "ANKAN BOHARA", name: "ANKAN BOHARA", dept: "AIR 14" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic13 , alt: "PRACHI GUPTA", name: "PRACHI GUPTA", dept: "AIR 16" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic14 , alt: "PATOLIYA RAJ BHIKHUBHAI", name: "PATOLIYA RAJ BHIKHUBHAI", dept: "AIR 17" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic15 , alt: "KRUPA A JAIN", name: "KRUPA A JAIN", dept: "AIR 18" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic16 , alt: "RAHULGOWDA R", name: "RAHULGOWDA R", dept: "AIR 20" ,toppersupsc: "toppersupsc",cont: "GSPCM,CivilIASation,Agriculture Test Series"  },
    { Image: ifspic17, alt: "AMITEJ PANGTEY", name: "AMITEJ PANGTEY", dept: "AIR 21" ,toppersupsc: "toppersupsc",cont: "Moksha Veterans,CivilIASation"  },
    { Image: ifspic18 , alt: "KALAL NEELAM GOPALLALJI", name: "KALAL NEELAM GOPALLALJI", dept: "AIR 24" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic19 , alt: "PRIYA AGGARWAL", name: "PRIYA AGGARWAL", dept: "AIR 26" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic20 , alt: "JATIN BABU S", name: "JATIN BABU S", dept: "AIR 27" ,toppersupsc: "toppersupsc",cont: "Moksha Veterans,CivilIASation,Sociology Test Series"  },
    { Image: ifspic21 , alt: "AKSHAT PANDEY", name: "AKSHAT PANDEY", dept: "AIR 29" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic22 , alt: "HEMANT PRATAP SINGH", name: "HEMANT PRATAP SINGH", dept: "AIR 30" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic23 , alt: "CHINNA VISHWANATH BHUSARADDI", name: "CHINNA VISHWANATH BHUSARADDI", dept: "AIR 31" ,toppersupsc: "toppersupsc",cont: "GSPCM" },
    { Image: ifspic24 , alt: "JIGYASU AGRAWAL", name: "JIGYASU AGRAWAL", dept: "AIR 32" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic25 , alt: "SOWMYA R A", name: "SOWMYA R A", dept: "AIR 33" ,toppersupsc: "toppersupsc",cont: "CivilIASation,Agriculture Test Series" },
    { Image: ifspic26 , alt: "ABHISHEK SANGWAN", name: "ABHISHEK SANGWAN", dept: "AIR 34" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic27 , alt: "RAJAT KUMAR SINGH", name: "RAJAT KUMAR SINGH", dept: "AIR 35" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic28 , alt: "LABDHI JAIN", name: "LABDHI JAIN", dept: "AIR 36" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic29 , alt: "SINGHAL YASH CHANDRAPRAKASH", name: "SINGHAL YASH CHANDRAPRAKASH", dept: "AIR 37" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic30 , alt: "HIMANSHU", name: "HIMANSHU", dept: "AIR 38" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic31 , alt: "SWETA", name: "SWETA", dept: "AIR 39" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic32 , alt: "PANDURANG S KAMBALI", name: "PANDURANG S KAMBALI", dept: "AIR 42" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic33 , alt: "PATEL MITULKUMAR ASHWINBHAI", name: "PATEL MITULKUMAR ASHWINBHAI", dept: "AIR 43" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic34 , alt: "MANNEM AJAY KUMAR", name: "MANNEM AJAY KUMAR", dept: "AIR 44" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic35 , alt: "THEJAS N", name: "THEJAS N", dept: "AIR 45" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic36 , alt: "YADAV MRUGAJA JALINDAR", name: "YADAV MRUGAJA JALINDAR", dept: "AIR 47" ,toppersupsc: "toppersupsc",cont: "CivilIASation"},
    { Image: ifspic37 , alt: "PARAKH SARDA", name: "PARAKH SARDA", dept: "AIR 48" ,toppersupsc: "toppersupsc",cont: "Forestry Test Series, Geology Test Series" },
    { Image: ifspic38 , alt: "INAMDAR ABHISHEK AJIT", name: "INAMDAR ABHISHEK AJIT", dept: "AIR 49" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic39 , alt: "PEDDIREDDY VAASANTHI", name: "PEDDIREDDY VAASANTHI", dept: "AIR 50" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic40 , alt: "PATIL LOKESH MANOHAR", name: "PATIL LOKESH MANOHAR", dept: "AIR 51" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic41 , alt: "GOBBILLA KRISHNASREEVASTAV", name: "GOBBILLA KRISHNASREEVASTAV", dept: "AIR 52" ,toppersupsc: "toppersupsc",cont: "GSPCM 2017- 18, Sociology,Moksha Veterans,Sociology TS" },
    { Image: ifspic42 , alt: "SOURABH KUMAR JAT", name: "SOURABH KUMAR JAT", dept: "AIR 54" ,toppersupsc: "toppersupsc",cont: "CivilIASation"},
    { Image: ifspic43 , alt: "EKAM SINGH", name: "EKAM SINGH", dept: "AIR 56" ,toppersupsc: "toppersupsc",cont: "Prefit"},
    { Image: ifspic44 , alt: "KUNAL MISHRA", name: "KUNAL MISHRA", dept: "AIR 57" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic45 , alt: "ATUL TIWARI", name: "ATUL TIWARI", dept: "AIR 58" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic46 , alt: "AKSHAY JAIN", name: "AKSHAY JAIN", dept: "AIR 59" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic47 , alt: "SANKET ADHAO", name: "SANKET ADHAO", dept: "AIR 61" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic48 , alt: "BHARATH PRADEEV D", name: "BHARATH PRADEEV D", dept: "AIR 62" ,toppersupsc: "toppersupsc",cont: "GSPCM (2018-19),Moksha Freshers" },
    { Image: ifspic49 , alt: "PREETI YADAV", name: "PREETI YADAV", dept: "AIR 63" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic50 , alt: "GOVINTHRAM A", name: "GOVINTHRAM A", dept: "AIR 64" ,toppersupsc: "toppersupsc",cont: "Moksha Freshers,CivilIASation" },
    { Image: ifspic51 , alt: "NIHAL CHAND", name: "NIHAL CHAND", dept: "AIR 65" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic52 , alt: "DHINO PURUSHOTHAMAN", name: "DHINO PURUSHOTHAMAN", dept: "AIR 67" ,toppersupsc: "toppersupsc",cont: "Forestry optional class,Moksha Veterans, CivilIASation" },
    { Image: ifspic53 , alt: "DIWAKAR SWAROOP", name: "DIWAKAR SWAROOP", dept: "AIR 68" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic54 , alt: "RONEN SINGH", name: "RONEN SINGH", dept: "AIR 69" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic55 , alt: "SHINDE SAYALI SATISH", name: "SHINDE SAYALI SATISH", dept: "AIR 70" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic56 , alt: "SANCHIT VIJAY", name: "SANCHIT VIJAY", dept: "AIR 71" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic57 , alt: "RAJESH KUMAR", name: "RAJESH KUMAR", dept: "AIR 72" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation,Geology TS"},
    { Image: ifspic58 , alt: "VENNAM ANUSHA", name: "VENNAM ANUSHA", dept: "AIR 73" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic59 , alt: "TUMMALA KRISHNA CHAITANYA", name: "TUMMALA KRISHNA CHAITANYA", dept: "AIR 74" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic60 , alt: "HARVEER SINGH JAGARWAR", name: "HARVEER SINGH JAGARWAR", dept: "AIR 75" ,toppersupsc: "toppersupsc",cont: "Forestry optional class,Moksha Veterans, CivilIASation" },
    { Image: ifspic61 , alt: "KADAM AKASH DHANAJI", name: "KADAM AKASH DHANAJI", dept: "AIR 76" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation,Sociology TS"},
    { Image: ifspic62 , alt: "PRADHUMN SINGH BHITTU", name: "PRADHUMN SINGH BHITTU", dept: "AIR 77" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic63 , alt: "HIMANSHU DWIVEDI", name: "HIMANSHU DWIVEDI", dept: "AIR 78" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic64 , alt: "VINOTH A R", name: "VINOTH A R", dept: "AIR 79" ,toppersupsc: "toppersupsc",cont: "Moksha Veterans , Prefit, CivilIASation" },
    { Image: ifspic65 , alt: "SUMIT DHAYAL", name: "SUMIT DHAYAL", dept: "AIR 80" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic66 , alt: "PRIYA DHARSHINI S", name: "PRIYA DHARSHINI S", dept: "AIR 82" ,toppersupsc: "toppersupsc",cont: "Forestry class, Geology class,CivilIASation" },
    { Image: ifspic67 , alt: "SINGURU KRISHNA CHAITANYA", name: "SINGURU KRISHNA CHAITANYA", dept: "AIR 83" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic68 , alt: "SUSHANT KUMAR", name: "SUSHANT KUMAR", dept: "AIR 84" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic69 , alt: "PRASATH S", name: "PRASATH S", dept: "AIR 85" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic70 , alt: "SHRAWAN LAL", name: "SHRAWAN LAL", dept: "AIR 86" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic71 , alt: "VIGNESH S A", name: "VIGNESH S A", dept: "AIR 87" ,toppersupsc: "toppersupsc",cont: "Prestorming,CivilIASation" },
    { Image: ifspic72 , alt: "VIPUL GARG", name: "VIPUL GARG", dept: "AIR 89" ,toppersupsc: "toppersupsc",cont: "Moksha Veterans" },
    { Image: ifspic73 , alt: "NISHA SN", name: "NISHA SN", dept: "AIR 90" ,toppersupsc: "toppersupsc",cont: "GSPCM,CivilIASation" },
    { Image: ifspic74 , alt: "HINGE HARSHAD PANDURANG", name: "HINGE HARSHAD PANDURANG", dept: "AIR 93" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic75 , alt: "RAHUL KUMAR", name: "RAHUL KUMAR", dept: "AIR 95" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic76 , alt: "ABHAY PRATAP SINGH", name: "ABHAY PRATAP SINGH", dept: "AIR 95" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic77 , alt: "MAHARSHI KUMAR", name: "MAHARSHI KUMAR", dept: "AIR 96" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic78 , alt: "AKASH KUMAR", name: "AKASH KUMAR", dept: "AIR 97" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic79 , alt: "BHUVANESH N R", name: "BHUVANESH N R", dept: "AIR 98" ,toppersupsc: "toppersupsc" ,cont: "GSPCM 2017- 18,CivilIASation"},
    { Image: ifspic80 , alt: "MAMILE KUNAL MAHARUDRA", name: "MAMILE KUNAL MAHARUDRA", dept: "AIR 99" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic81 , alt: "WALE AKSHAY POPAT", name: "WALE AKSHAY POPAT", dept: "AIR 100" ,toppersupsc: "toppersupsc" ,cont: "Agriculture Test Series"},
    { Image: ifspic82 , alt: "ADITYA RANA", name: "ADITYA RANA", dept: "AIR 102" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic83 , alt: "ANUBHAV JAIN", name: "ANUBHAV JAIN", dept: "AIR 102" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic84 , alt: "RAHUL J PATIL", name: "RAHUL J PATIL", dept: "AIR 103" ,toppersupsc: "toppersupsc",cont: "Moksha Mock Test" },
    { Image: ifspic85 , alt: "P R SARBAJIT", name: "P R SARBAJIT", dept: "AIR 104" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic86 , alt: "KOLLI ANUSHA", name: "KOLLI ANUSHA", dept: "AIR 106" ,toppersupsc: "toppersupsc" ,cont: "Moksha Mock Test,CivilIASation"},
    { Image: ifspic87 , alt: "NIHAL NANECHA", name: "NIHAL NANECHA", dept: "AIR 108" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic88 , alt: "BONTHALA SAI VINOD KRISHNA", name: "BONTHALA SAI VINOD KRISHNA", dept: "AIR 109" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic89 , alt: "KESHAV PRASOON", name: "KESHAV PRASOON", dept: "AIR 110" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic90 , alt: "NAGABHUSHANA S", name: "NAGABHUSHANA S", dept: "AIR 111" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic91 , alt: "SHEWALE VYANKATESH GANGADHAR", name: "SHEWALE VYANKATESH GANGADHAR", dept: "AIR 113" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic92 , alt: "NISHANT DESHMUKH", name: "NISHANT DESHMUKH", dept: "AIR 114" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic93 , alt: "ASWINI S", name: "ASWINI S", dept: "AIR 115" ,toppersupsc: "toppersupsc" ,cont: "GSPCM (2017-2018),Prefit,CivilIASation"},
    { Image: ifspic94 , alt: "ANUP NAYAK", name: "ANUP NAYAK", dept: "AIR 116" ,toppersupsc: "toppersupsc" ,cont: "Prestorming"},
    { Image: ifspic95 , alt: "CHAKRADHAR S", name: "CHAKRADHAR S", dept: "AIR 117" ,toppersupsc: "toppersupsc" ,cont: "Mainstorming 2022,CivilIASation"},
    { Image: ifspic96 , alt: "INGILALA MURALI KRISHNA", name: "INGILALA MURALI KRISHNA", dept: "AIR 118" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic97 , alt: "AQUIB JAMAL E", name: "AQUIB JAMAL E", dept: "AIR 119" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic98 , alt: "CHIDHANANDA H V", name: "CHIDHANANDA H V", dept: "AIR 120" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic99 , alt: "PATIL KUNAL NANA", name: "PATIL KUNAL NANA", dept: "AIR 121" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic100 , alt: "SHIVANI SINGH", name: "SHIVANI SINGH", dept: "AIR 122" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic101 , alt: "CHANDRABHUSHAN", name: "CHANDRABHUSHAN", dept: "AIR 123" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation"},
    { Image: ifspic102 , alt: "RIMITA SAHA", name: "RIMITA SAHA", dept: "AIR 125" ,toppersupsc: "toppersupsc"  ,cont: "CivilIASation"},
    { Image: ifspic103 , alt: "SHUBHAM KANOUJIA", name: "SHUBHAM KANOUJIA", dept: "AIR 127" ,toppersupsc: "toppersupsc"  ,cont: "CivilIASation"},
    { Image: ifspic104 , alt: "HARSH VERMA", name: "HARSH VERMA", dept: "AIR 128" ,toppersupsc: "toppersupsc"  ,cont: "CivilIASation"},
    { Image: ifspic105 , alt: "SAURABH RAI RATHORE", name: "SAURABH RAI RATHORE", dept: "AIR 129" ,toppersupsc: "toppersupsc"  ,cont: "CivilIASation"},
    { Image: ifspic106 , alt: "PORIKA LAVA KUMAR", name: "PORIKA LAVA KUMAR", dept: "AIR 130" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation" },
    { Image: ifspic107 , alt: "SAICHAITANYA JADHAV", name: "SAICHAITANYA JADHAV", dept: "AIR 131" ,toppersupsc: "toppersupsc",cont: "CivilIASation" },
    { Image: ifspic108 , alt: "SANDEEP C", name: "SANDEEP C", dept: "AIR 132" ,toppersupsc: "toppersupsc",cont: "Moksha Freshers,CivilIASation" },
    { Image: ifspic109 , alt: "RAVINDRA KUMAR VERMA", name: "RAVINDRA KUMAR VERMA", dept: "AIR 133" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic110 , alt: "GAUGIN GYANENDRA SINGH", name: "GAUGIN GYANENDRA SINGH", dept: "AIR 134" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation" },
    { Image: ifspic111 , alt: "BANOTHU BHARATH KUMAR", name: "BANOTHU BHARATH KUMAR", dept: "AIR 135" ,toppersupsc: "toppersupsc",cont: "Moksha Mock Test,CivilIASation"  },
    { Image: ifspic112 , alt: "VIKRAM HIRE", name: "VIKRAM HIRE", dept: "AIR 136" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation" },
    { Image: ifspic113 , alt: "MADHUSUDAN KANNUR", name: "MADHUSUDAN KANNUR", dept: "AIR 137" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation" },
    { Image: ifspic114 , alt: "YUKTA MEENA", name: "YUKTA MEENA", dept: "AIR 141" ,toppersupsc: "toppersupsc" ,cont: "Moksha Mock Test,CivilIASation" },
    { Image: ifspic115 , alt: "ANIRUDH KATTIMANI", name: "ANIRUDH KATTIMANI", dept: "AIR 142" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation" },
    { Image: ifspic116 , alt: "RAHUL RAJ", name: "RAHUL RAJ", dept: "AIR 143" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic117 , alt: "HIMANSHU KUMAR", name: "HIMANSHU KUMAR", dept: "AIR 144" ,toppersupsc: "toppersupsc",cont: "CivilIASation"  },
    { Image: ifspic118 , alt: "KHANDRE RAMANAND KISHANRAO", name: "KHANDRE RAMANAND KISHANRAO", dept: "AIR 145" ,toppersupsc: "toppersupsc" ,cont: "CivilIASation" },
    
    
]

const Results = () => {
    const [img, setimg] = useState(resultimages)
    const [content, setcontent] = useState(boxlist)

    const onchange = (selectedDataIndex) => {

        if(selectedDataIndex === 0 || selectedDataIndex === '0'){
            setinitialCallselect(0)    
            setShowIfs(select)
            onchange1('0')
            setimg(select[0].images)
            setcontent(select[0]?.box)
        }
        else{
            onchange1('0')
            setinitialCallselect(1)
            setShowIfs(select1)         
            setimg(select1[0].images)
            setcontent(select1[0]?.box)
        }
       document.getElementById("showValue").selectedIndex = "0"
    }

    const onchange1 = (selectedDataIndex) => {

        if(initialCallselect === 0){
           setimg(select[selectedDataIndex].images)
           setcontent(select[selectedDataIndex]?.box)
        }
        else{
          setimg(select1[selectedDataIndex].images)
          setcontent(select1[selectedDataIndex]?.box)
        }
    }

    const [showResults, setShowResults] = useState(true)
    const [showResults1, setShowResults1] = useState(true)
    const [initialCall, setinitialCall] = useState(0)
    const [showIfs, setShowIfs] = useState([])
    const [initialCallselect, setinitialCallselect] = useState(0)
    const list = () => setShowResults(false)
    const firstclick = () => setShowResults(true)

    useEffect(()=>{
        if(initialCall===0){
            setinitialCall(0+1);
            onchange(0);
            setinitialCallselect(0)
        }  
    })

    const renderColoredText = (text) => {
        // Check if 'text' is defined and is a string before attempting to split
        if (typeof text !== 'string' || text === '') {
          return text; // Return the original text if it's not a string or is empty
        }
      
        // Split the text by "IAS" and wrap each occurrence of "IAS" in a red <span>
        const parts = text.split('IAS');
        return parts.map((part, index) => (
          <React.Fragment key={index}>
            {part}
            {index < parts.length - 1 && <span style={{ color: 'red' }}>IAS</span>}
          </React.Fragment>
        ));
      };
    const select = [

         {
            value: "CSE 2024",
            images: resultimages2024,
            box: boxlist2024
        },
        
        {
            value: "CSE 2023",
            images: resultimages2023,
            box: boxlist
        },


        {
            value: "CSE 2022",
            images: resultimages,
            box: boxlist
        },
        {
            value: "CSE 2021",
            images: resultimages1,
            box: boxlist1
        },
        {
            value: "CSE 2020",
            images: resultimages3,
            box: boxlist3
        },
        {
            value: "CSE 2019",
            images: resultimages5,
            box: boxlist5
        },
        {
            value: "2018",
            images: resultimages7,
            box: boxlist7
        },
        {
            value: "2017",
            images: resultimages9
        },
        {
            value: "2016",
            images: resultimages11,
            box: boxlist11
        },
        {
            value: "2015",
            images: resultimages14
        },
        {
            value: "2014",
            images: resultimages15
        },
        {
            value: "2013",
            images: resultimages17
        },
        {
            value: "2012",
            images: resultimages19
        },
        {
            value: "2011",
            images: resultimages20
        },
        {
            value: "2010",
            images: resultimages21
        },
        {
            value: "2009",
            images: resultimages22
        },
        {
            value: "2008",
            images: resultimages23
        },
        {
            value: "2007",
            images: resultimages24
        },
        {
            value: "2006",
            images: resultimages25
        },
        {
            value: "2005",
            images: resultimages26
        }
    ]

    const select1 = [

        {
            value: "IFS 2024",
            images: resultimages29
        },

        {
            value: "IFS 2023",
            images: resultimages28
        },

        {
            value: "IFS 2022",
            images: resultimages27
        },
        {
            value: "IFS 2021",
            images: resultimages2
        },
        {
            value: "IFS 2020",
            images: resultimages4
        },
        {
            value: "IFS 2019",
            images: resultimages6
        },
        {
            value: "IFS 2018",
            images: resultimages8
        },
        {
            value: "IFS 2017",
            images: resultimages10
        },
        {
            value: "IFS 2016",
            images: resultimages12
        },
        {
            value: "IFS 2015",
            images: resultimages13
        },
        {
            value: "IFS 2014",
            images: resultimages16
        },
        {
            value: "IFS 2013",
            images: resultimages18
        }
    ]

    const select2 = [
        {
            value: "CSE Results"
        },
        {
            value: "IFS Results"
        }
    ]
  
    return (
        <>

        <Head>
            <meta charset="UTF-8" />
            
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="robots" content="noodp,noydir" />
            <meta name="robots" content="index,follow" />
            <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
            <meta property="article:publisher" content="https://www.facebook.com/shankariasacademy" />
            <meta property="article:modified_time" content="2024-01-25T05:43:44+00:00" />
            <title>Our Toppers | Shankar IAS Academy</title>
            <meta name="title" content="Our Toppers | Shankar IAS Academy" />
            <meta name="description" content="Meet Shankar IAS Academy's Toppers - Our Achievers inspire success. Learn from their journeys, strategies, and become the next success story in UPSC." />
            <link rel="canonical" href="https://www.shankariasacademy.com/our-achievers/" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="article" />
            <meta property="og:title" content="Our Toppers | Shankar IAS Academy" />
            <meta property="og:description" content="Meet Shankar IAS Academy's Toppers - Our Achievers inspire success. Learn from their journeys, strategies, and become the next success story in UPSC." />
            <meta property="og:url" content="https://www.shankariasacademy.com/our-achievers/" />
            <meta property="og:site_name" content="Shankar IAS Academy" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@shankarias" />
        </Head>

            <Navbar title="result" />

           
            <div className="container">
                <div className="row pt-3 pt-md-4">
                    <div className="col-md-6 col-12">
                        <h1 className={`${styles.pagemaintitle}`}>Achievements</h1>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="row">
                    <div className="col-md-6">

                        <div className={`${styles.tabscrollclass} nav nav-pills mb-3  align-items-baseline`}>
                            <button onClick={firstclick} id={styles.tablinks} className="nav-link tab1 py-2 px-0 me-4 active" data-bs-toggle="pill" data-bs-target="#centre-1" type="button" role="tab" aria-controls="centre-1" aria-selected="true">UPSC</button>
                            <button onClick={list} id={styles.tablinks} className="nav-link tab2 py-2 px-0 me-4 " data-bs-toggle="pill" data-bs-target="#centre-2" type="button" role="tab" aria-controls="centre-2" aria-selected="false">TNPSC</button>
                        </div>

                    </div>
                
                <div className="col-md-6 d-md-flex justify-content-md-end pb-3">

                    <div className="row">
                        <div className="col">
                            {showResults && (
                                <div className="resultlist pe-0">
                                    <select className={`${styles.selectbox} form-select`} onChange={event => onchange(event.target.value)} aria-label="Default select example">
                                        {select2.map((one, index) => (
                                            <option key={index} value={index}>{one.value}</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>
                        <div className="col">
                            {showResults1 && (
                                <div className="resultlist">
                                    <select className={`${styles.selectbox} form-select`} id="showValue" onChange={event => onchange1(event.target.value)} aria-label="Default select example" >
                                        {showIfs.map((one, index) => (
                                            <option key={index} value={index}>{one.value}</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
           </div>
          
        {/* View All Section */}
            <div className="tab-content">
                <div className="tab-pane active" id="centre-1">
                    <div className="container">
                        <div className="row pt-2">
                            {content?.map((item, index) => (
                                <div key={index} className="col-xl-3 col-lg-4 col-md-6  mb-3 mb-md-4 col-12">
                                    <div className="p-4 h-100" id={styles.successbox}>
                                        <p className={`${styles.sectionblacktitle1} pt-3`}>{item.number}</p>
                                        <p className={`${styles.acheiverrank}`}>{item.alt} <span className={`${styles.aboutheading2}`}>{item.alt1}</span></p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                {/* Our Achievers */}
                <div className="container">
                        <div className="row">
                            <div className="col pt-4 pt-md-3">
                                <h2 className={`${styles.sectiontitle} mb-0`}>Our Super Achievers</h2>
                            </div>
                        </div>

                        <div className="row pt-3">
                            {img.map((result, index) => (
                                <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-12 pe-lg-2 text-center mb-md-4 mb-3">
                                   <div className={`${result.toppersupsc? styles.toppersupsc:''}`}> 
                                    <div>
                                      <Image src={result.Image} className="img-fluid" width={142} height={165} alt={result.alt} title={result.alt} />
                                     </div>
                                       
                                    <span1></span1>  
                                        <p className={`${styles.acheivername} my-2 mb-0`}>{result.name}</p>
                                        <p className={`${styles.sectionredtitle} mb-0`}>{result.dept}</p>
                                        <p className={`${styles.acheiverrank} mb-0`}> {renderColoredText(result.cont)} </p>
                                    </div> 
                                </div> 
                            ))}
                        </div>
                    </div>
                    <div className="container">
                    <div className="row">
                       <div className="col-md-12 col-lg-8 col-xl-8 col-12 pt-3 pe-xl-1">
                        <p className={`${styles.aboutparagraph1} p-2`}><span className={`${styles.dot} pe-2`}> *</span> &nbsp;<b>CivilIASation </b><b>- (Interview Guidance Program)</b></p>
                        <p className={`${styles.aboutparagraph1} p-2`}><span className={`${styles.dot} pe-2`}> *</span> &nbsp;<b>Moksha  </b><b>- (Mains Test Series)</b></p>
                        <p className={`${styles.aboutparagraph1} p-2`}><span className={`${styles.dot} pe-2`}> *</span> &nbsp;<b>GS PCM  </b><b>- (Prelims Cum Mains Foundation Course)</b></p>
                      </div>
                      </div>
                   </div>

 

                </div>

                <div className="tab-pane" id="centre-2">

                 <div className="container">
                        <div className="row">
                            <div className="col pt-3 pt-md-3">
                                <h2 className={`${styles.sectiontitle} mb-0`}>TNPSC Toppers Group I (2024)</h2>
                            </div>
                        </div>
                        <div className="row pt-3">
                            {tnpscresult2024.map((tnpsc, index) => (
                             
                              <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-12 pe-lg-2 text-center mb-4 ">
                                  <div className={`${styles.coursesimg}`}>
                                    
                                    <div className={`${styles.courseborder}`}>
                                    <Image src={tnpsc.Image} className="img-fluid" width={142} height={165} alt={tnpsc.alt} title={tnpsc.alt} />
                                    </div>
                                    <span></span>
                                  
                                    <p className={`${styles.acheivername} my-2 mb-0`}>{tnpsc.name}</p>
                                    <p className={`${styles.sectionredtitle} mb-0`}>{tnpsc.dept}</p>
                                    <p className={`${styles.acheiverrank} mb-0`}>{tnpsc.cont}</p>
                                  </div>
                            </div>  
                            ))}
                        </div>
                         <div className="container">
                    <div className="row">
                       <div className="col-md-12 col-lg-8 col-xl-8 col-12 pt-3 pe-xl-1">
                        <p className={`${styles.aboutparagraph1} p-2`}><span className={`${styles.dot} pe-2`}> *</span> &nbsp;<b>DSP  </b><b> - DEPUTY SUPERINTENDENT OF POLICE</b></p>
                        <p className={`${styles.aboutparagraph1} p-2`}><span className={`${styles.dot} pe-2`}> *</span> &nbsp;<b>AC-CT</b><b> - ASSISTANT COMMISSIONER - (COMMERCIAL TAXES)</b></p>
                        <p className={`${styles.aboutparagraph1} p-2`}><span className={`${styles.dot} pe-2`}> *</span> &nbsp;<b>AD-RD</b><b> - ASSISTANT DIRECTOR OF (RURAL DEVELOPMENT)</b></p> 
                        <p className={`${styles.aboutparagraph1} p-2`}><span className={`${styles.dot} pe-2`}> *</span> &nbsp;<b>DR-CS</b><b> - DEPUTY REGISTRAR OF CO-OPERATIVE SOCIETIES</b></p>
                      </div>
                      </div>
                   </div>
                </div>

                <div className="container">
                        <div className="row">
                            <div className="col pt-3 pt-md-3">
                                <h2 className={`${styles.sectiontitle} mb-0`}>TNPSC Toppers Group I (2022)</h2>
                            </div>
                        </div>
                        <div className="row pt-3">
                            {img0.map((tnpsc, index) => (
                             
                              <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-12 pe-lg-2 text-center mb-4 ">
                                  <div className={`${styles.coursesimg}`}>
                                    <div className={`${styles.courseborder}`}>
                                    <Image src={tnpsc.Image} className="img-fluid" width={142} height={165} alt={tnpsc.alt} title={tnpsc.alt} />
                                    </div>
                                    <span></span>
                                    <p className={`${styles.acheivername} my-2 mb-0`}>{tnpsc.name}</p>
                                    <p className={`${styles.sectionredtitle} mb-0`}>{tnpsc.dept}</p>
                                    <p className={`${styles.acheiverrank} mb-0`}>{tnpsc.cont}</p>
                                  </div>
                            </div>  
                            ))}
                        </div>
                </div>

                    <div className="container">
                        <div className="row">
                            <div className="col pt-3 pt-md-3">
                                <h2 className={`${styles.sectiontitle} mb-0`}>TNPSC Toppers Group I (2021)</h2>
                            </div>
                        </div>
                        <div className="row pt-3">
                            {img1.map((tnpsc, index) => (
                                <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-12 pe-lg-2 text-center mb-4 ">
                                    <Image src={tnpsc.Image} className="img-fluid" width={142} height={165} alt={tnpsc.alt} title={tnpsc.alt} />
                                    <p className={`${styles.acheivername} my-2 mb-0`}>{tnpsc.name}</p>
                                    <p className={`${styles.sectionredtitle} mb-0`}>{tnpsc.dept}</p>
                                    <p className={`${styles.acheiverrank} mb-0`}>{tnpsc.cont}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="container">
                        <div className="row">
                            <div className="col pt-4 pt-md-5">
                                <h2 className={`${styles.sectiontitle} mb-0`}>TNPSC Toppers Group I (2019)</h2>
                            </div>
                        </div>
                        <div className="row pt-3">
                            {img2.map((tnpsc, index) => (
                                <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-12 pe-lg-2 text-center mb-4">
                                    <Image src={tnpsc.Image} className="img-fluid" width={142} height={165} alt={tnpsc.alt} title={tnpsc.alt}/>
                                    <p className={`${styles.acheivername} my-2 mb-0`}>{tnpsc.name}</p>
                                    <p className={`${styles.sectionredtitle} mb-0`}>{tnpsc.dept}</p>
                                    <p className={`${styles.acheiverrank} mb-0`}>{tnpsc.cont}</p>
                                    <p className={`${styles.acheiverrank} `}>{tnpsc.cont1}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="container">
                        <div className="row">
                            <div className="col pt-4 pt-md-5">
                                <h2 className={`${styles.sectiontitle} mb-0`}>TNPSC Toppers Group II(OT) (2019)</h2>
                            </div>
                        </div>
                        <div className="row pt-3">
                            {img3.map((tnpsc, index) => (
                                <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-12 pe-lg-2 text-center mb-4">
                                    <Image src={tnpsc.Image} className="img-fluid" width={142} height={165} alt={tnpsc.alt} title={tnpsc.alt}/>
                                    <p className={`${styles.acheivername} my-2 mb-0`}>{tnpsc.name}</p>
                                    <p className={`${styles.sectionredtitle} mb-0`}>{tnpsc.dept}</p>
                                    <p className={`${styles.acheiverrank}`}>{tnpsc.cont}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="container">
                        <div className="row">
                            <div className="col pt-4 pt-md-5">
                                <h2 className={`${styles.sectiontitle} mb-0`}>TNPSC Toppers Group I (2018)</h2>
                            </div>
                        </div>
                        <div className="row pt-3">
                            {img4.map((tnpsc, index) => (
                                <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-12 pe-lg-2 text-center mb-4">
                                    <Image src={tnpsc.Image} className="img-fluid" width={142} height={165} alt={tnpsc.alt} title={tnpsc.alt}/>
                                    <p className={`${styles.acheivername} my-2 mb-0`}>{tnpsc.name}</p>
                                    <p className={`${styles.sectionredtitle} mb-0`}>{tnpsc.dept}</p>
                                    <p className={`${styles.acheiverrank}`}>{tnpsc.cont}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="container">
                        <div className="row">
                            <div className="col pt-4 pt-md-5">
                                <h2 className={`${styles.sectiontitle} mb-0`}>TNPSC Toppers Group I (2016)</h2>
                            </div>
                        </div>
                        <div className="row pt-3">
                            {img5.map((tnpsc, index) => (
                                <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-12 pe-lg-2 text-center mb-4">
                                    <Image src={tnpsc.Image} className="img-fluid" width={142} height={165} alt={tnpsc.alt} title={tnpsc.alt}/>
                                    <p className={`${styles.acheivername} my-2 mb-0`}>{tnpsc.name}</p>
                                    <p className={`${styles.sectionredtitle} mb-0`}>{tnpsc.dept}</p>
                                    <p className={`${styles.acheiverrank}`}>{tnpsc.cont}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="container">
                        <div className="row">
                            <div className="col pt-4 pt-md-5">
                                <h2 className={`${styles.sectiontitle} mb-0`}>TNPSC Toppers Group II</h2>
                            </div>
                        </div>
                        <div className="row pt-3">
                            {img6.map((tnpsc, index) => (
                                <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-12 pe-lg-2 text-center mb-4">
                                    <Image src={tnpsc.Image} className="img-fluid" width={142} height={165} alt={tnpsc.alt} title={tnpsc.alt}/>
                                    <p className={`${styles.acheivername} my-2 mb-0`}>{tnpsc.name}</p>
                                    <p className={`${styles.sectionredtitle} mb-0`}>{tnpsc.dept}</p>
                                    <p className={`${styles.acheiverrank}`}>{tnpsc.cont}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="container">
                        <div className="row">
                            <div className="col pt-4 pt-md-5">
                                <h2 className={`${styles.sectiontitle} mb-0`}>SUB-Inspector - Final Result 2015</h2>
                            </div>
                        </div>
                        <div className="row pt-3">
                            {img7.map((tnpsc, index) => (
                                <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-12 pe-lg-2 text-center mb-4">
                                    <Image src={tnpsc.Image} className="img-fluid" width={142} height={165} alt={tnpsc.alt} title={tnpsc.alt}/>
                                    <p className={`${styles.acheivername} my-2 mb-0`}>{tnpsc.name}</p>
                                    <p className={`${styles.sectionredtitle} mb-0`}>{tnpsc.dept}</p>
                                    <p className={`${styles.acheiverrank}`}>{tnpsc.cont}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
export default Results;