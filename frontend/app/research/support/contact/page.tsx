
"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [captchaVersion, setCaptchaVersion] = useState(1);
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Backend submission will be connected in the next step.
    setMessage("The contact form UI is ready. Form submission is not connected yet.");
  }

  const inputClass =
    "w-full h-[41px] border border-[#ccc] rounded-[5px] px-[14px] text-[15px] text-[#555] outline-none focus:border-[#2586bd] focus:ring-1 focus:ring-[#2586bd]";

  return (
    <main className="bg-white text-[#555]">

      {/* Breadcrumb */}
      <div className="max-w-[1480px] mx-auto px-5 pt-7">
        <div className="flex items-center gap-2 text-[16px]">
          <Link href="/research" className="hover:text-[#1685bd]">
            Research
          </Link>
          <span className="text-[#1685bd]">&gt;</span>
          <Link href="/research/support" className="hover:text-[#1685bd]">
            Support
          </Link>
          <span className="text-[#1685bd]">&gt;</span>
          <span className="text-[#888]">Contact us</span>
        </div>
      </div>

      {/* Contact Form Section */}
      <section className="max-w-[1300px] mx-auto px-5 pt-[75px] pb-[65px]">

        <h1 className="text-center text-[16px] font-semibold mb-[43px]">
          Soterix Medical award winning support team is happy to help.
          Please fill the form below to get support by phone, email or Zoom.
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(280px,1fr)] gap-[18px]">

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-[14px]">

            {/* First three fields */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[35px]">
              <input
                type="text"
                name="firstName"
                placeholder="First Name *"
                required
                className={inputClass}
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last Name *"
                required
                className={inputClass}
              />

              <input
                type="email"
                name="email"
                placeholder="Email *"
                required
                className={inputClass}
              />
            </div>

            {/* Second row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[35px]">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className={inputClass}
              />

              <input
                type="url"
                name="website"
                placeholder="Website"
                className={inputClass}
              />

              <input
                type="text"
                name="company"
                placeholder="Institution/Company *"
                required
                className={inputClass}
              />
            </div>

            {/* Intended use */}
            <textarea
              name="intendedUse"
              placeholder="Tell us your intended use of Soterix Medical products. *"
              required
              rows={2}
              className="w-full min-h-[64px] border border-[#ccc] rounded-[5px] px-[14px] py-[10px] text-[15px] outline-none focus:border-[#2586bd] focus:ring-1 focus:ring-[#2586bd] resize-y"
            />

            {/* Help category */}
            <select
              name="helpType"
              required
              defaultValue=""
              className={`${inputClass} bg-white`}
            >
              <option value="" disabled>
                How may we help you? *
              </option>
              <option value="technical-support">Technical Support</option>
              <option value="product-information">Product Information</option>
              <option value="sales">Sales Inquiry</option>
              <option value="other">Other</option>
            </select>

            {/* CAPTCHA and Submit */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end pt-2">

              <div className="flex items-center justify-center min-h-[90px]">
                <img
                  src={`/api/auth/captcha?version=${captchaVersion}`}
                  alt="CAPTCHA verification"
                  className="max-w-full h-[75px] object-contain"
                />

                <button
                  type="button"
                  onClick={() => setCaptchaVersion((v) => v + 1)}
                  className="ml-2 text-[#2586bd] text-sm hover:underline"
                  aria-label="Refresh CAPTCHA"
                >
                  Refresh
                </button>
              </div>

              <div>
                <label className="block text-[15px] font-semibold mb-2">
                  Enter Captcha:
                </label>
                <input
                  type="text"
                  name="captcha"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full h-[40px] bg-[#58bfd5] hover:bg-[#36a9c3] text-white rounded-[5px] text-[16px] transition-colors"
                >
                  Submit
                </button>
              </div>
            </div>

            {message && (
              <p className="text-sm text-[#2586bd] pt-2" role="status">
                {message}
              </p>
            )}
          </form>

          {/* Company Information */}
          <aside className="border border-[#ccc] rounded-[5px] p-[17px] h-fit">
            <h2 className="text-[17px] font-bold mb-[17px]">
              SOTERIX MEDICAL INC
            </h2>

            <address className="not-italic text-[15px] leading-[22px]">
              Aspen Corporate Park
              <br />
              1480 US Highway 9 North, 204
              <br />
              Woodbridge, NJ 07095
            </address>

            <a
              href="mailto:contact@soterixmedical.com"
              className="block text-[#3988b9] hover:underline mt-[16px] text-[15px]"
            >
              contact@soterixmedical.com
            </a>

            <p className="text-[15px] leading-[22px] mt-[17px]">
              1.888.990.TDCS (1.888.990.8327)
              <br />
              Fax: 212-315-3232
            </p>
          </aside>
        </div>

        {/* Distributor Link */}
        <p className="text-center font-semibold text-[17px] mt-[90px]">
          Looking to connect with our distributors worldwide?{" "}
          <Link
            href="/research/support/distributors"
            className="text-[#3988b9] hover:underline"
          >
            Click here.
          </Link>
        </p>

      </section>
    </main>
  );
}
