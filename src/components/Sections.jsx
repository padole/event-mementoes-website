import GreekKey from "./GreekKey.jsx";
import { business, gallery, hireGroups, offer, offerIsLive, services, whatsappLink } from "../data.js";

export function Occasions() {
  return (
    <section className="section wrap occasions" id="occasions">
      <div className="occasions-intro">
        <h2>Tell us the occasion. We'll dress the room.</h2>
        <p>
          Classy, colourful or somewhere in between: you bring the idea, we bring the décor, set it up and
          make it yours.
        </p>
        <div className="naija">
          <h3>Nigerian style, wherever you are in the UK</h3>
          <p>
            Planning an owambe, a traditional wedding or a naming ceremony? We bring the colour and the
            grandeur of a Nigerian party to your venue here.
          </p>
        </div>
      </div>
      <dl className="service-list">
        {services.map(([name, text]) => (
          <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
        ))}
      </dl>
    </section>
  );
}

export function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap work-head">
        <h2>Tables and rooms we've dressed</h2>
        <a className="text-link" href={business.instagram} target="_blank" rel="noreferrer">
          More on Instagram
        </a>
      </div>
      <ul className="gallery" tabIndex={0} aria-label="Photos of our work, scrolls sideways">
        {gallery.map((g) => (
          <li key={g.src}>
            <figure>
              <img src={g.src} alt={g.alt} loading="lazy" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Hire({ picked, onToggle }) {
  return (
    <section className="section wrap" id="hire">
      <div className="hire-head">
        <h2>Doing it yourself? Hire the pieces.</h2>
        <p>Tap what you need and we'll add it to your enquiry. We'll reply with prices and availability.</p>
      </div>
      <div className="hire-groups">
        {hireGroups.map((group) => (
          <div key={group.title} role="group" aria-label={group.title}>
            <h3>{group.title}</h3>
            <div className="chips">
              {group.items.map((item) => (
                <button key={item} type="button" aria-pressed={picked.includes(item)} onClick={() => onToggle(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="hire-status" aria-live="polite">
        {picked.length > 0 && (
          <a className="btn btn-violet" href="#enquire">
            Enquire about {picked.length} {picked.length === 1 ? "item" : "items"}
          </a>
        )}
      </p>
    </section>
  );
}

export function Package() {
  const live = offerIsLive();
  const message = live
    ? `Hello Events Mementoes, I'd like to book the ${offer.price} package for 20 guests.`
    : "Hello Events Mementoes, how much is the package for 20 guests?";
  return (
    <section className="package" id="package">
      <GreekKey />
      <div className="wrap package-grid">
        <div>
          <h2>A complete setup for 20 guests</h2>
          {live ? (
            <p className="price"><strong>{offer.price}</strong> November to December offer, limited availability</p>
          ) : (
            <p className="price">Message us for the current price.</p>
          )}
          <a className="btn btn-gold" href={whatsappLink(message)} target="_blank" rel="noreferrer">
            {live ? "Book now" : "Ask for the price"}
          </a>
        </div>
        <ul>{offer.includes.map((i) => <li key={i}>{i}</li>)}</ul>
      </div>
    </section>
  );
}
