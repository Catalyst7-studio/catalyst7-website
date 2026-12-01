"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export type PilotState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string }

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")

export async function sendPilotApplication(
  _prev: PilotState,
  formData: FormData
): Promise<PilotState> {
  const get = (k: string) => formData.get(k)?.toString().trim() ?? ""
  const practice = get("practice")
  const name = get("name")
  const profession = get("profession")
  const town = get("town")
  const volume = get("volume")
  const email = get("email")
  const phone = get("phone")
  const notes = get("notes")
  const consent = get("consent")
  const channels = formData
    .getAll("channels")
    .map((c) => c.toString().trim())
    .filter(Boolean)

  if (!practice || !name || !profession || !town || !volume || !email) {
    return { status: "error", message: "Please fill in every field except the optional ones." }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Please enter a valid email address." }
  }
  if (channels.length === 0) {
    return { status: "error", message: "Please choose how bookings reach you today." }
  }
  if (consent !== "yes") {
    return { status: "error", message: "Please tick the consent box so we can contact you." }
  }

  const rows: [string, string][] = [
    ["Practice", practice],
    ["Name", name],
    ["Profession", profession],
    ["Town or suburb", town],
    ["Bookings arrive by", channels.join(", ")],
    ["Booking messages and calls a week", volume],
    ["Email", email],
    ["Phone", phone || "Not given"],
    ["Notes", notes || "None"],
    ["Consent", "Agreed to be contacted about the pilot only"],
  ]

  try {
    await resend.emails.send({
      from: "Catalyst 7 Website <catalyst7@catalyst7.co.za>",
      to: ["catalyst7@catalyst7.co.za", "hanzo@catalyst7.co.za"],
      replyTo: email,
      subject: `Pilot application: ${practice}`,
      html: `
        <h2>Booking Receptionist pilot application</h2>
        ${rows
          .map(
            ([k, v]) =>
              `<p><strong>${esc(k)}:</strong> ${esc(v).replace(/\n/g, "<br />")}</p>`
          )
          .join("")}
        <hr />
        <p>Source: catalyst7.co.za/pilot. Log this lead in HQ today.</p>
      `,
    })
    return { status: "success" }
  } catch {
    return {
      status: "error",
      message: "Something went wrong. Please email catalyst7@catalyst7.co.za directly.",
    }
  }
}
