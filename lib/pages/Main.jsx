import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ProductTabs from '@/components/ProductTabs';

export default function MainBody() {
  return (
<div style={{fontFamily: "var(--font-body), Arial, sans-serif", color: "#14213D", background: "#F7F6F2", lineHeight: "1.5", overflow: "hidden"}}>

<section style={{position: "relative", background: "#0E1730", color: "#F7F6F2", overflow: "hidden"}} className="dark">
<div aria-hidden="true" style={{position: "absolute", width: "520px", height: "520px", borderRadius: "50%", background: "radial-gradient(circle, rgba(232,163,61,.35), rgba(232,163,61,0) 70%)", top: "-140px", right: "-80px", animation: "drift 14s ease-in-out infinite"}}></div>
<div aria-hidden="true" style={{position: "absolute", width: "620px", height: "620px", borderRadius: "50%", background: "radial-gradient(circle, rgba(76,120,255,.28), rgba(76,120,255,0) 70%)", bottom: "-260px", left: "-180px", animation: "drift 18s ease-in-out infinite reverse"}}></div>
<Nav active="home" transparent />
<div style={{position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "80px 32px 120px", display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center"}}>
<div style={{flex: "999 1 560px", minWidth: "0"}}>
<p className="rise" style={{display: "inline-block", fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#E8A33D", border: "1px solid #3A4A6B", borderRadius: "999px", padding: "8px 16px"}}>Software studio · Nigeria to the world</p>
<h1 className="rise d1" style={{fontSize: "76px", lineHeight: "1.02", fontWeight: "700", marginTop: "28px", maxWidth: "780px"}}>Software that works where Africa works.</h1>
<div className="rise d2" style={{display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "baseline", marginTop: "20px", fontFamily: "var(--font-display), Arial, sans-serif", fontSize: "32px", fontWeight: "600", color: "#C9D2E3"}}>
<span>Built for</span>
<span style={{display: "inline-block", height: "1.25em", overflow: "hidden", verticalAlign: "bottom"}}><span style={{display: "flex", flexDirection: "column", color: "#E8A33D", animation: "cycle 10s cubic-bezier(.7,0,.3,1) infinite"}}><span style={{height: "1.25em"}}>churches.</span><span style={{height: "1.25em"}}>clinics and schools.</span><span style={{height: "1.25em"}}>bakeries and shops.</span><span style={{height: "1.25em"}}>growing businesses.</span></span></span>
</div>
<p className="rise d3" style={{fontSize: "20px", color: "#C9D2E3", marginTop: "24px", maxWidth: "600px"}}>We build websites and apps for clients across Africa, the US, Europe and Asia, and our own software for churches, bakeries and small businesses. Offline-ready and supported by real people.</p>
<div className="rise d4" style={{display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "40px"}}>
<a className="btn" href="/contact" style={{background: "#E8A33D", color: "#0E1730", padding: "16px 30px", borderRadius: "999px", fontWeight: "600", textDecoration: "none"}}>Build with us</a>
<a href="/products" style={{border: "1.5px solid #5B6B8C", padding: "14.5px 28px", borderRadius: "999px", fontWeight: "600", textDecoration: "none"}}>Explore our products</a>
</div>
</div>
<div className="rise d3" style={{flex: "1 1 400px", background: "rgba(255,255,255,.06)", border: "1px solid #2E3D5E", borderRadius: "28px", padding: "28px", boxShadow: "0 40px 80px rgba(0,0,0,.35)"}}>
<img src="/img/elorbake-app.webp" alt="ElorBake dashboard showing sales, cash, suppliers and low stock" style={{width: "100%", aspectRatio: "2 / 1", objectFit: "cover", objectPosition: "top left", borderRadius: "14px", display: "block", marginBottom: "24px", animation: "rise 1s .6s cubic-bezier(.2,.7,.2,1) both"}} />
<div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px"}}><p style={{fontWeight: "600"}}>ElorBake · our newest product</p><p style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#9FE3C4"}}><span style={{width: "8px", height: "8px", borderRadius: "50%", background: "#4CC996", animation: "pulse 2s infinite"}}></span>Live</p></div>
<p style={{fontSize: "15px", color: "#C9D2E3", marginTop: "10px"}}>Sales, production, suppliers and stock for bakeries, even when the network drops.</p>
<a href="https://elorbake.org" style={{display: "inline-block", marginTop: "16px", fontWeight: "600", color: "#E8A33D"}}>Visit elorbake.org →</a>
</div>
</div>
</section>

<section aria-label="Clients" style={{background: "#14213D", color: "#C9D2E3", padding: "28px 0", overflow: "hidden", borderTop: "1px solid #2E3D5E"}} className="dark">
<div style={{display: "flex", width: "max-content", gap: "64px", animation: "marquee 32s linear infinite", fontFamily: "var(--font-display), Arial, sans-serif", fontSize: "22px", fontWeight: "600", whiteSpace: "nowrap"}}>
<span>Grace Healthcare Institute</span><span>Achoru Associates</span><span>PentaPrime Limited</span><span>Querida Living</span><span>GradTutors Cohort</span><span>TOTFRISHION</span><span>Eteva</span><span>Berechiah</span><span>FMS</span>
<span aria-hidden="true">Grace Healthcare Institute</span><span aria-hidden="true">Achoru Associates</span><span aria-hidden="true">PentaPrime Limited</span><span aria-hidden="true">Querida Living</span><span aria-hidden="true">GradTutors Cohort</span><span aria-hidden="true">TOTFRISHION</span><span aria-hidden="true">Eteva</span><span aria-hidden="true">Berechiah</span><span aria-hidden="true">FMS</span>
</div>
</section>

<section id="products" style={{maxWidth: "1280px", margin: "0 auto", padding: "112px 32px 96px"}}>
<p className="reveal" style={{fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8F530A"}}>Our products</p>
<h2 className="reveal" style={{fontSize: "52px", lineHeight: "1.08", marginTop: "12px", maxWidth: "780px"}}>Software we built because our clients kept asking for it</h2>
<ProductTabs />
</section>

<section id="services" style={{background: "#14213D", color: "#F7F6F2"}} className="dark">
<div style={{maxWidth: "1280px", margin: "0 auto", padding: "112px 32px"}}>
<p className="reveal" style={{fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#E8A33D"}}>Services</p>
<h2 className="reveal" style={{fontSize: "52px", lineHeight: "1.08", marginTop: "12px", maxWidth: "780px"}}>One team for the whole job, focused on three sectors</h2>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "24px", marginTop: "48px"}}>
<div className="lift reveal" style={{border: "1px solid #2E3D5E", background: "rgba(255,255,255,.04)", borderRadius: "24px", padding: "36px"}}><p style={{fontFamily: "var(--font-display), Arial, sans-serif", fontSize: "40px", fontWeight: "700", color: "#E8A33D"}}>01</p><h3 style={{fontSize: "26px", marginTop: "8px"}}>Faith organisations</h3><p style={{color: "#C9D2E3", marginTop: "10px"}}>Websites, giving and member platforms for churches, ministries and mission bodies.</p></div>
<div className="lift reveal" style={{border: "1px solid #2E3D5E", background: "rgba(255,255,255,.04)", borderRadius: "24px", padding: "36px"}}><p style={{fontFamily: "var(--font-display), Arial, sans-serif", fontSize: "40px", fontWeight: "700", color: "#E8A33D"}}>02</p><h3 style={{fontSize: "26px", marginTop: "8px"}}>Healthcare and education</h3><p style={{color: "#C9D2E3", marginTop: "10px"}}>Sites, portals and learning tools for clinics, schools and training providers.</p></div>
<div className="lift reveal" style={{border: "1px solid #2E3D5E", background: "rgba(255,255,255,.04)", borderRadius: "24px", padding: "36px"}}><p style={{fontFamily: "var(--font-display), Arial, sans-serif", fontSize: "40px", fontWeight: "700", color: "#E8A33D"}}>03</p><h3 style={{fontSize: "26px", marginTop: "8px"}}>Professional services</h3><p style={{color: "#C9D2E3", marginTop: "10px"}}>Websites, listings, booking and client tools for firms, consultants and coaches.</p></div>
</div>
<p style={{color: "#E8A33D", marginTop: "40px", fontSize: "17px", fontWeight: "600"}}>Trusted by clients across Africa, the United States, Europe and Asia.</p>
<p style={{color: "#C9D2E3", marginTop: "12px", fontSize: "17px"}}>Web development · Mobile apps · UX/UI design · Branding · SEO and marketing · Hosting and maintenance</p>
</div>
</section>

<section id="work" style={{maxWidth: "1280px", margin: "0 auto", padding: "112px 32px"}}>
<p className="reveal" style={{fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8F530A"}}>Fresh from the studio</p>
<h2 className="reveal" style={{fontSize: "52px", lineHeight: "1.08", marginTop: "12px"}}>Recent launches</h2>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "28px", marginTop: "44px"}}>
<a className="lift reveal" href="https://gracehealthcareinstitute.com" style={{display: "block", textDecoration: "none", background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "24px", overflow: "hidden"}}>
<img src="/img/grace.webp" alt="Grace Healthcare Institute website homepage" style={{width: "100%", aspectRatio: "2 / 1", objectFit: "cover", objectPosition: "top", display: "block", borderBottom: "1px solid #D9D5CA"}} />
<div style={{padding: "28px"}}><p style={{fontSize: "13px", fontWeight: "600", color: "#8F530A", letterSpacing: "0.1em"}}>HEALTHCARE EDUCATION · NEW CLIENT</p><h3 style={{fontSize: "26px", marginTop: "8px", color: "#14213D"}}>Grace Healthcare Institute</h3><p style={{color: "#4A5568", marginTop: "8px"}}>Website with registration and online payment for a Certified Nursing Assistant training institute. Visit the site →</p></div>
</a>
<a className="lift reveal" href="https://achoruassociates.org" style={{display: "block", textDecoration: "none", background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "24px", overflow: "hidden"}}>
<img src="/img/achoru.webp" alt="Achoru Associates website homepage" style={{width: "100%", aspectRatio: "2 / 1", objectFit: "cover", objectPosition: "top", display: "block", borderBottom: "1px solid #D9D5CA"}} />
<div style={{padding: "28px"}}><p style={{fontSize: "13px", fontWeight: "600", color: "#8F530A", letterSpacing: "0.1em"}}>REAL ESTATE · NEW CLIENT</p><h3 style={{fontSize: "26px", marginTop: "8px", color: "#14213D"}}>Achoru Associates</h3><p style={{color: "#4A5568", marginTop: "8px"}}>Website with property listings, services and careers for estate surveyors and valuers established in 1985. Visit the site →</p></div>
</a>
<a className="lift reveal" href="https://pentaprime.online" style={{display: "block", textDecoration: "none", background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "24px", overflow: "hidden"}}>
<img src="/img/pentaprime.webp" alt="PentaPrime website homepage" style={{width: "100%", aspectRatio: "2 / 1", objectFit: "cover", objectPosition: "top", display: "block", borderBottom: "1px solid #D9D5CA"}} />
<div style={{padding: "28px"}}><p style={{fontSize: "13px", fontWeight: "600", color: "#8F530A", letterSpacing: "0.1em"}}>EDUCATION · NEW CLIENT</p><h3 style={{fontSize: "26px", marginTop: "8px", color: "#14213D"}}>PentaPrime Limited</h3><p style={{color: "#4A5568", marginTop: "8px"}}>Website, learning portal and online tests for a company teaching tech skills to students. Visit the site →</p></div>
</a>
<a className="lift reveal" href="https://elorbake.org" style={{display: "block", textDecoration: "none", background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "24px", overflow: "hidden"}}>
<img src="/img/elorbake-site.webp" alt="ElorBake website homepage" style={{width: "100%", aspectRatio: "2 / 1", objectFit: "cover", objectPosition: "top", display: "block", borderBottom: "1px solid #D9D5CA"}} />
<div style={{padding: "28px"}}><p style={{fontSize: "13px", fontWeight: "600", color: "#8F530A", letterSpacing: "0.1em"}}>OUR PRODUCT · JUST LAUNCHED</p><h3 style={{fontSize: "26px", marginTop: "8px", color: "#14213D"}}>ElorBake</h3><p style={{color: "#4A5568", marginTop: "8px"}}>Bakery management software that runs the till, oven, store and books, online or offline. Start a free trial →</p></div>
</a>
</div>
</section>

<section style={{background: "#ECEAE3"}}>
<div style={{maxWidth: "1280px", margin: "0 auto", padding: "112px 32px"}}>
<p className="reveal" style={{fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8F530A"}}>Client voices</p>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "24px", marginTop: "28px"}}>
<figure className="lift reveal" style={{margin: "0", background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "24px", padding: "40px"}}><p aria-hidden="true" style={{fontFamily: "var(--font-display), Arial, sans-serif", fontSize: "72px", lineHeight: ".6", color: "#E8A33D"}}>“</p><blockquote style={{margin: "16px 0 0", fontSize: "21px", lineHeight: "1.5"}}>Working with ELOR-TECH has been nothing but exceptional. The team was attentive to my requests and ensured I received the best results within the timeframe given. I have seen a lot of improvement in my business platform performance. Jacob and his team put me at ease — I’m looking forward to future collaborations.</blockquote><figcaption style={{marginTop: "20px", color: "#4A5568", fontSize: "15px"}}><b style={{color: "#14213D"}}>Iyanuoluwa Adegbite</b>{" \u00b7 CEO, TOTFRISHION, USA"}</figcaption></figure>
<figure className="lift reveal" style={{margin: "0", background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "24px", padding: "40px"}}><p aria-hidden="true" style={{fontFamily: "var(--font-display), Arial, sans-serif", fontSize: "72px", lineHeight: ".6", color: "#E8A33D"}}>“</p><blockquote style={{margin: "16px 0 0", fontSize: "21px", lineHeight: "1.5"}}>Working with ELOR-TECH has been a game-changer for our business. Their innovative solutions and commitment to excellence have exceeded our expectations. The team is highly skilled and incredibly responsive. Thanks to ELOR-TECH, we’ve streamlined our operations and achieved new levels of efficiency.</blockquote><figcaption style={{marginTop: "20px", color: "#4A5568", fontSize: "15px"}}><b style={{color: "#14213D"}}>Francis Abidoye</b>{" \u00b7 CEO, GradTutors Cohort, Nigeria"}</figcaption></figure>
</div>
</div>
</section>

<section id="plans" style={{maxWidth: "1280px", margin: "0 auto", padding: "112px 32px"}}>
<p className="reveal" style={{fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8F530A"}}>Website plans</p>
<h2 className="reveal" style={{fontSize: "52px", lineHeight: "1.08", marginTop: "12px", maxWidth: "780px"}}>Launch is the start. We look after it every month.</h2>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "24px", marginTop: "48px", alignItems: "stretch"}}>
<div className="lift reveal" style={{background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "24px", padding: "36px"}}><h3 style={{fontSize: "24px"}}>Starter</h3><p style={{fontFamily: "var(--font-display), Arial, sans-serif", fontSize: "40px", fontWeight: "700", marginTop: "12px"}}>$250<span style={{fontSize: "16px", fontWeight: "400", color: "#4A5568"}}>{" / month"}</span></p><p style={{color: "#4A5568", marginTop: "12px"}}>Custom design, up to 5 pages, basic SEO, monthly maintenance and email support.</p></div>
<div className="lift reveal" style={{background: "#14213D", color: "#F7F6F2", border: "1px solid #E8A33D", borderRadius: "24px", padding: "36px", boxShadow: "0 0 0 6px rgba(232,163,61,.15)"}}><p style={{display: "inline-block", fontSize: "12px", fontWeight: "700", letterSpacing: "0.12em", background: "#E8A33D", color: "#14213D", borderRadius: "999px", padding: "4px 12px"}}>MOST POPULAR</p><h3 style={{fontSize: "24px", marginTop: "12px"}}>Growth</h3><p style={{fontFamily: "var(--font-display), Arial, sans-serif", fontSize: "40px", fontWeight: "700", marginTop: "12px", color: "#E8A33D"}}>$500<span style={{fontSize: "16px", fontWeight: "400", color: "#C9D2E3"}}>{" / month"}</span></p><p style={{color: "#C9D2E3", marginTop: "12px"}}>Up to 15 pages, advanced SEO, e-commerce, monthly analytics and priority support.</p></div>
<div className="lift reveal" style={{background: "#FDFCF9", border: "1px solid #D9D5CA", borderRadius: "24px", padding: "36px"}}><h3 style={{fontSize: "24px"}}>Enterprise</h3><p style={{fontFamily: "var(--font-display), Arial, sans-serif", fontSize: "40px", fontWeight: "700", marginTop: "12px"}}>$1,000<span style={{fontSize: "16px", fontWeight: "400", color: "#4A5568"}}>{" / month"}</span></p><p style={{color: "#4A5568", marginTop: "12px"}}>Unlimited pages, custom backend, a dedicated project manager and 24/7 support.</p></div>
</div>
<p style={{marginTop: "32px", color: "#4A5568"}}>{"No setup fees. Managed hosting from $20 a month. "}<a href="/pricing" style={{fontWeight: "600", color: "#14213D"}}>See all plans and hosting →</a></p>
</section>

<section id="about" style={{background: "#14213D", color: "#F7F6F2"}} className="dark">
<div style={{maxWidth: "1280px", margin: "0 auto", padding: "112px 32px"}}>
<p className="reveal" style={{fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#E8A33D"}}>How we work</p>
<h2 className="reveal" style={{fontSize: "52px", lineHeight: "1.08", marginTop: "12px"}}>Four steps, one accountable team</h2>
<div aria-hidden="true" className="reveal" style={{height: "3px", background: "linear-gradient(90deg, #E8A33D, #4C78FF)", marginTop: "48px", transformOrigin: "left", animation: "draw 1.4s .2s cubic-bezier(.2,.7,.2,1) both"}}></div>
<ol style={{listStyle: "none", padding: "0", margin: "28px 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "32px"}}>
<li className="reveal"><p style={{fontFamily: "var(--font-display), Arial, sans-serif", fontWeight: "700", color: "#E8A33D"}}>01</p><h3 style={{fontSize: "24px", marginTop: "6px"}}>Discover</h3><p style={{color: "#C9D2E3", marginTop: "8px"}}>We learn your goals, users and budget before we quote.</p></li>
<li className="reveal"><p style={{fontFamily: "var(--font-display), Arial, sans-serif", fontWeight: "700", color: "#E8A33D"}}>02</p><h3 style={{fontSize: "24px", marginTop: "6px"}}>Design</h3><p style={{color: "#C9D2E3", marginTop: "8px"}}>You see and approve every screen before we build.</p></li>
<li className="reveal"><p style={{fontFamily: "var(--font-display), Arial, sans-serif", fontWeight: "700", color: "#E8A33D"}}>03</p><h3 style={{fontSize: "24px", marginTop: "6px"}}>Build</h3><p style={{color: "#C9D2E3", marginTop: "8px"}}>Secure, fast software, tested on real devices and networks.</p></li>
<li className="reveal"><p style={{fontFamily: "var(--font-display), Arial, sans-serif", fontWeight: "700", color: "#E8A33D"}}>04</p><h3 style={{fontSize: "24px", marginTop: "6px"}}>Care</h3><p style={{color: "#C9D2E3", marginTop: "8px"}}>Monthly support keeps it fast, safe and growing.</p></li>
</ol>
</div>
</section>

<section id="contact" style={{background: "linear-gradient(110deg, #E8A33D, #F2C27A, #E8A33D)", backgroundSize: "200% 100%", animation: "sheen 8s linear infinite"}}>
<div style={{maxWidth: "1280px", margin: "0 auto", padding: "96px 32px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "center", justifyContent: "space-between"}}>
<div style={{flex: "1 1 520px"}}><h2 style={{fontSize: "52px", lineHeight: "1.05"}}>Have a project or a problem to solve?</h2><p style={{fontSize: "20px", marginTop: "14px"}}>Tell us what you need. We reply within one working day.</p></div>
<div style={{display: "flex", flexWrap: "wrap", gap: "16px"}}>
<a className="btn" href="/contact" style={{background: "#14213D", color: "#F7F6F2", padding: "16px 30px", borderRadius: "999px", fontWeight: "600", textDecoration: "none"}}>Start a project</a>
<a href="https://wa.me/2348168376606" style={{border: "2px solid #14213D", padding: "14px 28px", borderRadius: "999px", fontWeight: "600", textDecoration: "none"}}>Chat on WhatsApp</a>
</div>
</div>
</section>

<Footer />

</div>
  );
}
