
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Mail,
  User,
  Phone,
  GraduationCap,
  BookOpen,
  Globe,
  CheckCircle,
} from "lucide-react";
import { BASE_URL } from "../lib/api";

const COUNTRY_CODES = [
  "+91", "+1", "+44", "+971", "+966", "+974", "+965",
  "+973", "+968", "+65", "+60", "+61", "+64", "+27",
  "+234", "+254", "+880", "+92", "+94", "+977",
];

const COUNTRIES = [
  "India", "United States", "United Kingdom", "UAE",
  "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman",
  "Singapore", "Malaysia", "Australia", "New Zealand",
  "South Africa", "Nigeria", "Kenya", "Bangladesh",
  "Pakistan", "Sri Lanka", "Nepal", "Other",
];

const COURSES = [
  "Fellowship in Orthopedic",
  "Fellowship in Internal Medicine",
  "Fellowship in Critical Care",
  "Fellowship in Cardiology",
  "Fellowship in Dermatology",
  "Fellowship in Radiology",
  "Fellowship in Obstetrics & Gynaecology",
  "Certificate in Diabetes Mellitus",
  "Certificate in Emergency Medicine",
  "Certificate in Adolescent Health",
  "Certificate in Acute Medicine",
  "Certificate in Clinical Research",
  "Other",
];

const QUALIFICATIONS = [
  "MBBS",
  "MBBS + MD",
  "MBBS + MS",
  "MBBS + DNB",
  "MBBS + Diploma",
  "BDS",
  "BAMS",
  "BHMS",
  "Physiotherapy (BPT/MPT)",
  "Nursing",
  "Other",
];

const UTM_STORAGE_KEY = "mga_utm";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

function detectTrafficSource(utm = {}, referrer = "") {
  const src = (utm.utm_source || "").toLowerCase();
  const med = (utm.utm_medium || "").toLowerCase();
  const ref = (referrer || "").toLowerCase();

  const paidMediums = [
    "cpc",
    "ppc",
    "paid",
    "paidsearch",
    "paidsocial",
    "display",
    "banner",
    "cpm",
    "ad",
  ];

  const isPaid =
    paidMediums.some((medium) => med.includes(medium)) ||
    [
      "google_ads",
      "facebook_ads",
      "instagram_ads",
      "linkedin_ads",
    ].includes(src);

  let platform = "Direct";

  if (
    src.includes("facebook") ||
    src === "fb" ||
    ref.includes("facebook.com") ||
    ref.includes("fb.com")
  ) {
    platform = "Facebook";
  } else if (
    src.includes("instagram") ||
    src === "ig" ||
    ref.includes("instagram.com")
  ) {
    platform = "Instagram";
  } else if (
    src.includes("google") ||
    ref.includes("google.")
  ) {
    platform = "Google";
  } else if (
    src.includes("linkedin") ||
    ref.includes("linkedin.com")
  ) {
    platform = "LinkedIn";
  } else if (
    src.includes("youtube") ||
    ref.includes("youtube.com")
  ) {
    platform = "YouTube";
  } else if (
    src.includes("twitter") ||
    src === "x" ||
    ref.includes("twitter.com") ||
    ref.includes("t.co")
  ) {
    platform = "Twitter/X";
  } else if (
    src.includes("whatsapp") ||
    ref.includes("whatsapp.com") ||
    ref.includes("wa.me")
  ) {
    platform = "WhatsApp";
  } else if (
    src.includes("bing") ||
    ref.includes("bing.com")
  ) {
    platform = "Bing";
  } else if (
    src.includes("email") ||
    med.includes("email")
  ) {
    platform = "Email";
  } else if (src) {
    platform = src;
  }

  let trafficType = "Direct";

  if (isPaid) {
    trafficType = "Paid";
  } else if (
    med === "organic" ||
    platform === "Google" ||
    platform === "Bing"
  ) {
    trafficType = "Organic";
  } else if (
    [
      "Facebook",
      "Instagram",
      "LinkedIn",
      "YouTube",
      "Twitter/X",
      "WhatsApp",
    ].includes(platform)
  ) {
    trafficType = "Social";
  } else if (
    med === "email" ||
    platform === "Email"
  ) {
    trafficType = "Email";
  } else if (med === "referral" || ref) {
    trafficType = "Referral";
  }

  return {
    platform,
    traffic_type: trafficType,
    is_paid: isPaid ? "Paid" : "Unpaid",
  };
}

function captureUTM() {
  try {
    const params = new URLSearchParams(window.location.search);
    const savedValue = localStorage.getItem(UTM_STORAGE_KEY);

    let saved = {};

    if (savedValue) {
      try {
        saved = JSON.parse(savedValue) || {};
      } catch {
        saved = {};
      }
    }

    const fresh = {};

    UTM_KEYS.forEach((key) => {
      const value = params.get(key);

      if (value) {
        fresh[key] = value;
      }
    });

    const hasFreshUTM = UTM_KEYS.some((key) => Boolean(fresh[key]));

    // New campaign values take priority over old saved values.
    const merged = {
      ...saved,
      ...fresh,
      landing_page: window.location.href,
      referrer: saved.referrer || document.referrer || "",
    };

    if (hasFreshUTM) {
      merged.referrer = document.referrer || "";
    }

    const detected = detectTrafficSource(
      merged,
      merged.referrer
    );

    // Re-detect only when fresh UTM values exist or there is no
    // previously saved traffic classification.
    if (hasFreshUTM || !saved.platform) {
      merged.platform = detected.platform;
      merged.traffic_type = detected.traffic_type;
      merged.is_paid = detected.is_paid;
    }

    localStorage.setItem(
      UTM_STORAGE_KEY,
      JSON.stringify(merged)
    );

    return merged;
  } catch {
    return {};
  }
}

const INITIAL_FORM = {
  name: "",
  email: "",
  countryCode: "+91",
  phone: "",
  country: "India",
  course: "",
  qualification: "",
};

export default function LeadForm({
  idPrefix = "lead",
  onSuccess,
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    captureUTM();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    if (!agreed) {
      setError(
        "Please accept the Terms & Conditions to continue."
      );
      return;
    }

    const cleanPhone = form.phone.replace(/\D/g, "");
    const cleanCode = form.countryCode.trim();

    if (!/^\+\d{1,4}$/.test(cleanCode)) {
      setError("Please enter a valid country code.");
      return;
    }

    if (cleanPhone.length < 6 || cleanPhone.length > 15) {
      setError("Please enter a valid mobile number.");
      return;
    }

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const utm = captureUTM();

      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: `${cleanCode}${cleanPhone}`,
        country: form.country.trim(),
        course: form.course.trim(),
        qualification: form.qualification.trim(),

        utm_source: utm.utm_source || "",
        utm_medium: utm.utm_medium || "",
        utm_campaign: utm.utm_campaign || "",
        utm_content: utm.utm_content || "",
        utm_term: utm.utm_term || "",

        platform: utm.platform || "Direct",
        traffic_type: utm.traffic_type || "Direct",
        is_paid: utm.is_paid || "Unpaid",

        referrer: utm.referrer || document.referrer || "",
        landing_page: utm.landing_page || window.location.href,

        terms_accepted: true,
      };

      const response = await fetch(`${BASE_URL}/lead`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      let data = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data?.message || "Submission failed. Please try again."
        );
      }

      setSuccess(
        data?.message ||
          "Thank you! Our admissions team will contact you shortly."
      );

      localStorage.setItem("mga_lead_submitted", "1");
      localStorage.removeItem(UTM_STORAGE_KEY);

      setForm(INITIAL_FORM);
      setAgreed(false);

      onSuccess?.();
    } catch (err) {
      setError(
        err?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="mga-lead-form"
      onSubmit={handleSubmit}
      aria-busy={loading}
    >
      {error && (
        <div
          className="mga-auth-error"
          role="alert"
          aria-live="polite"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          className="mga-auth-success"
          role="status"
          aria-live="polite"
        >
          <CheckCircle size={16} />
          {success}
        </div>
      )}

      <div className="mga-field">
        <label htmlFor={`${idPrefix}-name`}>
          Doctor Full Name *
        </label>

        <div className="mga-input-box">
          <User size={18} className="mga-input-icon" />

          <input
            id={`${idPrefix}-name`}
            type="text"
            name="name"
            placeholder="e.g. Dr. Amit Pal"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            required
          />
        </div>
      </div>

      <div className="mga-field">
        <label htmlFor={`${idPrefix}-email`}>
          Email *
        </label>

        <div className="mga-input-box">
          <Mail size={18} className="mga-input-icon" />

          <input
            id={`${idPrefix}-email`}
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="mga-field">
        <label htmlFor={`${idPrefix}-phone`}>
          Mobile Number *
        </label>

        <div className="mga-phone-wrap">
          <div className="mga-input-box mga-code-box">
            <Globe size={16} className="mga-input-icon" />

            <input
              type="text"
              name="countryCode"
              list={`${idPrefix}-country-codes`}
              placeholder="+91"
              value={form.countryCode}
              onChange={handleChange}
              aria-label="Country calling code"
              inputMode="tel"
              required
            />

            <datalist id={`${idPrefix}-country-codes`}>
              {COUNTRY_CODES.map((code) => (
                <option key={code} value={code} />
              ))}
            </datalist>
          </div>

          <div className="mga-input-box mga-phone-input">
            <Phone size={18} className="mga-input-icon" />

            <input
              id={`${idPrefix}-phone`}
              type="tel"
              name="phone"
              placeholder="Mobile No."
              value={form.phone}
              onChange={handleChange}
              autoComplete="tel-national"
              inputMode="numeric"
              required
            />
          </div>
        </div>
      </div>

      <div className="mga-field">
        <label htmlFor={`${idPrefix}-country`}>
          Country *
        </label>

        <div className="mga-input-box">
          <Globe size={18} className="mga-input-icon" />

          <input
            id={`${idPrefix}-country`}
            type="text"
            name="country"
            list={`${idPrefix}-countries`}
            placeholder="Country"
            value={form.country}
            onChange={handleChange}
            autoComplete="country-name"
            required
          />

          <datalist id={`${idPrefix}-countries`}>
            {COUNTRIES.map((country) => (
              <option key={country} value={country} />
            ))}
          </datalist>
        </div>
      </div>

      <div className="mga-field">
        <label htmlFor={`${idPrefix}-course`}>
          Course Program *
        </label>

        <div className="mga-input-box">
          <BookOpen size={18} className="mga-input-icon" />

          <input
            id={`${idPrefix}-course`}
            type="text"
            name="course"
            list={`${idPrefix}-courses`}
            placeholder="- Select Course Program -"
            value={form.course}
            onChange={handleChange}
            required
          />

          <datalist id={`${idPrefix}-courses`}>
            {COURSES.map((course) => (
              <option key={course} value={course} />
            ))}
          </datalist>
        </div>
      </div>

      <div className="mga-field">
        <label htmlFor={`${idPrefix}-qualification`}>
          Highest Qualification *
        </label>

        <div className="mga-input-box">
          <GraduationCap
            size={18}
            className="mga-input-icon"
          />

          <input
            id={`${idPrefix}-qualification`}
            type="text"
            name="qualification"
            list={`${idPrefix}-qualifications`}
            placeholder="Select Qualification"
            value={form.qualification}
            onChange={handleChange}
            required
          />

          <datalist id={`${idPrefix}-qualifications`}>
            {QUALIFICATIONS.map((qualification) => (
              <option
                key={qualification}
                value={qualification}
              />
            ))}
          </datalist>
        </div>
      </div>

      <label className="mga-terms-check">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(event) => {
            setAgreed(event.target.checked);
            setError("");
          }}
        />

        <span>
          I have read and agree to the{" "}
          <a
            href="/terms"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            Terms &amp; Conditions
          </a>{" "}
          of Medical Global Academy.
        </span>
      </label>

      <button
        type="submit"
        className="mga-auth-submit"
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="mga-spinner" />
            Submitting...
          </>
        ) : (
          <>
            Submit Form
            <ArrowRight size={18} />
          </>
        )}
      </button>
    </form>
  );
}
