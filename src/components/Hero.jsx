import GreekKey from "./GreekKey.jsx";
import PlaceSetting from "./PlaceSetting.jsx";
import { occasions, whatsappLink } from "../data.js";

export default function Hero({ occasion, onOccasion }) {
  return (
    <section
      className="hero"
      id="top"
      style={{ "--cloth": occasion.cloth, "--cloth-dark": occasion.clothDark, "--napkin": occasion.napkin }}
    >
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Creating beautiful memories, one event at a time</h1>
          <p>
            Event décor, planning and party hire from Sheffield, for celebrations across the UK.
          </p>
          <div className="actions">
            <a className="btn btn-gold" href="#enquire">Plan my event</a>
            <a
              className="btn btn-line"
              href={whatsappLink("Hello Events Mementoes, I'd like to ask about an event.")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="hero-table">
          <img key={occasion.id} src={occasion.photo} alt={occasion.alt} fetchPriority="high" />
          <PlaceSetting card={occasion.card} />
        </div>

        <fieldset className="cloths">
          <legend>What are you celebrating?</legend>
          {occasions.map((o) => (
            <label key={o.id}>
              <input
                type="radio"
                name="hero-occasion"
                checked={o.id === occasion.id}
                onChange={() => onOccasion(o)}
              />
              <span className="swatch" style={{ background: o.cloth }} />
              <span>{o.label}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <GreekKey />
    </section>
  );
}
