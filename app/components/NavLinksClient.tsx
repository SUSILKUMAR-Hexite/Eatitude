'use client';
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type LinkType = {url: string, name: string}

export const NavLinksClient = ({links}: {links: LinkType[]}) => {
    const path = usePathname();

    return (
        <ul className="gap-4 justify-center flex-wrap hidden md:flex header-links">
            {links.map(({url, name}, index: number) => (
            <li className={clsx("px-2 text-xs lg:text-sm", {'active': path === url})} key={`header-link-${index}`}>
              <Link className={`tracking-wider highlight`}
               href={url}>
                {name}
              </Link>
            </li>
            ))}
          </ul>
    )
}