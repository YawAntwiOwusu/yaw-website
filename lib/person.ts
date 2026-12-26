import { SITE_URL } from "@/lib/site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const personJsonLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Yaw Antwi Owusu",
  alternateName: "Yaw Antwi-Owusu",
  url: SITE_URL,
  jobTitle: "Product & Commercial Operator; Founder, Printmote",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Accra",
    addressCountry: "GH",
  },
  worksFor: {
    "@type": "Organization",
    name: "Daakye Digital",
    url: "https://daakyedigital.com",
  },
  founder: [
    {
      "@type": "Organization",
      name: "Printmote",
      url: "https://www.printmote.com",
    },
    {
      "@type": "Organization",
      name: "Mote Technologies",
    },
  ],
  sameAs: [
    "https://twitter.com/yawantwiowusu",
    "https://www.linkedin.com/in/yawantwiowusu/",
    "https://www.youtube.com/@yawonthemove",
    "https://www.printmote.com",
  ],
} as const;

export const websiteJsonLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "Yaw Antwi Owusu",
  url: SITE_URL,
  author: { "@id": PERSON_ID },
  publisher: { "@id": PERSON_ID },
} as const;
