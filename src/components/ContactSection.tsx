"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import emailjs from "@emailjs/browser";
import { socialLinks } from "@/data/socialLinks";



export default function ContactSection() {
  const t = useTranslations("contact");

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  

  const sendEmail = async () => {
  // Validate empty fields
  if (
    !form.name.trim() ||
    !form.email.trim() ||
    !form.subject.trim() ||
    !form.message.trim()
  ) {
    alert(t("alert"));
    return;
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(form.email)) {
   alert(t("invalidEmail"));
    return;
  }

  setLoading(true);

  try {
    await emailjs.send(
  "service_rssf25h",
  "template_5h3bogp",
  {
    name: form.name,
    email: form.email,
    title: form.subject,
    subject: form.subject,
    message: form.message,
    time: new Date().toLocaleString(),
  },
  "ZepTaDWcW8NQEVy_7"
);
// Send event to Google Analytics
    console.log("After EmailJS");

    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      
      window.gtag("event", "contact_form_submit", {
        event_category: "Contact",
        event_label: form.subject,
        value: 1,
      });
    } else {
      
    }
    // then your success alert
    alert(
  `✅ ${t("successTitle")}\n\n${t("successMessage")}`
);

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

  } catch (error: any) {
  console.error("EMAILJS ERROR:", error);

  alert(JSON.stringify(error));

  alert(error?.text || error?.message || "Unknown EmailJS error");

  alert(
  `❌ ${t("errorTitle")}\n\n${t("errorMessage")}`
);
} finally {
  setLoading(false);
}
};
  
  return (
    <section
      id="contact"
      className="bg-zinc-950 px-6 py-14 text-white md:px-12 md:py-16 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-violet-400">
            {t("label")}
          </p>

          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
            {t("heading")}
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-zinc-400 md:text-lg">
            {t("paragraph1")}
          </p>

          <p className="mx-auto mt-3 max-w-3xl text-base leading-7 text-zinc-400 md:text-lg">
            {t("paragraph2")}
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 to-purple-300" />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">

          {/* LEFT */}

          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6 shadow-xl md:p-7">

            <div className="flex flex-col items-center text-center">

              <Image
                src="/images/lavender-oyugi.png"
                alt="Lavender Oyugi"
                width={120}
                height={120}
                className="rounded-full border-4 border-violet-500 object-cover shadow-lg"
              />

              <h3 className="mt-4 text-2xl font-bold">
                Lavender Oyugi
              </h3>

              <p className="mt-2 text-sm uppercase tracking-[0.3em] text-violet-400">
                Business Operations • Data & Digital Solutions
              </p>

            </div>

            <h4 className="mt-6 text-xl font-bold">
              {t("whyTitle")}
            </h4>

            <p className="mt-3 leading-7 text-zinc-400">
              {t("whyDescription")}
            </p>

            <h4 className="mt-6 text-lg font-semibold text-violet-400">
              {t("explore")}
            </h4>

            <div className="mt-4 space-y-3">

              {socialLinks.map((link) => (

                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-zinc-800 p-3 transition-all duration-300 hover:border-violet-500 hover:bg-zinc-700"
                >

                  <div className="flex items-center gap-4">

                    <span className="text-2xl">
                      {link.emoji}
                    </span>

                    <div>
                      <h5 className="font-semibold">
                        {link.name}
                      </h5>

                      <p className="text-sm text-zinc-400">
                        {link.description}
                      </p>
                    </div>

                  </div>

                  <span className="text-violet-400">
                    ↗
                  </span>

                </a>

              ))}

            </div>

          </div>

          {/* RIGHT */}

          <div className="rounded-3xl border border-white/10 bg-zinc-900 p-10 shadow-xl">

            <h3 className="text-2xl font-bold">
              {t("sendMessage")}
            </h3>

            <p className="mt-3 text-zinc-400">
              {t("contactText")}
            </p>

            <div className="mt-5 space-y-2 text-sm text-zinc-300">
              <p>📧 lavenderoyugi@gmail.com</p>
              <p>📍 Saint-Nazaire, France</p>
              <p>🌍 English • French • Swahili</p>
            </div>

            <div className="mt-6 space-y-3">

              <input          
  disabled={loading}
                type="text"
                placeholder={t("fullName")}
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 outline-none focus:border-violet-500"
              />

              <input
  disabled={loading}
                type="email"
                placeholder={t("email")}
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 outline-none focus:border-violet-500"
              />

              <input
                disabled={loading}
                type="text"
                placeholder={t("subject")}
                value={form.subject}
                onChange={(e) =>
                  setForm({
                    ...form,
                    subject: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 outline-none focus:border-violet-500"
              />

              <textarea
                disabled={loading}
                rows={5}
                placeholder={t("message")}
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 outline-none focus:border-violet-500"
              />

              <button
                onClick={sendEmail}
                disabled={loading}
                className="w-full rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500 disabled:opacity-50"
              >
                {loading ? "⏳ Sending your message..." : t("send")}
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}