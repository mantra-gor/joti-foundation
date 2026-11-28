export const RAZORPAY_DONATE_URL =
  "https://pages.razorpay.com/pl_THjCVHCP6VmUSx/view";

// Temporary hot-news banner on the home page. Set to `null` when the operation
// closes — `ActiveOperationBar` renders nothing without it. Not dismissible by
// design, so there's no per-visitor state to key off an id.
export const ACTIVE_OPERATION = {
  eyebrow: "Active Operation",
  title: "Assam Flood Response 2026",
  description: "Our team is working continuously on the ground in Assam.",
  donateLabel: "Donate Now — Assam Flood Response 2026",
  donateHref: RAZORPAY_DONATE_URL,
};

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/JotiFoundation/",
  instagram: "https://www.instagram.com/jotifoundation/",
  linkedin: "https://www.linkedin.com/company/joti-foundation/",
  youtube: "https://www.youtube.com/@jotifoundation",
};

export const CONTACT_DETAILS = [
  {
    icon: "mail",
    label: "Email",
    value: "info@jotifoundation.org",
    href: "mailto:info@jotifoundation.org",
  },
  {
    icon: "phone",
    label: "Phone",
    value: [
      { value: "+91-7990740762", href: "tel:+917990740762" },
      { value: "+91-8090906249", href: "tel:+918090906249" },
    ],
  },
  {
    icon: "mapPin",
    label: "Location",
    value: [
      "1801, Omaxe India Trade Tower, New Chandigarh, Punjab 140901",
      "Gurgaon, Haryana, India - 122102",
      "Muktsar, Punjab, India - 152032",
    ],
  },
];
