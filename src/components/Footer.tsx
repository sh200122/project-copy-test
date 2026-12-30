import { createClient } from "@/prismicio";
import Image from "next/image";
import React from "react";
import { Bounded } from "./Bounded";
import { FooterPhysics } from "./FooterPhysics";
import { SiteNavLinks } from "./SiteNavLinks";
import { asImageSrc } from "@prismicio/client";
import { FOOTER_PHOTO } from "@/lib/photos";

export default async function Footer() {
  const client = createClient();
  const settings = await client.getSingle("setting");
  const boardTextureURLs = settings.data.footer_skateboards
    .map((item) => asImageSrc(item.skateboard, { h: 600 }))
    .filter((url): url is string => Boolean(url));
  return (
    <footer className="bg-texture bg-zinc-900 text-white overflow-hidden">
      <div className="relative h-[75vh] ~p-10/16 md:aspect-auto">
        <Image
          src={FOOTER_PHOTO}
          alt="中国滑手在城市里玩滑板"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <FooterPhysics
          boardTextureURLs={boardTextureURLs}
          className="absolute inset-0 overflow-hidden"
        />
      </div>
      <Bounded as="nav">
        <ul className="flex flex-wrap justify-center gap-8 ~text-lg/xl">
          <SiteNavLinks items={settings.data.navigation} />
        </ul>
      </Bounded>
    </footer>
  );
}
