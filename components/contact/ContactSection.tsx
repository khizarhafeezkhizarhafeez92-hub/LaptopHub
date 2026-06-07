"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Phone, Send, User } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const CONTACT_INFO = {
  email: "hello@laptophub.com",
  phone: "+92 321 510 6199",
  address: "Shop No 88, Feroz Center, Fazal-e-Haq Road, Blue Area, Islamabad, Pakistan",
  mapQuery: "Feroz Center Blue Area Islamabad Pakistan",
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [completed, setCompleted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setCompleted(true);
    }, 900);
  }

  function handleReset() {
    setForm(INITIAL);
    setCompleted(false);
  }

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(CONTACT_INFO.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="relative bg-mix-section border-t border-[#34d399]/30 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Contact form */}
          <AnimateOnScroll>
            <div className="rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Send Us a Message
              </h2>
              <p className="text-white/55 text-sm mb-6">
                Fill in your email, phone, and address — we&apos;ll get back to you shortly.
              </p>

              <AnimatePresence mode="wait">
                {completed ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#34d399] to-[#06b6d4] flex items-center justify-center shadow-lg shadow-[#34d399]/30">
                      <CheckCircle2 className="w-8 h-8 text-white" strokeWidth={2.5} />
                    </div>
                    <h3 className="text-[#34d399] text-lg font-bold mb-2">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-white/65 text-sm mb-6 leading-relaxed">
                      Thank you for contacting LaptopHUB. We received your details and will
                      respond at <strong className="text-white">{form.email}</strong> or{" "}
                      <strong className="text-white">{form.phone}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-full text-sm font-semibold btn-primary text-white border-none cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <Field
                      id="name"
                      label="Full Name"
                      icon={<User className="w-4 h-4" />}
                      value={form.name}
                      onChange={(v) => update("name", v)}
                      placeholder="Your name"
                      required
                    />
                    <Field
                      id="email"
                      label="Email"
                      type="email"
                      icon={<Mail className="w-4 h-4" />}
                      value={form.email}
                      onChange={(v) => update("email", v)}
                      placeholder="you@email.com"
                      required
                    />
                    <Field
                      id="phone"
                      label="Phone"
                      type="tel"
                      icon={<Phone className="w-4 h-4" />}
                      value={form.phone}
                      onChange={(v) => update("phone", v)}
                      placeholder="+92 300 000 0000"
                      required
                    />
                    <Field
                      id="address"
                      label="Address"
                      icon={<MapPin className="w-4 h-4" />}
                      value={form.address}
                      onChange={(v) => update("address", v)}
                      placeholder="Your full address"
                      required
                      multiline
                    />
                    <Field
                      id="message"
                      label="Message (Optional)"
                      value={form.message}
                      onChange={(v) => update("message", v)}
                      placeholder="How can we help you?"
                      multiline
                    />
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3.5 rounded-xl text-sm font-bold uppercase tracking-wide border-none cursor-pointer btn-primary text-white flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {submitting ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Contact
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </AnimateOnScroll>

          {/* Info + Map */}
          <div className="space-y-6">
            <AnimateOnScroll delay={100}>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                <InfoCard
                  icon={<Mail className="w-5 h-5" />}
                  label="Email"
                  value={CONTACT_INFO.email}
                  href={`mailto:${CONTACT_INFO.email}`}
                />
                <InfoCard
                  icon={<Phone className="w-5 h-5" />}
                  label="Phone"
                  value={CONTACT_INFO.phone}
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                />
                <InfoCard
                  icon={<MapPin className="w-5 h-5" />}
                  label="Address"
                  value={CONTACT_INFO.address}
                />
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={200}>
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-white/10 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#34d399]" />
                  <h3 className="text-white font-semibold text-sm">Find Us on the Map</h3>
                </div>
                <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] bg-[#0c1445]">
                  <iframe
                    title="LaptopHUB location map"
                    src={mapSrc}
                    className="absolute inset-0 w-full h-full border-0 grayscale-[20%] contrast-[1.1]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <p className="px-5 py-3 text-white/45 text-xs border-t border-white/10">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  icon,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  multiline = false,
}: {
  id: string;
  label: string;
  icon?: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  multiline?: boolean;
}) {
  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm placeholder:text-white/35 focus:border-[#34d399] focus:outline-none focus:ring-1 focus:ring-[#34d399]/40 transition-colors";

  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-2 text-white/80 text-sm font-medium mb-2">
        {icon && <span className="text-[#34d399]">{icon}</span>}
        {label}
        {required && <span className="text-[#34d399]">*</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          rows={3}
          className={`${inputClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={inputClass}
        />
      )}
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-md hover:border-[#34d399]/40 hover:bg-white/[0.09] transition-all h-full">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#34d399] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#3b82f6]/20">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-white/50 text-xs uppercase tracking-wider font-semibold mb-1">
          {label}
        </p>
        <p className="text-white text-sm leading-relaxed break-words">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block no-underline">
        {content}
      </a>
    );
  }

  return content;
}
