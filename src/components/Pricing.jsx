import { PLANS, orderHref, WHATSAPP } from '../config.js';
import { InstagramIcon, WhatsAppIcon } from './Icons.jsx';

// A small jar drawn once per jar in the plan (two jars for the offer).
function MiniJar() {
  return (
    <svg className="mini-jar" viewBox="0 0 40 52" aria-hidden="true">
      <rect x="11" y="2" width="18" height="7" rx="2" fill="var(--j3)" />
      <path d="M12 10h16c0 3 6 4 6 9v24a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V19c0-5 6-6 6-9z" fill="#E8B04F" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="20" cy="31" rx="7" ry="10" transform="rotate(-25 20 31)" fill="#6B2F6E" />
      <path d="M20 23c2 3 2 13 0 16-2-3-2-13 0-16z" transform="rotate(-25 20 31)" fill="#B23A2B" />
    </svg>
  );
}

// "$12.5" inside an Arabic sentence would flip to "12.5$": isolate each amount left-to-right.
export function Money({ text }) {
  return text.split(/(\$[\d.]+)/).map((part, i) =>
    /^\$[\d.]+$/.test(part) ? <bdi key={i} dir="ltr">{part}</bdi> : part
  );
}

function Plan({ plan }) {
  const OrderIcon = WHATSAPP ? WhatsAppIcon : InstagramIcon;
  return (
    <article className={`plan ${plan.featured ? 'plan--featured' : ''}`} aria-labelledby={`plan-${plan.id}`}>
      {plan.badge && <span className="plan__badge">{plan.badge}</span>}
      <div className="plan__jars" aria-hidden="true">
        {Array.from({ length: plan.jars }, (_, i) => <MiniJar key={i} />)}
      </div>
      <h3 id={`plan-${plan.id}`} className="plan__title">{plan.title}</h3>
      <p className="plan__weight">{plan.kg} كغ</p>
      <p className="plan__price">
        <span className="plan__amount" dir="ltr"><small>$</small>{plan.price}</span>
        {plan.was && <s className="plan__was" dir="ltr" aria-label={`بدل ${plan.was} دولار`}>${plan.was}</s>}
      </p>
      {plan.was && <p className="plan__save">وفّر <bdi dir="ltr">${plan.was - plan.price}</bdi></p>}
      <ul className="plan__perks">
        {plan.perks.map((p) => <li key={p}><span><Money text={p} /></span></li>)}
      </ul>
      <a className={`btn ${plan.featured ? 'btn--fill' : 'btn--ghost'} plan__cta`} href={orderHref(plan)} target="_blank" rel="noopener noreferrer">
        <OrderIcon /> {plan.featured ? 'بدي العرض' : 'بدي مرطبان'}
      </a>
    </article>
  );
}

export default function Pricing() {
  return (
    <>
      <div className="plans">
        {PLANS.map((p) => <Plan key={p.id} plan={p} />)}
      </div>
      <p className="plans__note">
        الأسعار بالدولار الأميركي. {WHATSAPP ? 'اضغط على العرض اللي بدك ياه وبتفتح محادثة واتساب جاهزة.' : 'اضغط على العرض اللي بدك ياه وراسلنا على إنستغرام.'}
      </p>
    </>
  );
}
