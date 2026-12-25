import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import { Hire, Occasions, Package, Work } from "./components/Sections.jsx";
import Enquiry from "./components/Enquiry.jsx";
import ContactBar from "./components/ContactBar.jsx";
import Logo from "./components/Logo.jsx";
import { business, occasions } from "./data.js";

// Which enquiry option each hero choice selects.
const enquiryType = {
  wedding: "Weddings",
  "baby-shower": "Baby showers",
  "kids-party": "Kids' theme parties",
  birthday: "Birthdays",
};

export default function App() {
  const [occasion, setOccasion] = useState(occasions[0]);
  const [type, setType] = useState("Weddings");
  const [picked, setPicked] = useState([]);
  const toggle = (item) =>
    setPicked((p) => (p.includes(item) ? p.filter((i) => i !== item) : [...p, item]));

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero occasion={occasion} onOccasion={(o) => { setOccasion(o); setType(enquiryType[o.id]); }} />
        <Occasions />
        <Work />
        <Hire picked={picked} onToggle={toggle} />
        <Package />
        <Enquiry type={type} onType={setType} picked={picked} onToggle={toggle} />
      </main>
      <footer>
        <div className="wrap footer-row">
          <Logo />
          <p>Event décor, planning and hire<br />Sheffield, and across the UK</p>
          <p className="footer-links">
            <a href={`tel:${business.phoneLink}`}>{business.phoneDisplay}</a>
            <a href={business.instagram} target="_blank" rel="noreferrer">{business.instagramHandle}</a>
          </p>
        </div>
      </footer>
      <ContactBar />
    </>
  );
}
