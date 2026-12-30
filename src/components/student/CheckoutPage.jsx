import React, { useState } from 'react';
import {
  ArrowRight, Award, BadgeCheck, BookOpen, ChevronDown, CirclePlay, Clock, Download, Globe,
  Home, Infinity as InfinityIcon, Info, Lock, Mail, MessagesSquare, Phone, SquarePlay, Tag, User, Zap,
} from 'lucide-react';
import thumbImage from '../../assets/checkout-med-surg-thumb.jpg';
import StudentPageShell, { Breadcrumb, CONTAINER } from './StudentPageShell';

const COURSE_PRICE = 12499;
const LIVE_PRICE = 2499;
const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

const INCLUDES = [
  [SquarePlay, '24 video lessons', 'Bite-sized modules covering med-surg fundamentals'],
  [MessagesSquare, '12 live Q&A sessions', 'Join mentor streams & ask questions in real time'],
  [Download, 'Downloadable clinical notes', 'High-yield cheat sheets for offline review'],
  [Award, 'Certificate of completion', 'Earn a shareable clinical certificate upon finishing'],
];

const REGIONS = ['India • Maharashtra', 'India • Kerala', 'India • Karnataka', 'India • Tamil Nadu', 'India • Delhi'];

const CARD = 'bg-white rounded-2xl p-4 shadow-[0_1px_2px_rgba(11,28,48,0.06)]';
const FIELD = 'block w-full h-9 rounded-full bg-[#eff4ff] pl-9 pr-4 text-[13px] leading-5 [word-spacing:1.25px] outline-none focus:ring-2 focus:ring-[#0058be]';

// Compact type scale, same as Enroll: 24 title, 18 course name, 15 heading, 13 body,
// 12 supporting and caption, 10 label.
const HEADING = 'text-[15px] leading-6 font-bold tracking-[-0.01em]';
const BODY = 'text-[13px] leading-5';
const SMALL = 'text-[12px] leading-4';
const CAPTION = 'text-[12px] leading-4';
const LABEL = 'text-[10px] leading-4 font-bold tracking-[0.04em] text-[#45464d]';
// Plus Jakarta Sans has a narrow space; this keeps small text from running together.
const WORD_GAP = '[word-spacing:1.25px]';

function Field({ label, icon: Icon, children }) {
  return (
    <label className="block">
      <span className={`block mb-1 ${LABEL}`}>{label}</span>
      <span className="relative block">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#45464d] pointer-events-none" />
        {children}
      </span>
    </label>
  );
}

export default function CheckoutPage({ nav, onBackToCourse, onPay }) {
  const [withLive, setWithLive] = useState(false);
  const [promo, setPromo] = useState('');
  const [promoMessage, setPromoMessage] = useState('');
  const total = COURSE_PRICE + (withLive ? LIVE_PRICE : 0);

  const addOns = [
    { id: false, title: 'No live sessions', text: 'Keep only the course content.', price: '₹0' },
    {
      id: true,
      title: 'Add live faculty sessions',
      badge: 'SAVE 35%',
      text: '12 instructor-led Q&A sessions, next-gen case walk-throughs & instant live answers.',
      price: `+${rupees(LIVE_PRICE)}`,
      was: '₹3,899',
    },
  ];

  return (
    <StudentPageShell activeNav="Learn" nav={nav}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-3`}>
        {/* Keep the breadcrumb on one line: the course name shortens first. */}
        <div className="[&>nav]:flex-nowrap [&_button]:shrink-0 [&_button]:whitespace-nowrap [&_button]:[word-spacing:1.25px] [&_button:nth-of-type(3)]:block [&_button:nth-of-type(3)]:shrink [&_button:nth-of-type(3)]:min-w-0 [&_button:nth-of-type(3)]:truncate">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: nav.onNavigateHome, icon: Home },
              { label: 'Courses', onClick: nav.onNavigateCourses },
              { label: 'Advanced Med-Surgical Nursing', onClick: onBackToCourse },
              { label: 'Checkout' },
            ]}
          />
        </div>
        <h1 className="mt-2 text-[22px] leading-7 md:text-[24px] md:leading-8 font-bold tracking-[-0.02em]">Checkout</h1>
        <p className="mt-0.5 text-[13px] leading-5 md:text-[14px] text-[#45464d] text-balance">Review your purchase and complete payment securely.</p>

        <form
          className="mt-3.5 grid lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] gap-4 lg:gap-5 items-start"
          onSubmit={(e) => {
            e.preventDefault();
            onPay();
          }}
        >
          <div className="space-y-4 min-w-0">
            <section className={CARD}>
              <div className="flex flex-col sm:flex-row gap-3">
                <img src={thumbImage} alt="ICU team caring for a patient" className="w-full h-40 sm:w-[124px] sm:h-[98px] rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <h2 className="text-[17px] leading-6 md:text-[18px] font-bold tracking-[-0.02em] text-balance">Advanced Med-Surgical Nursing</h2>
                  <ul className="mt-1 sm:mt-0.5 flex flex-wrap gap-x-2.5 sm:gap-x-3 gap-y-1 text-[12px] leading-5 text-[#45464d]">
                    {[[BookOpen, '24 chapters'], [Clock, '40 hours'], [InfinityIcon, 'Lifetime access']].map(([Icon, text], i) => (
                      <li key={text} className="flex items-center gap-1.5 whitespace-nowrap">
                        {i > 0 && <span aria-hidden="true" className="hidden xl:block mr-1.5 w-1 h-1 rounded-full bg-[#45464d]" />}
                        <Icon className="w-3.5 h-3.5 text-[#0058be] shrink-0" /> {text}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 flex items-center gap-2 rounded-full bg-[#f8f9ff] p-1.5 pr-3">
                    <span className="w-8 h-8 rounded-full bg-[#f59e0b] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">SC</span>
                    <span className={`${CAPTION} min-w-0`}>
                      <strong className="block font-semibold">Dr. Sarah Chen</strong>
                      <span className="font-medium text-[#45464d]">RN, MSN · Clinical educator</span>
                    </span>
                    <BadgeCheck className="ml-auto w-[18px] h-[18px] text-[#0058be] shrink-0" aria-label="Verified" />
                  </div>
                </div>
              </div>

              <div className="mt-3 rounded-xl bg-[#f8f9ff] p-3">
                <h3 className={LABEL}>COURSE INCLUDES</h3>
                <ul className="mt-1.5 grid sm:grid-cols-2 gap-x-4 gap-y-2.5 sm:gap-y-1.5">
                  {INCLUDES.map(([Icon, title, text]) => (
                    <li key={title} className="flex gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0"><Icon className="w-3.5 h-3.5 text-[#0058be]" /></span>
                      <span className={`${SMALL} min-w-0 text-[#45464d] text-balance`}>
                        <strong className="block font-semibold text-[#0b1c30]">{title}</strong>{text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <fieldset className={CARD}>
              <legend className={`float-left w-full flex items-center gap-2 ${HEADING}`}>
                <span className="w-2 h-2 rounded-full bg-[#0058be] shrink-0" /> Live sessions add-on
              </legend>
              <p className={`clear-left pt-0.5 ${BODY} text-[#45464d] text-pretty`}>
                Accelerate your clinical judgment with weekly interactive workshops, case studies, and faculty debriefs.
              </p>
              <div className="mt-2.5 space-y-2">
                {addOns.map((option) => (
                  <label
                    key={option.title}
                    className={`flex flex-wrap sm:flex-nowrap items-center gap-x-3 gap-y-1 rounded-[24px] sm:rounded-[32px] px-3 py-2 sm:pr-4 min-h-[48px] cursor-pointer focus-within:ring-2 focus-within:ring-[#0058be] ${withLive === option.id ? 'bg-[#dce9ff]' : 'bg-[#eff4ff]'}`}
                  >
                    <input
                      type="radio"
                      name="live-add-on"
                      checked={withLive === option.id}
                      onChange={() => setWithLive(option.id)}
                      className="sr-only"
                    />
                    <span className={`w-5 h-5 rounded-full bg-white shrink-0 ${withLive === option.id ? 'border-[5px] border-[#2f9bf0]' : 'border border-[#d3dcec]'}`} />
                    <span className={`${SMALL} flex-1 min-w-0 text-[#45464d]`}>
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <strong className="text-[13px] leading-5 font-semibold text-[#0b1c30]">{option.title}</strong>
                        {option.badge && <span className="px-2 rounded-full bg-[#0058be] text-white text-[10px] leading-4 font-bold whitespace-nowrap">{option.badge}</span>}
                      </span>
                      <span className="block text-pretty">{option.text}</span>
                    </span>
                    <span className={option.was ? 'basis-full pl-8 flex items-baseline gap-2 sm:basis-auto sm:pl-0 sm:block sm:text-right shrink-0' : 'text-right shrink-0'}>
                      <span className={option.id ? 'block text-[15px] leading-5 font-bold text-[#0058be]' : `${BODY} font-semibold text-[#45464d]`}>{option.price}</span>
                      {option.was && <del className={`${CAPTION} text-[#76777d]`}>{option.was}</del>}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <section className={CARD}>
              <div className="flex items-center justify-between gap-3">
                <h2 className={HEADING}>Billing details</h2>
                <span className={`${CAPTION} font-semibold text-[#45464d] whitespace-nowrap`}>Step 2 of 2</span>
              </div>
              <div className="mt-1.5 grid sm:grid-cols-2 gap-x-3 gap-y-2">
                <Field label="FULL LEGAL NAME" icon={User}><input required autoComplete="name" defaultValue="Ananya Nair" className={FIELD} /></Field>
                <Field label="RECEIPT EMAIL" icon={Mail}><input required type="email" autoComplete="email" defaultValue="ananya@example.com" className={FIELD} /></Field>
                <Field label="PHONE NUMBER" icon={Phone}><input required type="tel" autoComplete="tel" defaultValue="+91 896 455 5565" className={FIELD} /></Field>
                <Field label="COUNTRY / STATE" icon={Globe}>
                  <select className={`${FIELD} appearance-none pr-9 cursor-pointer`}>
                    {REGIONS.map((region) => <option key={region}>{region}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#45464d] pointer-events-none" />
                </Field>
              </div>
            </section>
          </div>

          <section aria-label="Order summary" className={CARD}>
            <div className="flex items-center justify-between gap-3">
              <h2 className={HEADING}>Order Summary</h2>
              <span className={`${CAPTION} text-[#45464d] whitespace-nowrap`}>{withLive ? '2 Items' : '1 Item'} Selected</span>
            </div>
            <dl className={`mt-1.5 space-y-1.5 ${BODY}`}>
              <div className="flex justify-between gap-3"><dt>Course price</dt><dd className="font-semibold">{rupees(COURSE_PRICE)}</dd></div>
              <div className="flex justify-between gap-3 text-[#45464d]">
                <dt className="flex items-center gap-1">Platform &amp; tech fee <Info className="w-3 h-3 shrink-0" /></dt>
                <dd className="font-semibold text-[#0058be] whitespace-nowrap">FREE (₹0)</dd>
              </div>
              <div className="flex justify-between gap-3 text-[#45464d]"><dt>Live sessions add-on</dt><dd className="font-semibold text-[#0b1c30]">{rupees(withLive ? LIVE_PRICE : 0)}</dd></div>
            </dl>

            <div className="mt-2.5 rounded-xl bg-[#f3f6ff] p-3">
              <label htmlFor="promo-code" className={`block ${LABEL}`}>HAVE A PROMO CODE?</label>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="relative flex-1 min-w-0">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#45464d]" />
                  <input
                    id="promo-code"
                    value={promo}
                    onChange={(e) => { setPromo(e.target.value.toUpperCase()); setPromoMessage(''); }}
                    placeholder="e.g. NURSEPASS"
                    className="block w-full h-8 rounded-full bg-white pl-8 pr-2 sm:pl-9 sm:pr-3 text-[12px] [word-spacing:1.25px] outline-none focus:ring-2 focus:ring-[#0058be]"
                  />
                </span>
                <button
                  type="button"
                  disabled={!promo.trim()}
                  onClick={() => setPromoMessage('Promo codes can’t be applied yet.')}
                  className="h-8 px-3 sm:px-4 rounded-full bg-[#dce9ff] text-[#0058be] text-[12px] font-semibold cursor-pointer disabled:cursor-not-allowed"
                >
                  Apply
                </button>
              </div>
              {promoMessage && <p role="status" className={`mt-1.5 ${CAPTION} text-[#ba1a1a]`}>{promoMessage}</p>}
            </div>

            <div className="mt-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className={HEADING}>Total due today</h3>
                <p className={`${CAPTION} text-[#45464d] text-pretty`}>Inclusive of all applicable GST &amp; educational taxes</p>
              </div>
              <p aria-live="polite" className="text-[22px] leading-7 font-bold tracking-[-0.02em] text-[#0058be] whitespace-nowrap">{rupees(total)}</p>
            </div>

            <button type="submit" className="mt-4 w-full h-10 rounded-full bg-[#0058be] hover:bg-[#004ca6] text-white text-[13px] leading-5 font-semibold [word-spacing:1.25px] whitespace-nowrap flex items-center justify-center gap-2 shadow-[0_2px_6px_rgba(0,88,190,0.3)] transition cursor-pointer">
              <Lock className="w-4 h-4" /> Pay {rupees(total)} &amp; Enroll <ArrowRight className="w-4 h-4" />
            </button>
            <p className="mt-2 text-center text-[12px] leading-[17px] text-[#45464d] text-balance">
              By purchasing, you agree to Canopedia’s <span className="text-[#0058be] whitespace-nowrap">Terms of Service</span> &amp; <span className="text-[#0058be] whitespace-nowrap">Refund Policy</span>.
            </p>

            <ul className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] leading-4 text-[#45464d] text-balance">
              {[[Award, '100% NCSBN', 'Pass Guarantee'], [CirclePlay, '7-Day Refund', 'No questions asked'], [Zap, 'Instant Access', 'Activate instantly']].map(([Icon, title, text]) => (
                <li key={title}>
                  <Icon className="mx-auto w-[18px] h-[18px] text-[#0058be]" />
                  <strong className="block mt-0.5 text-[12px] leading-5 font-semibold text-[#0b1c30]">{title}</strong>
                  {text}
                </li>
              ))}
            </ul>
          </section>
        </form>
      </main>
    </StudentPageShell>
  );
}
