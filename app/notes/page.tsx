import PersonalShell from "@/components/PersonalShell";
import NotesSection from "@/components/NotesSection";
import SeoTags from "@/components/SeoTags";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_URL,
} from "@/lib/site";

const DESCRIPTION =
  "Essays and notes on product, design, entrepreneurship, and culture in Ghana, by Yaw Antwi Owusu.";

export default function NotesPage() {
  return (
    <>
      <SeoTags
        title="Notes | Yaw Antwi Owusu"
        description={DESCRIPTION}
        url={`${SITE_URL}/notes`}
        image={DEFAULT_OG_IMAGE}
        imageWidth={DEFAULT_OG_IMAGE_WIDTH}
        imageHeight={DEFAULT_OG_IMAGE_HEIGHT}
        canonical={`${SITE_URL}/notes`}
      />
      <PersonalShell>
        <NotesSection />
      </PersonalShell>
    </>
  );
}
