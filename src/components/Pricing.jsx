import { PLANS, orderHref, WHATSAPP } from '../config.js';
import { InstagramIcon, WhatsAppIcon } from './Icons.jsx';

// "$12.5" inside an Arabic sentence would flip to "12.5$": isolate each amount left-to-right.
export function Money({ text }) {
  return text.split(/(\$[\d.]+)/).map((part, i) =>
    /^\$[\d.]+$/.test(part) ? <bdi key={i} dir="ltr">{part}</bdi> : part
  );
}

// The two choices, side by side even on a phone: what you get, the price, one button.
function Plan({ plan }) {
  const OrderIcon = WHATSAPP ? WhatsAppIcon : InstagramIcon;
  return (
    <article className={`plan ${plan.featured ? 'plan--featured' : ''}`} aria-labelledby={`plan-${plan.id}`}>
      {plan.badge && <span className="plan__badge">{plan.badge}</span>}
      <div className="plan__jars" aria-hidden="true">
        {Array.from({ length: plan.jars }, (_, i) => <img key={i} src="/jar-300.webp" alt="" width="300" height="587" loading="lazy" />)}
      </div>
      <h3 id={`plan-${plan.id}`} className="plan__title">{plan.title}</h3>
      <p className="plan__weight">{plan.weight}</p>
      <p className="plan__price">
        <span className="plan__amount" dir="ltr"><small>$</small>{plan.price}</span>
        {plan.was && <s className="plan__was" dir="ltr" aria-label={`بدل ${plan.was} دولار`}>${plan.was}</s>}
      </p>
      <p className="plan__note">{plan.was ? <>وفّر <bdi dir="ltr">${plan.was - plan.price}</bdi></> : <Money text={plan.note} />}</p>
      <a className={`btn ${plan.featured ? 'btn--fill' : 'btn--ghost'} plan__cta`} href={orderHref(plan)} target="_blank" rel="noopener noreferrer">
        <OrderIcon /> اطلب
      </a>
    </article>
  );
}

export default function Pricing() {
  return (
    <div className="plans">
      {PLANS.map((p) => <Plan key={p.id} plan={p} />)}
    </div>
  );
}
