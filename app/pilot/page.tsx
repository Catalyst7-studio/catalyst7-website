"use client"

import Link from "next/link"
import { useActionState } from "react"
import { sendPilotApplication, type PilotState } from "./actions"

const initial: PilotState = { status: "idle" }

const field =
  "bg-[#1A1A1A] border border-[#333333] text-[#EDE5D0] px-4 py-3 w-full focus:outline-none focus:border-[#CC1414] placeholder:text-[#999999]"
const label = "text-[#999999] text-xs uppercase tracking-widest mb-2 block"
const heading = "text-[#EDE5D0] font-bold font-[family-name:var(--font-space-grotesk)]"

const features = [
  ["Answers on WhatsApp", "Replies to booking messages day and night, in plain language."],
  ["Checks your real calendar", "Confirms a time only once the system has checked it's free."],
  ["Books, moves, cancels", "Handles the whole booking change, then updates your calendar."],
  ["Sends reminders", "Patients get a reminder before their appointment."],
  ["Keeps you in the loop", "You get an alert for each booking and a daily schedule."],
  ["Leaves clinical questions to you", "It handles admin only. Anything clinical goes to the practitioner."],
]

const steps = [
  ["Apply", "Tell us about your practice and how bookings reach you today."],
  ["A 20-minute call", "We walk through your services, hours and booking rules, and agree the pilot terms, including cost, before anything is set up."],
  ["Set up and run", "We connect it to your WhatsApp and calendar, you watch it work, and we adjust it with you."],
]

const channels = ["WhatsApp", "Phone calls", "Online booking", "Walk-ins or front desk"]

const chat: [string, boolean][] = [
  ["Hi, can I book a follow-up on Monday at 11?", false],
  ["Monday 11:00 is open. Can I have your full name?", true],
  ["Thabo Mokoena", false],
  ["Booked. Follow-up, Mon 11:00. You'll get a reminder the day before.", true],
]

export default function Pilot() {
  const [state, action, pending] = useActionState(sendPilotApplication, initial)

  return (
    <>
      {/* Hero */}
      <section className="py-24 md:py-32 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-[#999999] text-xs uppercase tracking-widest mb-8">
            <Link href="/" className="hover:text-[#EDE5D0] transition-colors">HOME</Link>{" "}
            / <Link href="/technology" className="hover:text-[#EDE5D0] transition-colors">TECHNOLOGY</Link> / PILOT
          </p>
          <h1 className={`${heading} text-5xl md:text-6xl mb-6`}>
            Your practice, answering while you work.
          </h1>
          <p className="text-[#999999] text-xl max-w-xl mb-10">
            An AI receptionist on your practice&apos;s WhatsApp. It answers booking messages, checks your real
            calendar, and books, moves and cancels appointments while you&apos;re with patients. We&apos;re opening
            a small number of pilot places for practices.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#apply" className="bg-[#CC1414] text-white px-8 py-3 font-medium hover:bg-red-700 transition-colors">
              Apply for a pilot place
            </a>
            <span className="text-[#999999] text-sm">Two minutes. No obligation.</span>
          </div>
        </div>

        <div aria-label="Illustration of a WhatsApp booking conversation" className="flex flex-col items-center">
          <div className="w-full max-w-[330px] border-2 border-[#EDE5D0] rounded-[40px] px-4 pt-5 pb-6 bg-[#111111]">
            <div className="w-24 h-3 rounded-full bg-[#EDE5D0]/40 mx-auto mb-4" />
            <div className="flex items-center gap-3 border-b border-[#333333] pb-3 mb-3 px-1">
              <div className="w-9 h-9 rounded-full bg-[#CC1414] grid place-items-center text-white font-bold">P</div>
              <div className="text-sm leading-tight text-[#EDE5D0]">
                Your practice<br /><span className="text-[#999999] text-xs">Booking assistant</span>
              </div>
            </div>
            {chat.map(([t, us], i) => (
              <p
                key={i}
                className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm my-2 ${
                  us ? "ml-auto bg-[#EDE5D0] text-[#111111] rounded-br-md" : "border border-[#333333] text-[#EDE5D0]"
                }`}
              >
                {t}
              </p>
            ))}
          </div>
          <div className="-mt-6 ml-24 relative w-full max-w-[240px] shadow-2xl bg-[#1A1A1A] border border-[#333333] border-l-4 border-l-[#CC1414] px-4 py-3 text-sm text-[#EDE5D0]">
            <span className="block text-[#999999] text-xs">To the practitioner</span>
            New booking: Thabo Mokoena, follow-up, Mon 11:00
          </div>
          <p className="text-[#999999] text-xs mt-4">Illustration with a fictional patient.</p>
        </div>
      </section>

      {/* What it does */}
      <section className="py-24 px-6 border-y border-[#333333] bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <h2 className={`${heading} text-3xl md:text-4xl mb-12`}>What it does</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {features.map(([h, p]) => (
              <div key={h} className="border-t-2 border-[#EDE5D0] pt-4">
                <h3 className="text-[#EDE5D0] text-lg font-semibold mb-2">{h}</h3>
                <p className="text-[#999999]">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the pilot works */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className={`${heading} text-3xl md:text-4xl mb-12`}>How the pilot works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map(([h, p], i) => (
            <div key={h} className="flex gap-5">
              <span className="text-[#CC1414] text-4xl font-bold font-[family-name:var(--font-space-grotesk)] leading-none">{i + 1}</span>
              <div>
                <h3 className="text-[#EDE5D0] text-lg font-semibold mb-2">{h}</h3>
                <p className="text-[#999999]">{p}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Who it's for / what we ask */}
      <section className="py-24 px-6 border-y border-[#333333] bg-[#111111]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className={`${heading} text-3xl mb-6`}>Who it&apos;s for</h2>
            <ul className="text-[#EDE5D0] divide-y divide-[#333333]">
              <li className="py-3">Practices where bookings arrive on WhatsApp or by phone</li>
              <li className="py-3">Physiotherapists, biokineticists, dentists, occupational therapists, dietitians and similar practitioners</li>
              <li className="py-3">Practitioners who miss messages because they&apos;re with patients</li>
            </ul>
          </div>
          <div>
            <h2 className={`${heading} text-3xl mb-6`}>What we ask of you</h2>
            <ul className="text-[#EDE5D0] divide-y divide-[#333333]">
              <li className="py-3">Your booking rules: services, durations, hours</li>
              <li className="py-3">One contact person at the practice</li>
              <li className="py-3">Honest feedback while it runs</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="py-24 px-6 max-w-2xl mx-auto scroll-mt-24">
        <h2 className={`${heading} text-3xl md:text-4xl mb-4`}>Apply for a pilot place</h2>
        {state.status === "success" ? (
          <div className="space-y-4 mt-10">
            <div className="w-8 h-1 bg-[#CC1414]" />
            <h3 className={`${heading} text-3xl`}>Application received.</h3>
            <p className="text-[#999999] text-lg">We&apos;ll be in touch within 2 working days to set up a call.</p>
          </div>
        ) : (
          <form action={action} className="space-y-6 mt-10">
            {state.status === "error" && (
              <p role="alert" className="text-[#CC1414] text-sm border border-[#CC1414] px-4 py-3">{state.message}</p>
            )}
            <div><label htmlFor="practice" className={label}>Practice name</label>
              <input id="practice" name="practice" type="text" autoComplete="organization" required className={field} /></div>
            <div><label htmlFor="name" className={label}>Your name</label>
              <input id="name" name="name" type="text" autoComplete="name" required className={field} /></div>
            <div><label htmlFor="profession" className={label}>Profession</label>
              <select id="profession" name="profession" defaultValue="" required className={field}>
                <option value="" disabled>Choose one...</option>
                {["Physiotherapy", "Biokinetics", "Dentistry", "Occupational therapy", "Dietetics", "Other"].map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select></div>
            <div><label htmlFor="town" className={label}>Town or suburb</label>
              <input id="town" name="town" type="text" autoComplete="address-level2" required className={field} /></div>
            <fieldset>
              <legend className={label}>How bookings reach you today (choose all that apply)</legend>
              <div className="flex flex-wrap gap-3">
                {channels.map((c) => (
                  <label key={c} className="flex items-center gap-2 border border-[#333333] px-4 min-h-11 text-[#EDE5D0] cursor-pointer">
                    <input type="checkbox" name="channels" value={c} className="w-4 h-4 accent-[#CC1414]" /> {c}
                  </label>
                ))}
              </div>
            </fieldset>
            <div><label htmlFor="volume" className={label}>Booking messages and calls a week (roughly)</label>
              <select id="volume" name="volume" defaultValue="" required className={field}>
                <option value="" disabled>Choose one...</option>
                {["Under 20", "20 to 50", "50 to 100", "Over 100"].map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select></div>
            <div><label htmlFor="email" className={label}>Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required className={field} /></div>
            <div><label htmlFor="phone" className={label}>Phone (optional)</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} /></div>
            <div><label htmlFor="notes" className={label}>Anything else (optional)</label>
              <textarea id="notes" name="notes" rows={4} placeholder="For example: we lose most bookings after hours." className={`${field} resize-none`} /></div>
            <label className="flex gap-3 items-start text-[#999999] text-sm">
              <input type="checkbox" name="consent" value="yes" required className="w-5 h-5 mt-0.5 accent-[#CC1414] flex-none" />
              I agree that Catalyst 7 (Pty) Ltd may use these details to contact me about the pilot, and for nothing else.
            </label>
            <button type="submit" disabled={pending}
              className="bg-[#CC1414] text-white px-8 py-3 font-medium w-full hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {pending ? "Sending..." : "Send application"}
            </button>
          </form>
        )}
      </section>

      {/* Privacy and who we are */}
      <section className="py-24 px-6 border-t border-[#333333] bg-[#111111]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className={`${heading} text-2xl mb-4`}>Your details</h2>
            <p className="text-[#999999]">
              We use what you send only to contact you about the pilot. Before any setup, we sign a POPIA operator
              agreement with your practice, and your WhatsApp and booking accounts stay in your name. The receptionist
              is built to keep clinical details out of the chat and never diagnoses.
            </p>
          </div>
          <div>
            <h2 className={`${heading} text-2xl mb-4`}>Who we are</h2>
            <p className="text-[#999999] mb-4">
              Catalyst 7 (Pty) Ltd is a creative-tech studio in Pretoria. We document this build in public on YouTube
              in the C7 Build Log.
            </p>
            <p className="text-[#999999]">
              Questions: Somila Sogaxa,{" "}
              <a href="mailto:catalyst7@catalyst7.co.za" className="text-[#EDE5D0] hover:text-[#CC1414]">catalyst7@catalyst7.co.za</a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
