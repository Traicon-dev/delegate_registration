import React, { useState, useRef, useEffect } from 'react';
import './styles.css';
import eventLogo from "../statics/images/event-logo.png";
import traiconLogo from "../statics/images/Traicon logo (white).png";
import { Document, Page, Text, StyleSheet, View, pdf, Image, Font } from "@react-pdf/renderer";
import QRCode from "qrcode";
import CryptoJS from "crypto-js";
import loader from "../statics/images/loader.svg"
import brigends from "../statics/fonts/brigendsexpanded-nrek1.otf"
import PoppinsRegular from "../statics/fonts/Poppins-Regular.ttf";
import MRegular from "../statics/fonts/Montserrat-Regular.ttf";
import Mmedium from "../statics/fonts/Montserrat-Medium.ttf";
import Meb from "../statics/fonts/Montserrat-ExtraBold.ttf";
import PoppinsMedium from "../statics/fonts/Poppins-Medium.ttf";
import PoppinsBold from "../statics/fonts/Poppins-ExtraBold.ttf";
import logo from "../statics/images/event-ticket-logo.png";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import './styles.css';


Font.register({ family: 'brigends', src: brigends });
Font.register({ family: "PoppinsRegular", src: PoppinsRegular });
Font.register({ family: "PoppinsBold", src: PoppinsBold });
Font.register({ family: "MRegular", src: MRegular });
Font.register({ family: "Mmedium", src: Mmedium });
Font.register({ family: "Meb", src: Meb });
Font.register({ family: "PoppinsMedium", src: PoppinsMedium });

const styles = StyleSheet.create({
  page: {
    width: 540,
    height: 960,
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor:"black"
  },
bg: {
width:480,
height:760,
backgroundColor:"#ffffff",
position:'absolute',
bottom:0,
margin:'auto',
borderTopLeftRadius:30,
borderTopRightRadius:30,
},
  topText: {
    fontSize: 45,
    color: "white",
    fontFamily: "brigends",
    position: "absolute",
    top: 65,

  },
  topTt: {
    fontSize: 45,
    color: "white",
    fontFamily: "brigends",
    position: "absolute",
    top: 115,

  },
  logo: {
    position: "absolute",
    width: 350,
    top: 280,
  },
  circle: {
    width: 200,
    height: 200,
    borderRadius: 500,
    position: "absolute",
    border: "2px",
    borderStyle: "dashed",
    borderColor: "#d1d1d1",
    left: -140,
    top: 100,
    opacity: 0.5,
  },
  circle1: {
    width: 150,
    height: 150,
    borderRadius: 500,
    position: "absolute",
    border: "2px",
    borderStyle: "dashed",
    borderColor: "#d1d1d1",
    right: 40,
    top: -120,
    opacity: 0.5,
  },
  circle2: {
    width: 100,
    height: 100,
    borderRadius: 500,
    position: "absolute",
    backgroundColor: "#ee5b4b",
    right: 0,
    top: -50,
    opacity: 0.5,
  },
  circle3: {
    width: 200,
    height: 200,
    borderRadius: 500,
    position: "absolute",
    backgroundColor: "#ee5b4b",
    right: -140,
    bottom: 100,
    zIndex:2,
    opacity: 0.5,
  },
  dateh: {
    fontSize: 14,
    color: "white",
    fontFamily: "Mmedium",
    position: "absolute",
    color: "#ee5b4b",
    left: 195,
    top: 393
  },
  date: {
    fontSize: 14,
    color: "white",
    fontFamily: "Mmedium",
    position: "absolute",
    right: 195,
    top: 393
  },
  thdate: {
    fontSize: 8,
    color: "white",
    fontFamily: "Mmedium",
    position: "absolute",
    right: 275,
    top: 391
  },
  venueh: {
    fontSize: 12,
    color: "white",
    fontFamily: "Mmedium",
    position: "absolute",
    color: "#ee5b4b",
    left: 120,
    top: 430
  },
  venue: {
    fontSize: 12,
    color: "white",
    fontFamily: "Mmedium",
    position: "absolute",
    right: 120,
    top: 430
  },

  qrbox: {
    width: 200,
    height: 200,
  },
  qrwrap: {
    width: 200,
    height: 200,
    position: "absolute",
    top: 400
  },
  regh: {
    color: "black",
    position: "absolute",
    fontSize: 15,
    fontFamily: "Mmedium",
    top: 640,
  },
  registnum: {
    position: "absolute",
    fontSize: 22,
    fontFamily: "PoppinsBold",
    top: 660,
    color: "#ee5b4b",
  },
  nameh: {
    color: "black",
    position: "absolute",
    fontSize: 15,
    fontFamily: "Mmedium",
    top: 700,
  },
  name: {
    color: "white",
    position: "absolute",
    fontSize: 22,
    fontFamily: "PoppinsBold",
    top: 720,
    lineHeight: 1.2,
    color: "#ee5b4b",
    width: 400,
    textAlign: "center",
  },
  valid: {
    color: "#333333",
    position: "absolute",
    fontSize: 16,
    fontFamily: "Mmedium",
    top: 796,
    width: "80%",
    textAlign: "center",
  },

  tag: {
    color: "black",
    position: "absolute",
    fontSize: 16,
    fontFamily: "Mmedium",
    top: 880,
  },
  org: {
    position: "absolute",
    bottom: 20,
    fontFamily: "brigends",
    fontSize: 14,
    letterSpacing:1.5
  }

});

const checkDuplicate = async (code) => {
  const response = await fetch(`https://airevolutionsummit.com/philippines/delegateregistration/check-qrcode.php?code=${code}`);
  const data = await response.json();
  return data.exists;
};

const generateEncryptedQR = async () => {
  const response = await fetch("https://airevolutionsummit.com/philippines/delegateregistration/get-next-code.php");
  const data = await response.json();

  if (!data.success || !data.code) {
    throw new Error("Failed to get registration code");
  }

  const regnum = data.code;
  const encryptedValue = CryptoJS.AES.encrypt(regnum, "air-philippines-dg-rg-dteam-tce").toString();
  const qrCodeDataUrl = await QRCode.toDataURL(encryptedValue, {
    margin: 0 
  });

  return {
    regnum,
    qrCodeDataUrl
  };
};


const CertificateDocument = ({ name, qrCodeDataUrl, regnum }) => (
  <Document>
    <Page size={{ width: 540, height: 960 }} style={styles.page}>
        <Text style={styles.topText}>DELEGATE</Text>
      <Text style={styles.topTt}>PASS</Text>
          <View style={styles.bg}></View>
      <Image style={styles.logo} src={logo} />
      <View style={styles.circle}></View>
      <View style={styles.circle1}></View>
      <View style={styles.circle2}></View>
      <View style={styles.circle3}></View>
      {/* <Text style={styles.dateh}>DATE</Text>
    <Text style={styles.date}>30{'\u00A0'} APRIL 2025</Text>
      <Text style={styles.thdate}>th</Text>
      <Text style={styles.venueh}>VENUE</Text>
      <Text style={styles.venue}>HERITAGE HOTEL MANILA, PHILIPPINES</Text> */}
      <View style={styles.qrwrap}>
        <Image style={styles.qrbox} src={qrCodeDataUrl} />
      </View>
      <Text style={styles.regh}>REGISTRATION NO :</Text>
      <Text style={styles.registnum}>{regnum.toUpperCase()}</Text>
      <Text style={styles.nameh}>DISTINGUISHED GUEST :</Text>
      <Text style={styles.name}>{name.toUpperCase()}</Text>
      <Text style={styles.valid}>Join us for a full day of expert insights, real-world case
        studies, and powerful networking as we redefine the
        future of AI in Philippines.</Text>
      <Text style={styles.tag}>#AIRPHILIPPINES</Text>
      <Text style={styles.org}>ORGANIZED BY TRAICON EVENTS</Text>
    </Page>
  </Document>
);

export default function Home() {
  const [formData, setFormData] = useState({
    attendee: { name: '', email: '', phone: '', jobTitle: '', company: '', regnum: '', qrCodeDataUrl: '' },
    participants: []
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmited, setIsSubmited] = useState(false);
  const [participantNum, setParticipantNum] = useState(false);
  const [isExists, setIsExists] = useState(false)
  const [recommend, setRecommend] = useState('');
  const [warning, setWarning] = useState('')

  const handleRadioChange = (e) => {
    setRecommend(e.target.value);
  };

  const [invalidEmailsPar, setInvalidEmailsPar] = useState([]);
  const emailRefsPar = useRef([]);

  const [invalidEmail, setInvalidEmail] = useState(false);
  const emailRef = useRef(null);

  const [invalidNum, setInvalidNum] = useState(false);
  const numRef = useRef(null);

  const [invalidNums, setInvalidNums] = useState([]);
  const numRefs = useRef([]);


  const addParticipant = () => {
    if (formData.participants.length < 5) {
      setFormData({
        ...formData,
        participants: [
          ...formData.participants,
          { name: '', email: '', phone: '', jobTitle: '', company: '', regnum: '', qrCodeDataUrl: '', image: null, role: '' }
        ]
      });
      setInvalidEmailsPar([...invalidEmailsPar, false]);
      setInvalidNums([...invalidNums, false]);
    }
    else {
      setParticipantNum(true);
      setTimeout(() => {
        setParticipantNum(false);
      }, 2000);
    }
  };

  const removeParticipant = (index) => {
    if (formData.participants.length > 0) {
      const updatedParticipants = [...formData.participants];
      updatedParticipants.splice(index, 1);
      const updatedInvalids = [...invalidEmailsPar];
      const updatedInvalid = [...invalidNums];
      setFormData({ ...formData, participants: updatedParticipants });
      setParticipantNum(false)
      setInvalidEmailsPar(updatedInvalids);
      setInvalidNums(updatedInvalid);
    }
  };






  const allowedDomains = [
    '@gmail.com', '@yahoo.com', '@outlook.com',
    '@hotmail.com', '@live.com', '@mail.com', '@icloud.com'
  ];

  const isAllowedEmail = (email) => {
    return allowedDomains.some(domain => email.toLowerCase().endsWith(domain));
  };

  const isValidPhone = (phone) => {
    const onlyDigits = phone.replace(/\D/g, '');

    if (!onlyDigits) return true;

    return onlyDigits.length >= 7 && onlyDigits.length <= 12;
  };

  const [userCountry, setUserCountry] = useState('us'); 

  useEffect(() => {
    fetch('https://ipapi.co/json/') 
      .then((res) => res.json())
      .then((data) => {
        if (data && data.country_code) {
          setUserCountry(data.country_code.toLowerCase()); 
        }
      })
      .catch(() => {
        setUserCountry('us');
      });
  }, []);


  const queryParams = new URLSearchParams(window.location.search);
  const refName = queryParams.get('name');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);



    // Helper to clean phone number
    const cleanPhone = (phone) => phone.replace(/\D/g, '');

    // 1. Check attendee fields
    if (
      !formData.attendee.name.trim() ||
      !formData.attendee.email.trim() ||
      !cleanPhone(formData.attendee.phone)
    ) {
      setWarning("Please fill in all required fields for the attendee (name, email, phone).");
      setIsLoading(false);
      return;
    }

    if (cleanPhone(formData.attendee.phone).length < 7) {
      setWarning("Attendee phone number must be valid.");
      setIsLoading(false);
      return;
    }

    // 2. Check participants
    for (let i = 0; i < formData.participants.length; i++) {
      const participant = formData.participants[i];
      if (
        !participant.name.trim() ||
        !participant.email.trim() ||
        !cleanPhone(participant.phone)
      ) {
        setWarning(`Please fill in all required fields for participant ${i + 1} (name, email, phone).`);
        setIsLoading(false);
        return;
      }

      if (cleanPhone(participant.phone).length < 7) {
        setWarning(`Phone number for participant ${i + 1} must be valid.`);
        setIsLoading(false);
        return;
      }
    }



    // Gather all emails and phones
    const allEmails = [formData.attendee.email, ...formData.participants.map(p => p.email)];
    const allPhones = [formData.attendee.phone, ...formData.participants.map(p => p.phone)];


    const hasDuplicate = (arr) => new Set(arr).size !== arr.length;

    if (hasDuplicate(allEmails)) {
      alert("Duplicate email addresses detected. Each attendee and participant must have a unique email.");
      setIsLoading(false);
      setIsSubmited(false);
      return;
    }

    if (hasDuplicate(allPhones)) {
      setIsLoading(false);
      alert("Duplicate phone numbers detected. Each attendee and participant must have a unique phone.");
      setIsSubmited(false);
      return;
    }


    try {
      // 1. Prepare QR codes and registration numbers
      const attendeeWithQR = await generateEncryptedQR();
      const participantsWithQR = await Promise.all(
        formData.participants.map(async (participant) => {
          if (participant.name) {
            return {
              ...participant,
              ...await generateEncryptedQR()
            };
          }
          return null;
        }).filter(Boolean)
      );

      console.log("Attendee Hash:", attendeeWithQR.hash);
      participantsWithQR.forEach((p, i) => {
        console.log(`Participant ${i + 1} Hash:`, p.hash);
      });


      // 2. Gather form values
      const formValues = {
        attendee: {
          ...formData.attendee,
          ...attendeeWithQR,
          jobTitle: formData.attendee.jobTitle,
          company: formData.attendee.company,
          phone: formData.attendee.phone,
          role: formData.attendee.role
        },
        participants: participantsWithQR.map(p => ({
          ...p,
          jobTitle: p.jobTitle,
          company: p.company,
          phone: p.phone,
          role: p.role
        })),
        solutions: [...document.querySelectorAll("input[name='chkbox[]']:checked")].map(cb => cb.value),
        budget: document.querySelector("input[name='budradio']:checked")?.value || "",
        procurementTimeframe: document.querySelector("input[name='solradio']:checked")?.value || "",
        recommendation: document.querySelector("input[name='recradio']:checked")?.value || "NO",
        industry: document.querySelector("input[name='aindustry']")?.value || "",
        telephone: document.querySelector("input[name='telephone']")?.value || "",
        city: document.querySelector("input[name='city']")?.value || "",
        topCompanyNames: document.querySelector("textarea[name='top-company-names']")?.value || "",
        wtp: document.querySelector("input[name='wtp']")?.value || "",
        signatureText: document.querySelector("input[name='ra-text']")?.value || "",
        date: document.querySelector("input[name='ra-date']")?.value || "",
      };

      if (formValues.recommendation === "YES") {
        formValues.recommendationDetails = {
          name: document.querySelector("input[name='recname']").value,
          jobTitle: document.querySelector("input[name='recjob']").value,
          phone: document.querySelector("input[name='recmob']").value,
          email: document.querySelector("input[name='recemail']").value,
          company: document.querySelector("input[name='reccompany']").value
        };
      }

      // 3. Generate PDFs
      const attendeePdf = await pdf(
        <CertificateDocument
          name={formData.attendee.name}
          qrCodeDataUrl={attendeeWithQR.qrCodeDataUrl}
          regnum={attendeeWithQR.regnum}
        />
      ).toBlob();

      const participantPdfs = await Promise.all(
        participantsWithQR.map(async (participant) => {
          const blob = await pdf(
            <CertificateDocument
              name={participant.name}
              qrCodeDataUrl={participant.qrCodeDataUrl}
              regnum={participant.regnum}
            />
          ).toBlob();
          return {
            name: participant.name,
            blob
          };
        })
      );

      // 4. Prepare FormData
      const formDataToSend = new FormData();

      // Attendee info
      formDataToSend.append("attendee[name]", formValues.attendee.name);
      formDataToSend.append("attendee[email]", formValues.attendee.email);
      formDataToSend.append("attendee[phone]", formValues.attendee.phone);
      formDataToSend.append("attendee[jobTitle]", formValues.attendee.jobTitle);
      formDataToSend.append("attendee[company]", formValues.attendee.company);
      formDataToSend.append("attendee[role]", formValues.attendee.role);
      formDataToSend.append("attendee[qrCode]", formValues.attendee.regnum);
      formDataToSend.append("attendee[pdf]", attendeePdf, `ticket_${formValues.attendee.name}.pdf`);

      // ✅ Attendee image
      if (formData.attendee.image) {
        formDataToSend.append("attendee[image]", formData.attendee.image, formData.attendee.image.name);
      }

      // Participant info
      participantsWithQR.forEach((participant, index) => {
        formDataToSend.append(`participants[${index}][name]`, participant.name);
        formDataToSend.append(`participants[${index}][email]`, participant.email);
        formDataToSend.append(`participants[${index}][phone]`, participant.phone);
        formDataToSend.append(`participants[${index}][jobTitle]`, participant.jobTitle);
        formDataToSend.append(`participants[${index}][company]`, participant.company);
        formDataToSend.append(`participants[${index}][role]`, participant.role);
        formDataToSend.append(`participants[${index}][qrCode]`, participant.regnum);

        const pdf = participantPdfs.find(p => p.name === participant.name)?.blob;
        if (pdf) {
          formDataToSend.append(`participants[${index}][pdf]`, pdf, `ticket_${participant.name}.pdf`);
        }

        // ✅ Participant image
        const imageFile = formData.participants[index]?.image;
        if (imageFile) {
          formDataToSend.append(`participants[${index}][image]`, imageFile, imageFile.name);
        }
      });

      // Additional values
      formDataToSend.append("signatureText", formValues.signatureText);
      formDataToSend.append("date", formValues.date);
      formDataToSend.append("topCompanyNames", formValues.topCompanyNames);
      formDataToSend.append("wtp", formValues.wtp);
      formDataToSend.append("telephone", formValues.telephone);
      formDataToSend.append("city", formValues.city);
      formDataToSend.append("industry", formValues.industry);
      formDataToSend.append("solutions", formValues.solutions.join(", "));
      formDataToSend.append("budget", formValues.budget);
      formDataToSend.append("procurementTimeframe", formValues.procurementTimeframe);
      formDataToSend.append("recommendation", formValues.recommendation);

      //Add this for ra-file image
      const raFile = document.querySelector("input[name='ra-file']")?.files[0];
      if (raFile) {
        formDataToSend.append("raFile", raFile, raFile.name);
      }

      if (refName) {
        formDataToSend.append("refName", refName);
      }

      if (formValues.recommendation === "YES") {
        formDataToSend.append("recommendationDetails[name]", formValues.recommendationDetails.name);
        formDataToSend.append("recommendationDetails[jobTitle]", formValues.recommendationDetails.jobTitle);
        formDataToSend.append("recommendationDetails[phone]", formValues.recommendationDetails.phone);
        formDataToSend.append("recommendationDetails[email]", formValues.recommendationDetails.email);
        formDataToSend.append("recommendationDetails[company]", formValues.recommendationDetails.company);
      }


      // 5. Send the request
      const response = await fetch("https://airevolutionsummit.com/philippines/delegateregistration/saveRegistration.php", {
        method: "POST",
        body: formDataToSend
      });


      const result = await response.json();

      if (!response.ok) {
        if (result.message.includes("Registration aborted")) {
          setIsExists(true);
          setIsLoading(false);
          setIsSubmited(false);
          return;
        }

        // Generic error fallback
        throw new Error(result.message || "Network response was not ok");
      }
      setIsSubmited(true);
      setFormData({
        attendee: { name: '', email: '', phone: '', jobTitle: '', company: '' },
        participants: []
      });

      const form = document.querySelector("form");
      if (form) form.reset();

      const raInput = document.querySelector("input[name='ra-file']");
      if (raInput) raInput.value = '';

    } catch (error) {
      console.error("Error submitting form:", error);
      alert(`Registration failed: ${error.message}`);
      setIsSubmited(false);
    }
    finally {
      setIsLoading(false);

    }
  };

  const handleClick = () => {
    setIsSubmited(false);
    setIsExists(false);
  }

  const handleWarning = () => {
    setWarning('')
  }


  return (
    <div>
      {warning && (<div className="warning-bg">
        <div className="warning">
          <div className="war-button" onClick={handleWarning}>X</div>
          <p>{warning}</p>
        </div>
      </div>
      )}
      {isSubmited && (

        <div className="result-container">
          <div className="result">
            <div className="close-btn" onClick={handleClick}>&#10006;</div>
            <p className="thank-you">Thank You !</p>
            <p>
              Thanks for your registration, our team member will get in touch with you soon! Should you need any immediate attention
              Please contact: +91 89712 69298. <br /> You will also receive a ticket  on your email shortly after registration.
            </p>
          </div>
        </div>
      )}
      {isExists && (

        <div className="result-container">
          <div className="result">
            <div className="close-btn" onClick={handleClick}>&#10006;</div>
            <p>
              It looks like this phone number or email has already been used to register.
            </p>
          </div>
        </div>
      )}
      {isLoading && (
        <div className="loader">
          <img src={loader} alt="" className="loader-wheel" />
          <div className="loader-text"><p>Hang tight! We're processing your registration — this might take a moment...</p></div>
        </div>
      )}
      <div className="container">
        <div className="hero-section">
          <div className="hero-section-overlay">
            <img src={traiconLogo} alt="Traicon Logo" className='traicon_logo' />
            <img src={eventLogo} alt="AI Revolution Summit" className='eventLogo' />
            <h3 className='date-place'>17<sup>th</sup> OCTOBER 2025 &nbsp; | &nbsp; MANILA, PHILIPPINES</h3>
          </div>
        </div>

        <div className="form">
          <form onSubmit={handleSubmit} className="dform" id="delegate-form" method="post" name="delegate-form" role="form">
            <h1 className="form-h">DELEGATE REGISTRATION FORM</h1>
            <div className="form_cont">
              <div className="attendee-box">
                <h2 className="detail">Attendee details :</h2>
                <div className="attendee">
                  <div className="input-box">
                    <label htmlFor="s-company">Organization Name <span>*</span></label>
                    <input type="text" id='s-company' value={formData.attendee.company} onChange={e => setFormData({ ...formData, attendee: { ...formData.attendee, company: e.target.value } })} required="required" />
                  </div>
                  <div className="input-box">
                    <label htmlFor="s-insustry">Industry<span>*</span></label>
                    <input type="text" name="aindustry" id="s-insustry" required="required" />
                  </div>
                  <div className="input-box">
                    <label htmlFor="s-city">City<span>*</span></label>
                    <input type="text" name="city" id="s-city" required="required" />
                  </div>
                  <div className="input-box">
                    <label htmlFor="s-telephone">Telephone<span>*</span></label>
                    <input type="tel" name="telephone" id="s-telephone" required="required" />
                  </div>
                  <div className="input-box">
                    <label htmlFor="s-mobile">Mobile<span>*</span></label>
                    <div className="alert-box" style={{ opacity: invalidNum ? 1 : 0 }}>
                      Phone number must be valid
                    </div>
                    <PhoneInput
                      country={userCountry}
                      value={formData.attendee.phone}
                      onChange={(phone) => {
                        setFormData({ ...formData, attendee: { ...formData.attendee, phone } });
                        setInvalidNum(false);
                      }}
                      inputProps={{
                        required: true,
                        name: 'phone',
                        ref: numRef, // ✅ Attach ref here!
                        className: invalidNum ? 'border-red-500' : '',
                        onBlur: () => {
                          if (!isValidPhone(formData.attendee.phone)) {
                            setInvalidNum(true);
                            setTimeout(() => {
                              numRef.current?.focus(); // ✅ Refocus if invalid
                            }, 0);
                          }
                        }
                      }}
                      inputClass="custom-phone-input"
                      buttonClass="custom-flag-button"
                      containerClass="custom-phone-container"
                    />



                  </div>
                  <div className="input-box">
                    <label htmlFor="s-name">Authorized Person Name<span>*</span></label>
                    <input type="text" id='s-name' value={formData.attendee.name} onChange={e => setFormData({ ...formData, attendee: { ...formData.attendee, name: e.target.value } })} />
                  </div>
                  <div className="input-box">
                    <label htmlFor="s-job-title">Job title<span>*</span></label>
                    <input type="text" id='s-job-title' value={formData.attendee.jobTitle} onChange={e => setFormData({ ...formData, attendee: { ...formData.attendee, jobTitle: e.target.value } })} required="required" />
                  </div>
                  <div className="input-box">
                    <label htmlFor="s-email">Email<span>*</span></label>
                    <div className="alert-box ar-big" style={{ opacity: invalidEmail ? 1 : 0 }}>
                      Only official work emails are allowed. Gmail, Outlook, Yahoo, etc. are not accepted
                    </div>
                    <input
                      type="email"
                      id="s-email"
                      ref={emailRef}
                      className={`input-box-field ${invalidEmail ? "border-red-500" : ""}`}
                      value={formData.attendee.email}
                      onChange={(e) => {
                        setInvalidEmail(false); // Reset when typing
                        setFormData({
                          ...formData,
                          attendee: {
                            ...formData.attendee,
                            email: e.target.value,
                          },
                        });
                      }}
                      onBlur={() => {
                        if (isAllowedEmail(formData.attendee.email)) {
                          setInvalidEmail(true);
                          setFormData({
                            ...formData,
                            attendee: { ...formData.attendee, email: "" }
                          });
                          setInvalidEmail(true);
                          setTimeout(() => {
                            emailRef.current?.focus();
                          }, 0);
                        }
                      }}
                      required
                    />

                  </div>
                  <div className="input-box">
                    <label htmlFor="your_picture">Upload your picture<span>*</span></label>
                    <input type="file" name="your_picture" id="your_picture" onChange={e => setFormData({ ...formData, attendee: { ...formData.attendee, image: e.target.files[0] } })} />

                  </div>
                  <div className="input-box">
                    <label htmlFor="srole">What’s your role or level of authority when it comes to selecting or procuring solution providers for your organization?<span>*</span></label>
                    <select id='srole' value={formData.attendee.role} onChange={e => setFormData({ ...formData, attendee: { ...formData.attendee, role: e.target.value } })}>
                      <option value="">Select</option>
                      <option value="Decision Maker">Decision Maker</option>
                      <option value="Influencer">Influencer</option>
                      <option value="Specifier">Specifier</option>
                    </select>
                  </div>

                </div>
              </div>
              <div className="participant">
                <button type="button" className='add-btn' onClick={addParticipant}>Add Participant</button>
                {participantNum && (
                  <div className="max-limit"><p>A maximum of 5 participants can be added</p></div>
                )}
                {formData.participants.map((participant, index) => (
                  <div key={index} className="participant-box">
                    <div className="part-num">{index + 1}.</div>

                    <div className="parti-box">
                      {/* Optional remove button inside each participant block */}


                      <div className="parti-input-box">
                        <label htmlFor="rcompany">Company</label>
                        <input
                          type="text"
                          value={participant.company}
                          onChange={e => {
                            const newParticipants = [...formData.participants];
                            newParticipants[index].company = e.target.value;
                            setFormData({ ...formData, participants: newParticipants });
                          }}
                          required />
                      </div>

                      <div className="parti-input-box">
                        <label htmlFor="rfullname">Full Name</label>
                        <input
                          type="text"
                          value={participant.name}
                          onChange={e => {
                            const newParticipants = [...formData.participants];
                            newParticipants[index].name = e.target.value;
                            setFormData({ ...formData, participants: newParticipants });
                          }}
                          required />
                      </div>

                      <div className="parti-input-box">
                        <label htmlFor="rjobtitle">Job-Title</label>
                        <input
                          type="text"
                          value={participant.jobTitle}
                          onChange={e => {
                            const newParticipants = [...formData.participants];
                            newParticipants[index].jobTitle = e.target.value;
                            setFormData({ ...formData, participants: newParticipants });
                          }}
                          required />
                      </div>

                      <div className="parti-input-box">
                        <label htmlFor="rmobile">Mobile</label>
                        <div className="alert-box ar-small1" style={{ opacity: invalidNums[index] ? 1 : 0 }}>
                          Phone number must be valid.
                        </div>
                        <PhoneInput
                          country={userCountry}
                          value={participant.phone}
                          onChange={(phone) => {
                            const updated = [...formData.participants];
                            updated[index].phone = phone;
                            setFormData({ ...formData, participants: updated });

                            const invalids = [...invalidNums];
                            invalids[index] = false;
                            setInvalidNums(invalids);
                          }}
                          inputProps={{
                            required: true,
                            ref: (el) => (numRefs.current[index] = el),
                            className: invalidNums[index] ? 'border-red-500' : '',
                            onBlur: () => {
                              if (!isValidPhone(participant.phone)) {
                                const invalids = [...invalidNums];
                                invalids[index] = true;
                                setInvalidNums(invalids);

                                setTimeout(() => {
                                  numRefs.current[index]?.focus();
                                }, 0);
                              }
                            }
                          }}
                          inputClass="custom-phone-input"
                          buttonClass="custom-flag-button"
                          containerClass="custom-phone-container"
                        />


                      </div>

                      <div className="parti-input-box">
                        <label htmlFor="remail">Email</label>
                        <div className="alert-box ar-small" style={{ opacity: invalidEmailsPar[index] ? 1 : 0 }}>
                          Only official work emails are allowed.
                        </div>
                        <input
                          type="email"
                          value={participant.email}
                          ref={(el) => (emailRefsPar.current[index] = el)}
                          className={`input-box-field ${invalidEmailsPar[index] ? "border-red-500" : ""}`}
                          onChange={(e) => {
                            const newParticipants = [...formData.participants];
                            newParticipants[index].email = e.target.value;

                            const newInvalids = [...invalidEmailsPar];
                            newInvalids[index] = false;

                            setFormData({ ...formData, participants: newParticipants });
                            setInvalidEmailsPar(newInvalids);
                          }}
                          onBlur={() => {
                            if (isAllowedEmail(participant.email)) {
                              const newParticipants = [...formData.participants];
                              newParticipants[index].email = "";

                              const newInvalids = [...invalidEmailsPar];
                              newInvalids[index] = true;

                              setFormData({ ...formData, participants: newParticipants });
                              setInvalidEmailsPar(newInvalids);

                              setTimeout(() => {
                                emailRefsPar.current[index]?.focus();
                              }, 0);
                            }
                          }}
                          required
                        />
                      </div>


                      <div className="parti-input-box">
                        <label htmlFor="rpic">Photo</label>
                        <input
                          type="file"
                          name="rpic"
                          id="rpic"
                          onChange={e => {
                            const newParticipants = [...formData.participants];
                            newParticipants[index].image = e.target.files[0];
                            setFormData({ ...formData, participants: newParticipants });
                          }}
                        />
                      </div>

                      <div className="parti-input-box">
                        <select
                          name="rrole"
                          value={participant.role || ''}
                          onChange={e => {
                            const newParticipants = [...formData.participants];
                            newParticipants[index].role = e.target.value;
                            setFormData({ ...formData, participants: newParticipants });
                          }}
                        >
                          <option value="">Select Your Role</option>
                          <option value="Decision Maker">Decision Maker</option>
                          <option value="Specifier">Specifier</option>
                          <option value="Influencer">Influencer</option>
                        </select>
                      </div>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => removeParticipant(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="check-container">
                <div className="f-line1"><b>Are you looking for any of the following solutions? Please tick on the appropriate boxes below</b> </div>
<div className="chk">
  {[
  "Robotic Process Automation (RPA) / Intelligent Automation",
  "Machine Learning Applications / ML Platforms",
  "Cloud AI Solutions",
  "Business Intelligence & Analytics",
  "Smart Robotics",
  "Conversational AI & Chatbots",
  "Speech Recognition / Facial Recognition / Biometrics Solutions",
  "NLP, NLG & Computer Vision Applications",
  "Software as a Service (SaaS)",
  "Platform as a Service (PaaS)",
  "Infrastructure as a Service (IaaS)",
  "Function as a Service (FaaS)",
  "Serverless Application",
  "Scalable SQL Data",
  "Data Storage",
  "Cloud-based AI",
  "Cloud ERP",
  "Hyperconvergence",
  "Hybrid Cloud",
  "Traditional IT Operations Management",
  "Infrastructure Stack Vendors",
  "Fabric Based Infrastructure Vendors",
  "Open Source",
  "Point Solution",
  "Antivirus/Antimalware Solutions",
  "Cyber Threat Intelligence",
  "Security Information & Event management (SIEM)",
  "SOAR (Security Orchestration, Automation, and Response)",
  "Endpoint Detection and Response (EDR)",
  "Multi-factor Authentication (MFA) & Identity Management",
  "Cloud Security, Resource and Data Protection",
  "Risk and Compliance Management",
  "IoT/Network Security",
  "Intrusion Detection/Prevention System (IDS/IPS)",
  "Identity and Access Management (IAM)",
  "Big Data Analytics",
  "Digital Transformation Solutions",
  "Industrial IoT/ IIoT Solutions",
  "Business Process Management (BPM)"
    
  ].map((theme, index) => {
    const id = `theme-${index + 1}`;
    return (
      <div className="check_box" key={id}>
        <input type="checkbox" name="chkbox[]" id={id} value={theme} />
        <label htmlFor={id}>{theme}</label>
      </div>
    );
  })}
</div>


              </div>
              <div className="budget-container">
                <div className="f-line1"><b>What is the available budget to procure the solution?</b></div>
                <div className="budget">
                  <input type="radio" name="budradio" id="bud1" value="Below USD 50,000" />
                  <label for="bud1">Below USD 50,000</label>
                  <input type="radio" name="budradio" id="bud2" value="Above USD 50,000" />
                  <label for="bud2">Above USD 50,000</label>
                  <input type="radio" name="budradio" id="bud3" value="Upto $1M" />
                  <label for="bud3">Upto $1M</label>

                </div>
              </div>
              <div className="budget-container">
                <div className="f-line1"><b>How quickly are you planning to procure or implement these solutions? *</b></div>
                <div className="budget">
                  <input type="radio" name="solradio" id="solrad1" value="0- 3 months" />
                  <label for="solrad1">0- 3 months</label>
                  <input type="radio" name="solradio" id="solrad2" value="3 - 6 months" />
                  <label for="solrad2">3 - 6 months</label>
                </div>
              </div>
              <div className="cn-container">
                <div className="f-line1"><b>Mention the top company names your team would be interested in meeting during the event</b></div>
                <div className="cn">
                  <textarea name="top-company-names" id="tcn" cols="30" rows="3"></textarea>
                </div>
              </div>
              <div className="budget-container">
                <div className="f-line1"><b>Would you like to recommend a colleague or peer to attend the event? If yes, please provide his/her details:</b></div>
                <div className="budget">
                  <input type="radio" name="recradio" id="recrad1" checked={recommend === 'YES'} onChange={handleRadioChange} value="YES" required />
                  <label for="recrad1">YES</label>
                  <input type="radio" name="recradio" id="recrad2" checked={recommend === 'NO'} onChange={handleRadioChange} value="NO" required />
                  <label for="recrad2">NO</label>
                </div>
                {recommend === 'YES' && (
                  <div id="additionalForm">
                    <div className="recform">
                      <input type="text" name="recname" placeholder="Name*" />
                      <input type="text" name="recjob" placeholder="Job-Title*" />
                      <input type="text" name="recmob" placeholder="Mobile*" />
                      <input type="email" name="recemail" placeholder="Email*" />
                      <input type="text" name="reccompany" placeholder="Company*" />
                    </div>
                  </div>

                )}

              </div>
              <div className="chk2">
                <div className="chk-ibox">
                  <input type="checkbox" name="filling" id="filling" required="required" /><label for="filling">By filling this form, we hereby confirm our participation as VIP Delegates to attend the <b>AI REVOLUTION SUMMIT 2025</b> on 17<sup>th</sup> OCTOBER 2025 , PHILIPPINES.*</label>
                </div>
                <div className="chk-ibox">
                  <input type="checkbox" name="wtp" id="wtp" value="1" /><label for="wtp">Add me to the dedicated WhatsApp group created for event attendees.</label>
                </div>
              </div>
              <div className="readapp">
                <h2 className="ra-h">
                  Read and Approved:
                </h2>
                <div className="ra-cont">
                  <div className="ra-file-input">
                    <label for="ra-file">Authorized signature with company stamp:
                    </label>
                    <input type="file" name="ra-file" id="ra-file" />
                    OR
                    <input type="text" name="ra-text" placeholder="type-here" id="ra-file2" />
                  </div>
                  <div className="ra-date">
                    <label for="date">Date:</label>
                    <input type="date" name="ra-date" id="date" />
                  </div>
                </div>
              </div>
              <div className="budget-container lcontainer">
                <div className="note">Note :</div>
                <ul>
                  <li>E-Certificate will be issued for all those who register and attend the Programme.</li>
                  <li>The contact details of the attending delegates would be shared to the Event&#39;s Sponsors/Partners to contact for follow-ups with regards to the event participation. We
                    understand that any use of such data is governed by the respective Sponsor&#39;s/Partner&#39;s Privacy Policy.</li>
                </ul>
              </div>

              <button type="submit" className="sbmt">SUBMIT</button>
            </div>
          </form>
        </div>
      </div>
      <footer>Copyright © AI Revolution Summit - Philippines . All rights reserved by <a href="https://traiconevents.com/">@TraiCon Events</a> </footer>
    </div>
  );
}



