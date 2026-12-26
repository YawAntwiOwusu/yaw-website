import PersonalShell from "@/components/PersonalShell";
import AboutSection from "@/components/AboutSection";
import SeoTags from "@/components/SeoTags";
import PersonJsonLd from "@/components/PersonJsonLd";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_URL,
} from "@/lib/site";

const ABOUT_DESCRIPTION =
  "Product and commercial operator based in Accra. Founder of Printmote, product at Daakye Digital, and Build Ambassador in the SpaceXSI Community.";

export default function AboutPage() {
  return (
    <>
      <SeoTags
        title="About Yaw Antwi Owusu"
        description={ABOUT_DESCRIPTION}
        url={`${SITE_URL}/about`}
        image={DEFAULT_OG_IMAGE}
        imageWidth={DEFAULT_OG_IMAGE_WIDTH}
        imageHeight={DEFAULT_OG_IMAGE_HEIGHT}
        canonical={`${SITE_URL}/about`}
      />
      <PersonJsonLd />
      <PersonalShell>
        <AboutSection />
      </PersonalShell>
    </>
  );
}
