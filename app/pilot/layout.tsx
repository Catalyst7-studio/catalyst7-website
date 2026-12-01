import type { Metadata } from "next"

const description =
  "Apply for a pilot place for the C7 Booking Receptionist: an AI receptionist on your practice's WhatsApp that books, moves and cancels appointments while you're with patients."

export const metadata: Metadata = {
  title: "Booking Receptionist Pilot",
  description,
  openGraph: {
    title: "Booking Receptionist Pilot | Catalyst 7",
    description,
    url: "https://catalyst7.co.za/pilot",
  },
}

export default function PilotLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
