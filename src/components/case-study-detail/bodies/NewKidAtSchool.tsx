import { routes } from "@/data/routes";

import { ProseLink } from "@/components/prose/ProseLink";
import { ProseText } from "@/components/prose/ProseText";
import { ProseSection } from "@/components/prose/ProseSection";

export function NewKidAtSchool() {
  return (
    <>
      <ProseSection heading="Overview">
        <ProseText
          paragraphs={[
            "My first few weeks at a new job were warm-up UI tasks. Then came my first project of my own: an indoor map directory for a school campus, on a vertical kiosk and on visitors' phones. It was a standard project on purpose — my lead wanted me to learn how our directories are put together on something low-risk, with a teammate mentoring me through the codebase. The catch: the template was built for shopping malls.",
          ]}
        />
      </ProseSection>

      <ProseSection heading="Learning the template">
        <ProseText
          paragraphs={[
            "This project was where I learned how our directories are built. Every kind of screen gets its own view, so 'the kiosk and the phone' meant building every page twice. I learned that structure by doing the first real job on top of it: dressing the template in the school's colour palette and styles, matched to the Figma file screen by screen. Whenever the design didn't cover a case — an empty state, a long name, a screen size it hadn't drawn — I asked the designer instead of guessing. Cheaper to ask than to rebuild.",
          ]}
        />
      </ProseSection>

      <ProseSection heading="New look, same moves">
        <ProseText
          paragraphs={[
            "A school campus has a lot of buildings, so it needed a building selector. The template could already handle that — some malls have several towers too. Pick a building and the camera flies to its centre; pick a floor and the map switches over. All existing logic.",

            "What didn't fit was the look. The design called for a selector that didn't match the old component at all, so I built a new one and wired it to the same logic underneath. The behaviour stayed exactly as tested; only the face changed.",
          ]}
        />
      </ProseSection>

      <ProseSection heading="News isn't a promotion">
        <ProseText
          paragraphs={[
            "The mall template came with two content pages: Promotions and Events. Events carried straight over — a school has events too, so it just became 'Activity'. But the school also needed a News page, and nothing in the template was called that.",

            "Promotions looked close enough. Same kind of list, same kind of detail page — rename it and move on? My team said no: news isn't a promotion, and a page's name is a promise about what's inside. So News got built as its own page.",

            "Small call, but it stuck with me: when something almost fits, check whether it fits in meaning, not just in shape.",
          ]}
        />
      </ProseSection>

      <ProseSection heading="Through to launch">
        <ProseText
          paragraphs={[
            "From there it was the usual home stretch: client feedback relayed through the PM, bug fixes, another round of feedback. Then I set the project up in our existing deploy pipeline and shipped it to AWS.",
          ]}
        />
      </ProseSection>

      <ProseSection heading="Result">
        <ProseText
          paragraphs={[
            <>
              The school got its directory on the kiosk and on the phone, and I
              got the whole loop — setup, design, custom bits, feedback, deploy
              — in my first month. It turned out to be the first of several
              directories I&apos;ve worked on since; they&apos;re all in the{" "}
              <ProseLink href={routes.work}>Work section</ProseLink>.
            </>,
          ]}
        />
      </ProseSection>
    </>
  );
}
