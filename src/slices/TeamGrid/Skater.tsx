import React from "react";
import { Content, isFilled } from "@prismicio/client";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { COPY, SKATER_NAMES } from "@/lib/copy";
import { TEAM_PHOTOS } from "@/lib/photos";
import { DEFAULT_CUSTOMIZER_HREF } from "@/lib/site";
import clsx from "clsx";
import { SkaterScribble } from "./SkaterScribble";
type Props = {
  skater: Content.SkaterDocument;
  index: number;
};

export default function Skater({ skater, index }: Props) {
  const colors = [
    "text-brand-blue",
    "text-brand-lime",
    "text-brand-orange",
    "text-brand-pink",
    "text-brand-purple",
  ];
  const scribbleColor = colors[index];
  const photo = TEAM_PHOTOS[skater.uid ?? ""] ?? "/photos/team-li-zeyu.jpg";
  const names = SKATER_NAMES[skater.uid ?? ""] ?? {
    firstName: skater.data.first_name ?? "",
    lastName: skater.data.last_name ?? "",
  };

  return (
    <div className="skater group relative flex flex-col items-center gap-4">
      <div className="stack-layout w-full max-w-72 overflow-hidden">
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <Image
            src={photo}
            alt={`${names.firstName}${names.lastName}在玩滑板`}
            fill
            sizes="(min-width: 768px) 25vw, 100vw"
            className="object-cover scale-110 transition-all duration-1000 ease-in-out group-hover:scale-100 group-hover:brightness-75 group-hover:saturate-[.8]"
          />
        </div>
        <SkaterScribble className={clsx("relative", scribbleColor)} />
        <div
          className="relative h-48 w-full place-self-end bg-gradient-to-t from-black via-transparent
        to-transparent"
        ></div>
        <h3 className="relative grid place-self-end justify-self-start p-2 font-sans text-brand-gray ~text-2xl/3xl">
          <span className="mb-[-.3rem] block">{names.firstName}</span>
          <span className="block">{names.lastName}</span>
        </h3>
      </div>
      {isFilled.link(skater.data.customizer_link) ? (
        <ButtonLink field={skater.data.customizer_link} size="sm">
          {COPY.buildTheirBoard}
        </ButtonLink>
      ) : (
        <ButtonLink href={DEFAULT_CUSTOMIZER_HREF} size="sm">
          {COPY.buildTheirBoard}
        </ButtonLink>
      )}
    </div>
  );
}
