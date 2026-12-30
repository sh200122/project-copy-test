import Link from "next/link";
import { translateNavLabel } from "@/lib/copy";
import { resolveNavHref } from "@/lib/site";

type NavItem = {
  link: {
    text?: string | null;
  };
};

export function SiteNavLinks({
  items,
  linkClassName,
}: {
  items: NavItem[];
  linkClassName?: string;
}) {
  return (
    <>
      {items.map((item) => {
        const label = item.link.text ?? "";
        return (
          <li key={label}>
            <Link href={resolveNavHref(label)} className={linkClassName}>
              {translateNavLabel(label)}
            </Link>
          </li>
        );
      })}
    </>
  );
}
