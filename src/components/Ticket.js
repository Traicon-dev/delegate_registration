import React from 'react';
import {
  Document,
  Page,
  Text,
  StyleSheet,
  Image,
  PDFDownloadLink,
  Font,
  View,
  PDFViewer
} from "@react-pdf/renderer";
import brigends from "../statics/fonts/brigendsexpanded-nrek1.otf"
import PoppinsRegular from "../statics/fonts/Poppins-Regular.ttf";
import MRegular from "../statics/fonts/Montserrat-Regular.ttf";
import Mmedium from "../statics/fonts/Montserrat-Medium.ttf";
import Meb from "../statics/fonts/Montserrat-ExtraBold.ttf";
import PoppinsMedium from "../statics/fonts/Poppins-Medium.ttf";
import PoppinsBold from "../statics/fonts/Poppins-ExtraBold.ttf";
import logo from "../statics/images/event-ticket-logo.png";
import qr from "../statics/images/qr.png";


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

// PDF Document Generator
const TicketDocument = () => (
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
        <Image style={styles.qrbox} src={qr} />
      </View>
      <Text style={styles.regh}>REGISTRATION NO :</Text>
      <Text style={styles.registnum}>DRS25BH001</Text>
      <Text style={styles.nameh}>DISTINGUISHED GUEST :</Text>
      <Text style={styles.name}>SAWANYA KONGSAKDAR </Text>
      <Text style={styles.valid}>Join us for a full day of expert insights, real-world case
        studies, and powerful networking as we redefine the
        future of digital space in Bahrain.</Text>
      <Text style={styles.tag}>#DRSBAHRAIN</Text>
      <Text style={styles.org}>ORGANIZED BY TRAICON EVENTS</Text>
    </Page>
  </Document>
);

export default function Ticket() {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>PDF Preview</h2>
      <PDFViewer width={540} height={960} showToolbar={true}>
        <TicketDocument />
      </PDFViewer>

      <div style={{ marginTop: '1rem' }}>
        <PDFDownloadLink document={<TicketDocument />} fileName="ticket.pdf">
          {({ loading }) => loading ? "Loading..." : "Download Ticket PDF"}
        </PDFDownloadLink>
      </div>
    </div>
  );
}
