import { COMPONENTS } from "@/lib/registry";
import { GalleryScrollRestorer } from "@/components/gallery-scroll-restorer";
import { GalleryBrowser } from "@/components/gallery-browser";
import { HomeHero } from "@/components/home-hero";

const AI_INTEGRATION_PROMPT = `Use the Kyn UI library in this project:
1. Install: npm install kyn-ui motion
2. Import styles once in the root layout: import "kyn-ui/styles.css";
3. Import components from "kyn-ui" (e.g. RingChart, ElasticSlider, HoldButton, Button, Input, SpringModal).
4. Dark mode is default (:root); toggle class "light" on <html> for light mode.
5. Full component & prop reference: /llms.txt`;

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12">
      <GalleryScrollRestorer />
      <HomeHero componentCount={COMPONENTS.length} aiPrompt={AI_INTEGRATION_PROMPT} />
      <GalleryBrowser components={COMPONENTS} />
    </div>
  );
}
