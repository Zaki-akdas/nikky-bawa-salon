"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type FormEvent } from "react";
import Reveal from "@/components/ui/Reveal";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { serviceOptions, site, waLink } from "@/data/site";
import { EASE } from "@/lib/anim";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }
  const digits = values.phone.replace(/[\s-]/g, "").replace(/^\+91/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }
  if (!values.service) {
    errors.service = "Please choose a service.";
  }
  if (!values.date) {
    errors.date = "Please pick a date.";
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(values.date) < today) {
      errors.date = "Please pick a future date.";
    }
  }
  if (!values.time) {
    errors.time = "Please pick a time.";
  }
  return errors;
}

export default function Appointment() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  // Computed on the client so the minimum date is always "today" for the visitor
  const [todayStr, setTodayStr] = useState<string | undefined>(undefined);
  useEffect(() => {
    const now = new Date();
    setTodayStr(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`
    );
  }, []);

  const set =
    (key: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((err) => ({ ...err, [key]: undefined }));
    };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  };

  const waMessage = `Hello Nikky Bawa Ladies Salon! I'd like to book an appointment.\n\nName: ${values.name}\nPhone: ${values.phone}\nService: ${values.service}\nPreferred Date: ${values.date}\nPreferred Time: ${values.time}${values.message ? `\nMessage: ${values.message}` : ""}`;

  return (
    <section id="appointment" className="bg-cream py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl border border-charcoal/10 shadow-[0_40px_90px_-50px_rgba(34,29,25,0.45)] lg:grid-cols-[1fr_1.15fr]">
            {/* Left — reassurance panel */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-charcoal p-7 text-ivory sm:p-9 md:p-12">
              <span
                aria-hidden="true"
                className="text-outline-gold pointer-events-none absolute -right-8 -bottom-10 font-serif text-[100px] sm:text-[170px] italic select-none"
              >
                NB
              </span>
              <div className="relative">
                <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.4em] text-gold-light uppercase">
                  <span className="h-px w-8 bg-current opacity-60" />
                  Appointments
                </p>
                <h2 className="mt-5 font-serif text-4xl leading-[1.12] text-balance md:text-[44px]">
                  Ready for Your{" "}
                  <span className="text-gold-light italic">
                    Beauty Appointment?
                  </span>
                </h2>
                <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ivory/65">
                  Book your visit and let our experts take care of the rest.
                  Share a few details and we&rsquo;ll confirm your slot on call
                  or WhatsApp.
                </p>
              </div>

              <div className="relative mt-8 space-y-3 sm:mt-10 sm:space-y-4">
                {[
                  "One-on-one consultation with your stylist",
                  "Services tailored to your hair, skin & occasion",
                  "40+ years of trusted care since 1982",
                ].map((line) => (
                  <p
                    key={line}
                    className="flex items-start gap-3 text-sm text-ivory/75"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-light">
                      <CheckIcon className="size-3" />
                    </span>
                    {line}
                  </p>
                ))}
                <a
                  href={site.phoneHref}
                  className="mt-6 inline-flex items-center gap-3 border-t border-ivory/10 pt-6 text-ivory/85 transition hover:text-gold-light"
                >
                  <span className="flex size-11 items-center justify-center rounded-full border border-ivory/20">
                    <PhoneIcon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] tracking-[0.3em] text-ivory/50 uppercase">
                      Prefer to call?
                    </span>
                    <span className="mt-0.5 block font-serif text-lg tracking-wide">
                      {site.phoneDisplay}
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* Right — form / success */}
            <div className="relative bg-white p-9 md:p-12">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="flex h-full flex-col items-center justify-center py-8 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.15, duration: 0.5, ease: EASE }}
                      className="flex size-16 items-center justify-center rounded-full bg-gold/15 text-gold-deep"
                    >
                      <CheckIcon className="size-7" />
                    </motion.span>
                    <h3 className="mt-6 font-serif text-3xl text-charcoal">
                      Thank you, {values.name.split(" ")[0]}!
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-taupe">
                      Your request for{" "}
                      <strong className="text-charcoal">{values.service}</strong>{" "}
                      on <strong className="text-charcoal">{values.date}</strong>{" "}
                      at <strong className="text-charcoal">{values.time}</strong>{" "}
                      has been noted. Confirm it instantly on WhatsApp, or we
                      will reach out to you shortly.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      <a
                        href={waLink(waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-wa btn-sm"
                      >
                        <WhatsAppIcon className="size-4" />
                        Confirm on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setValues(initial);
                          setSubmitted(false);
                        }}
                        className="btn btn-ghost-dark btn-sm"
                      >
                        Make Another Booking
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                  >
                    <div className="sm:col-span-2">
                      <label htmlFor="appt-name" className="field-label">
                        Full Name *
                      </label>
                      <input
                        id="appt-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Aarti Sharma"
                        value={values.name}
                        onChange={set("name")}
                        aria-invalid={!!errors.name}
                        className={cn("field", errors.name && "field-error")}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="appt-phone" className="field-label">
                        Phone Number *
                      </label>
                      <input
                        id="appt-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder="e.g. 98765 43210"
                        value={values.phone}
                        onChange={set("phone")}
                        aria-invalid={!!errors.phone}
                        className={cn("field", errors.phone && "field-error")}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-500">{errors.phone}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="appt-service" className="field-label">
                        Service *
                      </label>
                      <select
                        id="appt-service"
                        value={values.service}
                        onChange={set("service")}
                        aria-invalid={!!errors.service}
                        className={cn(
                          "field appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%238a7d6f%22%20stroke-width%3D%222%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_1rem_center] bg-no-repeat",
                          !values.service && "text-taupe/70",
                          errors.service && "field-error"
                        )}
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-red-500">{errors.service}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="appt-date" className="field-label">
                        Preferred Date *
                      </label>
                      <input
                        id="appt-date"
                        type="date"
                        min={todayStr}
                        value={values.date}
                        onChange={set("date")}
                        aria-invalid={!!errors.date}
                        className={cn("field", errors.date && "field-error")}
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-red-500">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="appt-time" className="field-label">
                        Preferred Time *
                      </label>
                      <input
                        id="appt-time"
                        type="time"
                        value={values.time}
                        onChange={set("time")}
                        aria-invalid={!!errors.time}
                        className={cn("field", errors.time && "field-error")}
                      />
                      {errors.time && (
                        <p className="mt-1.5 text-xs text-red-500">{errors.time}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="appt-message" className="field-label">
                        Message
                      </label>
                      <textarea
                        id="appt-message"
                        rows={3}
                        placeholder="Anything we should know? Occasion, preferred stylist, queries…"
                        value={values.message}
                        onChange={set("message")}
                        className="field resize-none"
                      />
                    </div>

                    <div className="flex flex-col gap-4 sm:col-span-2">
                      <button type="submit" className="btn btn-gold w-full">
                        Book Appointment
                      </button>
                      <a
                        href={waLink(
                          "Hello Nikky Bawa Ladies Salon! I'd like to book an appointment."
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-wa w-full"
                      >
                        <WhatsAppIcon className="size-4" />
                        Chat on WhatsApp
                      </a>
                      <p className="text-center text-[11px] leading-relaxed text-taupe/80">
                        By booking you agree to be contacted on the number
                        provided. Timings are confirmed by the salon.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
