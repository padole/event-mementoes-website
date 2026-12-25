import { useState } from "react";
import { business, services, whatsappLink } from "../data.js";

const options = [...services.map(([n]) => n), "Hire only", "Something else"];
const today = () => new Date().toLocaleDateString("en-CA");
const niceDate = (d) =>
  new Date(`${d}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function Enquiry({ type, onType, picked, onToggle }) {
  const [error, setError] = useState("");
  const [link, setLink] = useState("");

  function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const name = f.name.trim();
    if (!name) {
      setError("Please add your name so we know who we're talking to.");
      e.currentTarget.elements.name.focus();
      return;
    }
    setError("");
    const lines = [
      `Hello Events Mementoes, I'm ${name}.`,
      `Occasion: ${type}`,
      f.date && `Date: ${niceDate(f.date)}`,
      f.guests && `Guests: ${f.guests}`,
      f.place.trim() && `Town or venue: ${f.place.trim()}`,
      picked.length > 0 && `To hire: ${picked.join(", ")}`,
      f.notes.trim() && `Details: ${f.notes.trim()}`,
    ].filter(Boolean);
    const url = whatsappLink(lines.join("\n"));
    setLink(url);
    window.open(url, "_blank", "noopener");
  }

  return (
    <section className="section wrap enquiry" id="enquire">
      <div>
        <h2>Tell us about your day</h2>
        <p>Your answers open as a WhatsApp message to us. Nothing is sent until you press send there.</p>
        <p>
          Prefer to talk?<br />
          <a className="big-phone" href={`tel:${business.phoneLink}`}>{business.phoneDisplay}</a>
        </p>
      </div>
      <form onSubmit={submit} noValidate>
        <label>
          Your name
          <input name="name" autoComplete="name" aria-invalid={!!error} aria-describedby="name-error" />
          <span id="name-error" className="error" role="alert">{error}</span>
        </label>
        <label>
          Occasion
          <select value={type} onChange={(e) => onType(e.target.value)}>
            {options.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label>Date<input type="date" name="date" min={today()} /></label>
        <label>Number of guests<input type="number" name="guests" min="1" inputMode="numeric" /></label>
        <label className="wide">Town or venue<input name="place" /></label>
        {picked.length > 0 && (
          <div className="wide picked">
            <span>Items to hire</span>
            <div className="chips">
              {picked.map((i) => (
                <button key={i} type="button" aria-label={`Remove ${i}`} onClick={() => onToggle(i)}>
                  {i} <span aria-hidden="true">×</span>
                </button>
              ))}
            </div>
          </div>
        )}
        <label className="wide">Colours, theme or anything else<textarea name="notes" rows="4" /></label>
        <div className="wide">
          <button className="btn btn-violet" type="submit">Continue in WhatsApp</button>
          <p className="after" aria-live="polite">
            {link && <>WhatsApp didn't open? <a href={link} target="_blank" rel="noreferrer">Open your message</a>.</>}
          </p>
        </div>
      </form>
    </section>
  );
}
