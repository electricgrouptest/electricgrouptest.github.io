import React from 'react';
import './site-footer.css';

function Roll({children}){return <span className="eg-text-roll"><span>{children}</span><span aria-hidden="true">{children}</span></span>;}
export default function SiteFooter(){
 const base=import.meta.env.BASE_URL;
 const top=e=>{e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
 return <footer className="eg-site-footer" aria-label="Electric Group company information">
  <svg className="eg-footer-field" viewBox="0 0 1400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
   <defs><linearGradient id="eg-footer-wire"><stop stopColor="#fff" stopOpacity="0"/><stop offset=".72" stopColor="#dce2e8" stopOpacity=".22"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient></defs>
   {Array.from({length:28},(_,i)=><path key={i} d={`M-80 ${120+i*7} C 350 ${-20+i*9}, 570 ${330+i*5}, 920 ${100+i*7} S 1250 ${-40+i*9}, 1480 ${130+i*8}`} fill="none" stroke="url(#eg-footer-wire)" strokeWidth=".7"/>)}
   <path className="eg-footer-spark" d="M750 190 L820 168 840 174 890 132 912 139 960 102 1000 110 1050 72" fill="none" stroke="#e5efff" strokeWidth="1"/>
  </svg>
  <div className="eg-footer-flag" aria-hidden="true" style={{'--eg-mark':`url("${base}eg/mark.png")`}}><div className="eg-footer-flag-mark"/></div>
  <div className="eg-footer-content">
   <div className="eg-footer-main"><div><div className="eg-footer-kicker">ELECTRIC GROUP LTD. / EST. 2004</div><p>Electrical · Communications · Controls</p></div><div className="eg-footer-location">
    <div className="eg-footer-mini-map"><iframe title="Map of Markham, Ontario" src="https://maps.google.com/maps?q=166%20Torbay%20Road%2C%20Markham%2C%20Ontario%2C%20Canada&z=11&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
    <div className="eg-footer-location-details"><span className="eg-footer-location-label">OFFICE LOCATION</span><a href="https://www.google.com/maps/search/?api=1&amp;query=166%20Torbay%20Road%2C%20Markham%2C%20Ontario%2C%20Canada" target="_blank" rel="noopener noreferrer">166 Torbay Road, Markham ↗</a><span className="eg-footer-location-label eg-footer-licence">ECRA / ESA LICENCE</span><span>7003402</span></div>
   </div><a className="eg-footer-cta" href="https://www.electricgroup.ca/contactus.html">Let's connect <span aria-hidden="true">↗</span></a></div>
   <div className="eg-footer-bottom"><div className="eg-footer-copyright"><span>All rights reserved.</span><span>© {new Date().getFullYear()} Electric Group Ltd.</span><span>© Jsolutions</span></div><nav aria-label="Footer navigation"><a href="https://www.electricgroup.ca/contactus.html"><Roll>Contact</Roll></a><a href={`${base}terms-of-service.html`}><Roll>Legal</Roll></a><a href={`${base}privacy-policy.html`}><Roll>Privacy</Roll></a></nav><a className="eg-footer-back-top" href="#eg-top" onClick={top}><Roll>Back to top ↑</Roll></a></div>
  </div>
 </footer>;
}
