"use client";

import { motion } from "framer-motion";
import { CheckCircle, Users, Video, Mail, Phone } from "lucide-react";

const SEAT_URL = "https://book.stripe.com/cNi4gB3RCb4Y8os6wJ4Rq05";
const HOUSEHOLD_URL = "https://book.stripe.com/00w00l5ZK7SMdIMcV74Rq06";

const options = [
  {
    name: "Single Seat",
    price: "$49",
    unit: "per person",
    detail: "One seat in a live, 60-minute virtual workshop.",
    href: SEAT_URL,
    cta: "Register for $49",
    icon: Video,
  },
  {
    name: "Household",
    price: "$69",
    unit: "two people, same home",
    detail: "Two seats for people who live together, such as two parents or two caregivers.",
    href: HOUSEHOLD_URL,
    cta: "Register for $69",
    icon: Users,
  },
];

const included = [
  "Live on video, 60 minutes, led by certified peer recovery specialists",
  "Slides and workbook pages included",
  "Choose your workshop at checkout. We confirm your session date by email.",
  "Education and skills practice, not treatment or emergency care",
  "Cancel or transfer with 72 hours' notice for a refund or credit",
];

export function FamiliesSection() {
  return (
    <section id="families" className="bg-[#0f1e35] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-[#14b8a6] text-sm font-semibold tracking-widest uppercase">For Families</span>
          <h2 className="text-4xl font-bold text-white mt-3 mb-4">
            Join a Live Virtual Workshop as a Family Member
          </h2>
          <p className="text-white/55 text-lg">
            Not connected to a treatment facility? You can join any of the 13 workshops yourself.
            Each one is a live, 60-minute session on video, held virtually.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {options.map((o, i) => (
            <motion.div
              key={o.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white/4 border border-white/10 rounded-3xl p-8 text-center flex flex-col"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#14b8a6]/15 flex items-center justify-center mx-auto mb-4">
                <o.icon className="h-6 w-6 text-[#14b8a6]" />
              </div>
              <h3 className="text-white font-bold text-xl">{o.name}</h3>
              <p className="text-white font-black text-5xl mt-3">{o.price}</p>
              <p className="text-white/50 text-sm mt-1 mb-4">{o.unit}</p>
              <p className="text-white/65 text-sm leading-relaxed mb-6 flex-1">{o.detail}</p>
              <a
                href={o.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full bg-[#14b8a6] hover:bg-[#0d9488] text-white py-3.5 text-base rounded-xl font-semibold transition-colors"
              >
                {o.cta} →
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto mt-10 bg-white/4 border border-white/8 rounded-3xl p-8"
        >
          <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-4">What to expect</p>
          <div className="space-y-3">
            {included.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[#14b8a6] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm">
            <a href="mailto:John@recoverylifecollective.com" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
              <Mail className="h-4 w-4 text-[#14b8a6]" />
              John@recoverylifecollective.com
            </a>
            <a href="tel:9144008108" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
              <Phone className="h-4 w-4 text-[#14b8a6]" />
              914-400-8108
            </a>
          </div>
          <p className="text-white/40 text-xs mt-6">
            Booking for a treatment facility? Email or call us above.
            If you or someone you love is in danger, call 911. For emotional crisis, call or text 988.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
