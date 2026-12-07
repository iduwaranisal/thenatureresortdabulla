import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How The Nature Resort handles the information you share when you enquire or book.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      updated="December 2026"
      intro="We are a small family-run resort, not a data company. This page explains, in plain language, what we do with the details you share with us."
      sections={[
        {
          heading: "Who we are",
          body: [
            "The Nature Resort, Aluthwaththa, 21100 Dambulla, Sri Lanka. You can reach us at stay@thenatureresort.lk or +94 66 228 4870.",
          ],
        },
        {
          heading: "What we collect",
          body: [
            "When you send an enquiry or booking request, we collect your name, email address, phone number, dates, guest numbers and any notes you choose to share, such as dietary requirements or arrival times.",
            "We do not process card payments through this website. Payment is arranged at the property on selected rates, or through the platform you booked with.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "We use your details to reply to your enquiry, confirm availability, prepare your room and make your stay comfortable. We may contact you about your reservation by email, phone or WhatsApp.",
            "We do not sell your information, and we do not add you to marketing lists unless you specifically ask to receive our newsletter.",
          ],
        },
        {
          heading: "Third-party services",
          body: [
            "Our site links to Booking.com and Google Maps. If you follow those links, their own privacy policies apply. Embedded maps are provided by Google and may set cookies according to Google's policy.",
            "This website does not run advertising trackers or third-party analytics profiles.",
          ],
        },
        {
          heading: "How long we keep it",
          body: [
            "Enquiry details are kept only as long as needed to answer your question and, where a booking follows, to meet our accounting and legal obligations in Sri Lanka.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            "You can ask us to access, correct or delete the personal information we hold about you by writing to stay@thenatureresort.lk. We will respond within a reasonable time.",
          ],
        },
        {
          heading: "Photography",
          body: [
            "Resort photographs are the property of The Nature Resort. Destination photographs are used under the licences noted in the site footer: Sigiriya and Minneriya (CC0), and the Dambulla Cave Temple photograph © Pierre André Leclercq (CC BY 4.0, Wikimedia Commons).",
          ],
        },
      ]}
    />
  );
}
