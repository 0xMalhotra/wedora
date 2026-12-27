import Link from "next/link";
import { Check, MessageCircle, Plus } from "lucide-react";
import { CONTACT_WHATSAPP } from "@/lib/constants";
import { getActiveTemplates } from "@/templates/registry";
import { StartingPrice } from "./StartingPrice";

export function Facts() {
  return (
    <div className="st-facts">
      <ul className="st-wrap">
        {["See it with your names before paying", "Online the moment you pay", "Fix a mistake any time, same link", "UPI, card and net banking"].map((t) => <li key={t}><Check aria-hidden />{t}</li>)}
      </ul>
    </div>
  );
}

export function Arrives() {
  return (
    <section className="st-sec st-arrive">
      <div className="st-wrap">
        <div className="st-chat" role="img" aria-label="A WhatsApp message with a wedding invitation link that shows the couple's names, date and city">
          <div className="msg">
            <div className="card">
              <div className="pic"><small>Wedding Invitation</small><span>Ashish<br />&amp;<br />Priya</span></div>
              <p><b>Ashish &amp; Priya - Wedding Invitation</b>You are invited to the wedding of Priya and Ashish.</p>
            </div>
            <p className="txt">With joy in our hearts, we invite you to our wedding.<br /><a>wedora/priya-weds-ashish</a></p>
          </div>
          <div className="in">We&apos;ll be there! 🎉</div>
        </div>
        <div>
          <h2 className="st-h2">One link, everything a guest asks for</h2>
          <ul className="st-list">
            {[["Every function", "with its own date, time, venue and dress code"], ["Directions", "that open in Google Maps"], ["RSVP", "that comes straight to your WhatsApp"], ["Your photos and your song", "added from your phone"], ["A countdown", "to the wedding day"]].map(([b, t]) => <li key={b}><Check aria-hidden /><span><b>{b}</b> {t}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className="st-sec" id="how">
      <div className="st-wrap">
        <h2>Three steps, all from your phone</h2>
        <ol className="st-steps">
          <li><h3>Pick a design and type your names</h3><p>You see your own invitation change as you type, not a sample.</p></li>
          <li><h3>Add your functions and photos</h3><p>Send a free preview to your partner or parents before you decide.</p></li>
          <li><h3>Pay, and share your link</h3><p>It goes online at once, with your names in the address. You can still correct details afterwards.</p></li>
        </ol>
      </div>
    </section>
  );
}

const INCLUDED = ["Up to 10 functions", "Couple photos and a gallery", "Your own song", "Google Maps directions", "RSVP on WhatsApp", "Wedding countdown", "A link with your names", "Changes any time, free"];

export function PriceBox() {
  const prices = getActiveTemplates().map((t) => t.price);
  return (
    <section className="st-sec" id="pricing">
      <div className="st-wrap">
        <h2>Pay once, everything included</h2>
        <p className="st-lead">The price is on every design. There is nothing to add later and no monthly fee.</p>
        <div className="st-pricebox">
          <div>
            <StartingPrice lowest={Math.min(...prices)} highest={Math.max(...prices)} />
            <Link href="/templates" className="st-btn mt-6">See all designs</Link>
          </div>
          <ul>{INCLUDED.map((t) => <li key={t}><Check aria-hidden />{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

const QUESTIONS: [string, string][] = [
  ["Can I see it before I pay?", "Yes. Choose a design and type your details. Names, functions, photos and your song all appear in the invitation as you add them. You can also send a free preview link to your family."],
  ["How do I get my invitation?", "It goes online the moment your payment goes through, and you get a link with your names in it. Send that link on WhatsApp from the same screen."],
  ["Can I change something after paying?", "Yes, as often as you need. Open My orders, press Edit and save. Guests see the change right away and the link stays the same."],
  ["Do my guests need an app?", "No. The link opens in any phone's browser, like a normal website."],
  ["Who can see our invitation?", "Anyone who has the link. We ask search engines not to list it, so it is only found by people you share it with."],
  ["Can I get a refund?", "Invitations are personalised, so we don't normally refund them. That is why you can see the whole thing with your own details before paying. The refund page explains the exceptions."],
];

export function Questions() {
  return (
    <section className="st-sec" id="faq">
      <div className="st-wrap st-help">
        <div>
          <h2 className="st-h2">Questions</h2>
          <p className="st-lead">Not sure which design suits your wedding? Ask us on WhatsApp.</p>
          <a className="st-btn line mt-6" href={`https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent("Hi Wedora, I have a question about a wedding invitation.")}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden /> Message us</a>
        </div>
        <div className="st-faq" style={{ marginTop: 0 }}>
          {QUESTIONS.map(([q, a]) => <details key={q}><summary>{q}<Plus size={22} aria-hidden /></summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
  );
}
