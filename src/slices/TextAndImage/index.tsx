import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { Bounded } from "@/components/Bounded";
import clsx from "clsx";
import { Heading } from "@/components/Heading";
import { ButtonLink } from "@/components/ButtonLink";
import ParallaxImage from "./ParallaxImage";
import { SlideIn } from "@/components/SlideIn";
import { ABOUT_COPY, COPY } from "@/lib/copy";
import { ABOUT_PHOTOS } from "@/lib/photos";

/**
 * Props for `TextAndImage`.
 */
export type TextAndImageProps = SliceComponentProps<Content.TextAndImageSlice>;

function sliceHeading(slice: Content.TextAndImageSlice): string {
  const heading = slice.primary.heading;
  if (Array.isArray(heading) && heading[0] && "text" in heading[0]) {
    return heading[0].text;
  }

  return "";
}

/**
 * Component for "TextAndImage" Slices.
 */
const TextAndImage: FC<TextAndImageProps> = ({ slice, index }) => {
  const theme = slice.primary.theme;
  const originalHeading = sliceHeading(slice);
  const localized = ABOUT_COPY[originalHeading];
  const photoSrc = ABOUT_PHOTOS[originalHeading];
  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className={clsx(
        "sticky top-[calc(var(--index)*2rem)]",
        theme === "Blue" && "bg-texture bg-brand-blue text-white",
        theme === "Orange" && "bg-texture bg-brand-orange text-white",
        theme === "Navy" && "bg-texture bg-brand-navy text-white",
        theme === "Lime" && "bg-texture bg-brand-lime",
      )}
      style={
        {
          "--index": index,
        } as React.CSSProperties
      }
    >
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-24">
        <div
          className={clsx(
            "flex flex-col gap-8 items-center text-center md:items-start md:text-left",
            slice.variation === "imageOnLeft" && "md:order-2",
          )}
        >
          <SlideIn>
            <Heading size="lg" as="h2">
              {localized?.heading ?? originalHeading}
            </Heading>
          </SlideIn>
          <SlideIn>
            <div className="max-w-md text-lg leading-relaxed">
              <p>{localized?.body}</p>
            </div>
          </SlideIn>
          <SlideIn>
            <ButtonLink
              href="/#drop"
              color={theme === "Lime" ? "orange" : "lime"}
            >
              {COPY.shopBoards}
            </ButtonLink>
          </SlideIn>
        </div>
        <ParallaxImage
          foregroundImage={slice.primary.foreground_image}
          backgroundImage={slice.primary.background_image}
          photoSrc={photoSrc}
          photoAlt={localized?.heading ?? "中国滑手玩滑板"}
        />
      </div>
    </Bounded>
  );
};

export default TextAndImage;
