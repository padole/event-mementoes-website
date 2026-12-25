import { useEffect, useState } from "react";
import { business, whatsappLink } from "../data.js";

// Phone-only bar. It steps aside at the hero and the enquiry form, which have their own buttons.
export default function ContactBar() {
  const [covered, setCovered] = useState(true);

  useEffect(() => {
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setCovered(visible.size > 0);
    }, { rootMargin: "-72px 0px -20% 0px" });
    document.querySelectorAll(".hero, #enquire, footer").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`contact-bar ${covered ? "away" : ""}`} inert={covered}>
      <a className="btn btn-outline" href={`tel:${business.phoneLink}`}>Call</a>
      <a
        className="btn btn-violet"
        href={whatsappLink("Hello Events Mementoes, I'd like to ask about an event.")}
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp
      </a>
    </div>
  );
}
