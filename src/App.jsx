import { useState, useRef } from "react";
import "./styles.css";

const EMAIL = "kilburnhurst@outlook.com";
const SERVICES = [
  { id:"web", title:"Web design", price:"£275", term:"one-off", label:"Your digital shopfront", desc:"A professional, mobile-first website that gives visitors a clear reason to contact you.", features:["Up to five custom pages","Mobile optimisation and enquiry form","Domain setup · £10/year for .co.uk","Target launch in seven days once content is ready"] },
  { id:"ai", title:"AI & automation", price:"£50/mo", term:"monthly", label:"Less admin, faster replies", desc:"An AI website assistant configured to answer common questions, capture leads and help with appointment enquiries.", features:["Configured for your business","Lead capture and FAQs","Website integration","Target launch in five days once information is ready"] },
  { id:"seo", title:"SEO & visibility", price:"£250", term:"+ £35/mo", label:"Get discovered locally", desc:"Improve your presence in search with practical on-page optimisation and local business listings.", features:["Google Business setup","On-page SEO and directory listings","Search Console setup","Monthly reporting"] },
  { id:"social", title:"Social media refresh", price:"£295", term:"one-off", label:"A consistent first impression", desc:"A clearer, better-presented social presence with a practical content strategy.", features:["Bio and profile rewrite","Cover image and pinned post","Content strategy","Monthly management available; scope agreed separately"] },
  { id:"marketing", title:"Marketing & reviews", price:"£150", term:"+ £35/mo", label:"Stay in touch with customers", desc:"Review requests and follow-up campaigns to help you keep in touch with customers who want to hear from you.", features:["Review automation","Email sequences and re-engagement","SMS campaigns","Monthly send; consent and scope agreed"] },
  { id:"ops", title:"Operations", price:"£250", term:"+ £50/mo", label:"Simpler day-to-day work", desc:"Inventory and operational systems designed to help small businesses track waste, costs and routine tasks.", features:["Waste and inventory tracking","Staff training","Weekly report and cost analysis","Tailored to your business"] }
];
const PRICE_ROWS = [
  ["Web design","Custom five-page website, mobile optimised","£275","one-off"],
  ["Domain (.co.uk)","Your own professional web address","£10","per year"],
  ["AI chatbot","Customer assistant on your website","£50","per month"],
  ["Google Business setup","Business Profile setup as a standalone service","£285","one-off"],
  ["SEO package","On-page SEO and directory listings","£250","+ £35/mo"],
  ["Social media refresh","Profile, cover image and pinned post","£295","one-off"],
  ["Review automation","Automated review requests","£150","+ £35/mo"],
  ["Inventory tracking","Waste reduction and cost tracking","£250","+ £50/mo"]
];
const FAQ = [
  ["Can you work with my type of business?","Yes. We work with small businesses across Kent, London and remotely, from trades and local services to shops, hospitality, professionals and new businesses."],
  ["What is included in the £275 website?","Up to five custom pages, mobile optimisation, an enquiry form and domain setup. A .co.uk domain is £10 per year; there is no agency monthly fee on the Standard website package. We confirm the agreed scope before work begins."],
  ["How quickly can my website go live?","We aim to launch a standard website within seven days once we have the agreed content, access and approvals. More complex projects may take longer; we confirm the timeline first."],
  ["Can I use my existing website or domain?","Yes. Tell us what you already have and we will discuss the best way to improve it, or how to retain your existing domain if you move to a new website."],
  ["Do I need to choose a package to enquire?","Not at all. Tell us what you want to achieve and we can suggest the right starting point. There is no obligation to proceed."],
  ["Can you guarantee more customers or a first-place Google ranking?","No. We build around clear enquiries and visibility, but search rankings and sales depend on your business, competitors and other factors. We do not guarantee specific results."]
];
const CHOICES = ["Website (Standard)","Website + AI (Premium)", ...SERVICES.map(s=>s.title), "Google Business setup","Domain (.co.uk)","Not sure yet"];
const INITIAL = {name:"",business:"",email:"",service:"",message:"",botcheck:""};

function Monogram(){
  return <svg className="monogram" width="38" height="34" viewBox="0 0 34 30" aria-hidden="true"><text x="0" y="23" fontFamily="Georgia, serif" fontSize="27" fontWeight="600" fill="currentColor">K</text><path d="M17 2V28" stroke="currentColor" strokeWidth="1"/><text x="18" y="23" fontFamily="Georgia, serif" fontSize="22" fontWeight="600" fill="currentColor">H</text></svg>;
}
function Brand(){return <a href="#top" className="brand" aria-label="Kilburn and Hurst home"><Monogram/><span>Kilburn &amp; Hurst<small>Digital growth studio</small></span></a>}
function Arrow(){return <span aria-hidden="true">↗</span>}
function SectionIntro({eyebrow,title,children}){return <div className="section-intro"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{children&&<p className="intro-copy">{children}</p>}</div>}
function Button({children,href="#contact",className="",onClick}){return <a className={`button ${className}`} href={href} onClick={onClick}>{children}<Arrow/></a>}
function CheckList({items}){return <ul className="checklist">{items.map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>}

export default function App() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [form,setForm]=useState(INITIAL);
  const [status,setStatus]=useState({kind:"idle",message:""});
  const sending=useRef(false);
  const openEnquiry=(service)=>{setForm(f=>({...f,service}));if(status.kind==="success")setStatus({kind:"idle",message:""});setMenuOpen(false);};
  const update=e=>setForm(f=>({...f,[e.target.name]:e.target.value}));
  const submit=async e=>{
    e.preventDefault();
    if(sending.current) return;
    const clean={name:form.name.trim(),business:form.business.trim(),email:form.email.trim(),message:form.message.trim(),service:form.service||"Not specified"};
    if(!clean.name||!clean.business||!clean.email||!clean.message){setStatus({kind:"error",message:"Please complete your name, business, email and message."});return;}
    if(form.botcheck)return;
    sending.current=true;
    setStatus({kind:"pending",message:"Sending your enquiry…"});
    const controller=new AbortController();
    const timeout=window.setTimeout(()=>controller.abort(),15000);
    try {
      const res=await fetch("https://api.web3forms.com/submit",{
        method:"POST", headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({access_key:"5079c0b7-0bc0-497c-a716-4dbed288ed65",...clean,subject:"Website enquiry | Kilburn & Hurst",from_name:"Kilburn & Hurst website",botcheck:form.botcheck}),
        signal:controller.signal
      });
      const data=await res.json();
      if(!res.ok||data.success!==true)throw new Error("Submission failed");
      setForm(INITIAL);
      setStatus({kind:"success",message:"Thanks, your enquiry has been sent. We will be in touch by email."});
    }catch{
      setStatus({kind:"error",message:"We couldn't confirm your enquiry was sent. Please try again, or email us directly. Your details have been kept in this form."});
    }finally{clearTimeout(timeout);sending.current=false;}
  };
  const emailDraft=`mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry | "+(form.service||"Kilburn & Hurst"))}&body=${encodeURIComponent("Name: "+form.name+"\nBusiness: "+form.business+"\nEmail: "+form.email+"\nInterested in: "+form.service+"\n\n"+form.message)}`;
  const nav=[["Services","#services"],["Website demo","#work"],["Pricing","#pricing"],["Contact","#contact"]];
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header" id="top"><div className="container nav-wrap">
      <Brand/>
      <button className="menu-toggle" aria-label={menuOpen?"Close menu":"Open menu"} aria-expanded={menuOpen} aria-controls="main-nav" onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?"Close":"Menu"} <span aria-hidden="true">{menuOpen?"×":"☰"}</span></button>
      <nav id="main-nav" aria-label="Main navigation" className={menuOpen?"nav open":"nav"}>{nav.map(([name,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{name}</a>)}<Button className="nav-cta" onClick={()=>setMenuOpen(false)}>Free consultation</Button></nav>
    </div></header>
    <main id="main">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot"/> Independent digital agency · Kent &amp; London</p>
            <h1>Make a better<br className="desktop-break"/> first <em>impression.</em></h1>
            <p className="hero-lede">Websites and smart digital systems for small businesses that want to look professional, win more enquiries and spend less time on admin.</p>
            <div className="hero-actions"><Button>Book a free consultation</Button><Button href="#pricing" className="secondary">Explore pricing</Button></div>
            <p className="hero-note">Clear prices. Direct communication. Built around your business.</p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-art-top"><span>THE DIGITAL GROWTH STUDIO</span><span>01 / 03</span></div>
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-orbit orbit-three"/>
            <div className="art-mark"><Monogram/></div>
            <div className="art-label"><span>Better online.<br/>Better for business.</span><Arrow/></div>
            <div className="art-pills"><span>WEB</span><span>VISIBILITY</span><span>AUTOMATION</span></div>
          </div>
        </div>
        <div className="container hero-facts">
          <div><strong>£275</strong><span>Website build</span></div>
          <div><strong>7 days</strong><span>Standard launch target</span></div>
          <div><strong>£50/mo</strong><span>AI website assistant</span></div>
          <div><strong>20 min</strong><span>Free initial consultation</span></div>
        </div>
      </section>
      <div className="sector-strip"><div className="container"><p>For ambitious small businesses</p><div>Trades <b>·</b> Local services <b>·</b> Retail <b>·</b> Hospitality <b>·</b> Start-ups <b>·</b> Professionals</div></div></div>
      <section className="section container" id="services">
        <SectionIntro eyebrow="01 / Services" title="Everything you need to grow online.">Start with the essentials or combine services around your goals. We explain the scope and cost before work begins.</SectionIntro>
        <div className="service-grid">{SERVICES.map((s,i)=><article key={s.id} className={i===0?"service-card featured":"service-card"}>
          <div className="service-top"><span className="service-number">0{i+1}</span><span className="service-tag">{s.label}</span></div>
          <h3>{s.title}</h3><p>{s.desc}</p><div className="service-price"><strong>{s.price}</strong><span>{s.term}</span></div>
          <details><summary>What's included</summary><CheckList items={s.features}/></details>
          <a href="#contact" className="text-link" onClick={()=>openEnquiry(s.title)}>Enquire about this service <Arrow/></a>
        </article>)}</div>
      </section>
      <section className="work-section" id="work"><div className="container work-grid">
        <div className="work-visual">
          <div className="browser-top"><span className="browser-dots" aria-hidden="true">● ● ●</span><span>Example website layout</span><span aria-hidden="true">↗</span></div>
          <div className="demo-page" aria-label="Illustrative website mockup with headline, service blocks and a contact button">
            <div className="demo-nav"><span className="demo-brand">YOUR BUSINESS<span>.</span></span><span>Services &nbsp; About &nbsp; Contact</span></div>
            <div className="demo-hero"><div><span className="demo-kicker">LOCAL · INDEPENDENT</span><strong>Good work.<br/>Made visible.</strong><p>Show customers what you do and make enquiries easy.</p><span className="demo-button">Get in touch ↗</span></div><div className="demo-illustration" aria-hidden="true"><div className="demo-shape shape-a"/><div className="demo-shape shape-b"/><div className="demo-shape shape-c"/></div></div>
            <div className="demo-services" aria-hidden="true"><div><i/>Your services</div><div><i/>Your story</div><div><i/>Your projects</div></div>
          </div>
          <div className="demo-caption">Illustrative concept · not a client project.</div>
        </div>
        <div className="work-copy"><p className="eyebrow">02 / Website demo</p><h2>See what a better online presence can look like.</h2><p>Whatever your industry, your website should make it easy for customers to understand what you offer, trust your work and get in touch. This illustrative layout shows the sort of clear, professional experience we design around your business.</p><CheckList items={["Clear services and calls to action","Mobile-first design","A straightforward enquiry path"]}/><Button className="secondary" onClick={()=>openEnquiry("Website (Standard)")}>Discuss your website</Button></div>
      </div></section>
      <section className="section pricing" id="pricing"><div className="container">
        <SectionIntro eyebrow="03 / Transparent pricing" title="Get started without the big agency price.">Two straightforward website packages, or choose services individually. We'll agree the scope and any extra work with you before starting.</SectionIntro>
        <div className="package-grid">
          <article className="package"><p className="eyebrow">Standard</p><h3>Website</h3><p>A strong professional starting point.</p><div className="package-price"><strong>£275</strong><span>one-off build<br/>+ £10/year .co.uk domain</span></div><CheckList items={["Custom website, up to five pages","Mobile optimised","Contact form","Your own .co.uk domain","No monthly agency fee","Target launch in seven days"]}/><Button className="package-button" onClick={()=>openEnquiry("Website (Standard)")}>Choose Standard</Button></article>
          <article className="package premium"><p className="eyebrow">Premium <span>Website + automation</span></p><h3>Website + AI</h3><p>For businesses that want to handle enquiries more efficiently.</p><div className="package-price"><strong>£275</strong><span>setup + £50/mo AI<br/>+ £10/year .co.uk domain</span></div><CheckList items={["Everything in Standard","AI chatbot available 24/7","Unlimited website updates","Lead capture and automation","Hosting covered","Direct WhatsApp support","Pricing scales with business size"]}/><Button className="package-button" onClick={()=>openEnquiry("Website + AI (Premium)")}>Choose Premium</Button></article>
        </div>
        <p className="price-note">The final scope and any business-size pricing adjustments are agreed in advance.</p>
        <h3 className="individual-heading">Individual services</h3><div className="price-list">{PRICE_ROWS.map(([name,desc,price,term])=><div className="price-row" key={name}><div><strong>{name}</strong><p>{desc}</p></div><div className="price-amount"><strong>{price}</strong><span>{term}</span></div></div>)}</div>
      </div></section>
      <section className="section container" id="process">
        <SectionIntro eyebrow="04 / Our process" title="A straightforward way to get online.">Direct communication, clear deliverables and no guessing what happens next.</SectionIntro>
        <div className="process-grid">{[
          ["01","Discover","A free 20-minute consultation to understand your business, goals and what you need."],
          ["02","Agree","We recommend the right service, then confirm scope, price and timeline before you commit."],
          ["03","Build","We create the agreed solution and share it for your feedback before launch."],
          ["04","Launch","We test, publish and hand over your website or system, with ongoing support where agreed."]
        ].map(([n,title,desc])=><article key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>
      <section className="about-section"><div className="container about-grid">
        <div><p className="eyebrow">05 / About us</p><h2>Small team.<br/>Personal service.</h2></div><div><p>We're Kilburn &amp; Hurst, an independent, founder-led digital agency helping small businesses build a more professional online presence.</p><p>We believe a website should be useful, not just attractive. You'll deal directly with us, agree clear costs and get a solution designed around the way your business works.</p><Button className="secondary">Tell us about your project</Button></div>
      </div></section>
      <section className="section container faq-section" id="faq"><SectionIntro eyebrow="06 / FAQs" title="Questions before you start?"/><div className="faq-list">{FAQ.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      <section className="contact-section" id="contact"><div className="container contact-grid">
        <div><p className="eyebrow">07 / Get in touch</p><h2>Let's talk about<br/>your business.</h2><p>Tell us what you have in mind. We'll discuss the best starting point, what it would involve and what it would cost. No obligation.</p><div className="contact-email"><span>Prefer email?</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div>
        <form className="contact-form" onSubmit={submit} aria-label="Project enquiry">
          <div className="form-header"><h3>Request a free consultation</h3><p>All fields marked * are required.</p></div>
          {status.kind==="success"?<div className="success-card"><h3>Enquiry sent.</h3><p role="status">{status.message}</p><button type="button" className="button secondary" onClick={()=>setStatus({kind:"idle",message:""})}>Send another enquiry</button></div>:<>
            <div className="form-grid"><label>Your name *<input name="name" autoComplete="name" value={form.name} onChange={update} required maxLength={100}/></label><label>Business name *<input name="business" autoComplete="organization" value={form.business} onChange={update} required maxLength={150}/></label></div>
            <label>Email address *<input name="email" type="email" autoComplete="email" value={form.email} onChange={update} required maxLength={254}/></label>
            <label>Interested in<select name="service" value={form.service} onChange={update}><option value="">Choose a service (optional)</option>{CHOICES.map(choice=><option key={choice}>{choice}</option>)}</select></label>
            <label>Tell us about your project *<textarea name="message" rows={5} value={form.message} onChange={update} required maxLength={4000} placeholder="Your goals, current website, or what you need help with…"/></label>
            <div hidden aria-hidden="true"><label>Leave blank<input name="botcheck" value={form.botcheck} onChange={update} tabIndex={-1} autoComplete="off"/></label></div>
            <p className="privacy-note">We use these details to respond to your enquiry. See our <a href="#privacy">privacy notice</a>.</p>
            <button className="button submit-button" type="submit" disabled={status.kind==="pending"}>{status.kind==="pending"?"Sending…":"Send enquiry"}<Arrow/></button>
            {status.kind==="pending"&&<p className="form-status" role="status">{status.message}</p>}
            {status.kind==="error"&&<p className="form-error" role="alert">{status.message} <a href={emailDraft}>Open email draft</a>.</p>}
          </>}
        </form>
      </div></section>
      <section className="privacy-section container" id="privacy"><details><summary>Privacy notice</summary><div><p>Kilburn &amp; Hurst uses the contact details, business name, service preference and message you submit to respond to your enquiry and discuss potential work. Please do not include sensitive personal information in the form.</p><p>The enquiry form uses Web3Forms to deliver messages to us. Its service may also process technical data such as IP address and browser information for delivery and spam prevention. For its processing, providers and retention details, see the <a href="https://web3forms.com/privacy">Web3Forms privacy policy</a>. You can also contact us by email instead. We do not use enquiry details for unrelated marketing without appropriate permission.</p><p>Our reason for processing these details is to respond to your request, discuss services or manage a resulting agreement. If you have a privacy question or want to request access, correction or deletion, contact <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. You may also contact the <a href="https://ico.org.uk/">Information Commissioner’s Office</a> if you have a concern about how your data is handled.</p></div></details></section>
    </main>
    <footer><div className="container footer-grid"><div><Brand/><p>Professional websites and digital systems.<br/>Built for small businesses.</p></div><div className="footer-links">{nav.map(([name,href])=><a key={href} href={href}>{name}</a>)}<a href="#privacy">Privacy</a></div><div><a href={`mailto:${EMAIL}`}>{EMAIL}</a><p>Kent &amp; London · Remote across the UK</p></div></div><div className="container footer-bottom">© {new Date().getFullYear()} Kilburn &amp; Hurst. All rights reserved.</div></footer>
  </>;
}
