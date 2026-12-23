import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export default function ContactBody() {
  return (
<div style={{fontFamily: "var(--font-body), Arial, sans-serif", color: "#14213D", background: "#F7F6F2", lineHeight: "1.5", overflow: "hidden"}}>
<Nav active="contact" />
<section style={{position: "relative", background: "#0E1730", color: "#F7F6F2", overflow: "hidden"}} className="dark">
<div aria-hidden="true" style={{position: "absolute", width: "520px", height: "520px", borderRadius: "50%", background: "radial-gradient(circle, rgba(232,163,61,.3), rgba(232,163,61,0) 70%)", top: "-200px", right: "-60px", animation: "drift 14s ease-in-out infinite"}}></div>
<div style={{position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "88px 32px 96px"}}>
<p className="rise" style={{fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#E8A33D"}}>Contact</p>
<h1 className="rise d1" style={{fontSize: "64px", lineHeight: "1.04", marginTop: "18px", maxWidth: "900px"}}>Tell us what you are building.</h1>
<p className="rise d2" style={{fontSize: "20px", color: "#C9D2E3", marginTop: "20px", maxWidth: "680px"}}>Fill in the form or message us on WhatsApp. We reply within 24 hours with a tailored plan.</p>
</div>
</section>
<section style={{}}><div style={{maxWidth: "1280px", margin: "0 auto", padding: "96px 32px"}}>
<div style={{display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "flex-start"}}><div style={{flex: "999 1 560px", minWidth: "0"}}><ContactForm /></div><div style={{flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "16px"}}><div className="lift reveal" style={{background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "22px", padding: "24px"}}><p style={{fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", color: "#8F530A"}}>PHONE AND WHATSAPP</p><p style={{fontSize: "19px", fontWeight: "600", marginTop: "6px"}}><a href="tel:+2348168376606" style={{textDecoration: "none"}}>+234 816 837 6606</a></p></div><div className="lift reveal" style={{background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "22px", padding: "24px"}}><p style={{fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", color: "#8F530A"}}>EMAIL</p><p style={{fontSize: "19px", fontWeight: "600", marginTop: "6px"}}><a href="mailto:info@elortech.com" style={{textDecoration: "none"}}>info@elortech.com</a></p></div><div className="lift reveal" style={{background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "22px", padding: "24px"}}><p style={{fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", color: "#8F530A"}}>LOCATION</p><p style={{fontSize: "19px", fontWeight: "600", marginTop: "6px"}}>34 Ahmadu Bello Way, Jos, Plateau State, Nigeria · serving clients worldwide</p></div><div className="lift reveal" style={{background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "22px", padding: "24px"}}><p style={{fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", color: "#8F530A"}}>RESPONSE TIME</p><p style={{fontSize: "19px", fontWeight: "600", marginTop: "6px"}}>Within 24 hours</p></div><div className="lift reveal" style={{background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "22px", padding: "24px"}}><p style={{fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", color: "#8F530A"}}>FOLLOW US</p><p style={{fontSize: "17px", fontWeight: "600", marginTop: "8px", display: "flex", flexWrap: "wrap", gap: "14px"}}><a href="https://www.linkedin.com/company/103946927/">LinkedIn</a><a href="https://x.com/elortech">X</a><a href="https://www.instagram.com/elortechltd/">Instagram</a><a href="https://www.facebook.com/people/Elor-Tech-LTD/61562099172089/">Facebook</a></p></div><a className="btn" href="https://wa.me/2348168376606" style={{textAlign: "center", background: "#1F6B4A", color: "#FFFFFF", padding: "16px", borderRadius: "999px", fontWeight: "600", textDecoration: "none"}}>Chat on WhatsApp</a></div></div>
</div></section>
<Footer />
</div>
  );
}
