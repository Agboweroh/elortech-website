import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function CareersBody() {
  return (
<div style={{fontFamily: "var(--font-body), Arial, sans-serif", color: "#14213D", background: "#F7F6F2", lineHeight: "1.5", overflow: "hidden"}}>
<Nav active="careers" />
<section style={{position: "relative", background: "#0E1730", color: "#F7F6F2", overflow: "hidden"}} className="dark">
<div aria-hidden="true" style={{position: "absolute", width: "520px", height: "520px", borderRadius: "50%", background: "radial-gradient(circle, rgba(232,163,61,.3), rgba(232,163,61,0) 70%)", top: "-200px", right: "-60px", animation: "drift 14s ease-in-out infinite"}}></div>
<div style={{position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "88px 32px 96px"}}>
<p className="rise" style={{fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#E8A33D"}}>Careers</p>
<h1 className="rise d1" style={{fontSize: "64px", lineHeight: "1.04", marginTop: "18px", maxWidth: "900px"}}>Build software that works where Africa works.</h1>
<p className="rise d2" style={{fontSize: "20px", color: "#C9D2E3", marginTop: "20px", maxWidth: "680px"}}>We are a remote-first team. When roles open, they are open to candidates across Africa and beyond.</p>
</div>
</section>
<section style={{}}><div style={{maxWidth: "1280px", margin: "0 auto", padding: "96px 32px"}}>
<p className="reveal" style={{fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8F530A"}}>Open roles</p>
<h2 className="reveal" style={{fontSize: "46px", lineHeight: "1.1", marginTop: "12px", maxWidth: "820px"}}>No open roles right now</h2>
<p className="reveal" style={{fontSize: "19px", color: "#4A5568", marginTop: "14px", maxWidth: "720px"}}>We are not hiring at the moment, but we are always glad to meet talented developers, designers and marketers. Send us your CV and we will contact you when a role opens.</p>
</div></section>
<section style={{background: "#14213D", color: "#F7F6F2"}} className="dark"><div style={{maxWidth: "1280px", margin: "0 auto", padding: "96px 32px"}}>
<p className="reveal" style={{fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#E8A33D"}}>Talent pool</p>
<h2 className="reveal" style={{fontSize: "46px", lineHeight: "1.1", marginTop: "12px", maxWidth: "820px"}}>Join our talent pool</h2>
<p style={{fontSize: "18px", color: "#C9D2E3", marginTop: "14px", maxWidth: "720px"}}>Tell us what you do best in a short note with your CV. Email info@elortech.com or message +234 816 837 6606.</p>
<div style={{marginTop: "28px"}}><a className="btn" href="/contact" style={{display: "inline-block", background: "#E8A33D", color: "#0E1730", padding: "14px 26px", borderRadius: "999px", fontWeight: "600", textDecoration: "none"}}>Send your CV</a></div>
</div></section>
<Footer />
</div>
  );
}
