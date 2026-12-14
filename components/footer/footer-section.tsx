
"use client";

import { Logo } from "@/components/logo";
import {
  FaFacebook,
  FaXTwitter,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa6";
import {
  AppStoreButton,
  GooglePlayButton,
} from "@/components/app-store/app-store-buttons";
import Link from "next/link";
import { Button } from "../ui/button";
import { getCurrentYear } from "@/lib/utils";

const links = [
  "Overview",
  "Features",
  "Blog",
  "Pricing",
  "Support",
  "FAQs",
  "Privacy",
  "Ts & Cs",
  "Legal",
  "Team",
  "Careers",
  "Resources",
];

const socialLinks = {
  facebook: "https://www.facebook.com/SellexCommerce",
  twitter: "https://x.com/SellexCommerce",
  instagram: "https://www.instagram.com/SellexCommerce/",
  linkedin: "https://www.linkedin.com/company/SellexCommerce",
  whatsapp: "https://www.whatsapp.com/channel/0029Vb9IjWmIN9ilVu6pPF1f",
  tiktok: "https://www.tiktok.com/@SellexCommerce",
  youtube: "https://www.youtube.com/@SellexCommerce",
};

export function Footer() {
  return (
    <div className="w-full pb-12 flex flex-col gap-8">
      {/* Brand + app distribution CTA */}
      <div className="pt-4 flex flex-row items-center justify-between gap-4">
        <Logo />
        <MobileAppButtons />
      </div>

      <div className="flex flex-col gap-12">
        <div className="grid grid-cols-4 justify-items-start gap-4 text-muted-foreground sm:grid-cols-[repeat(auto-fit,minmax(4rem,1fr))] sm:gap-8 lg:justify-items-center">
          {links.map((pathname) => (
            <Link
              key={pathname}
              href="#"
              className="text-base font-medium text-center"
            >
              {pathname}
            </Link>
          ))}
        </div>

        {/* Social links */}
        <div className="h-6 flex gap-6 justify-center">
          <SocialIconButton
            href={socialLinks.facebook}
            icon={<FaFacebook className="text-2xl" />}
            label="Facebook icon"
          />

          <SocialIconButton
            href={socialLinks.twitter}
            icon={<FaXTwitter className="text-2xl" />}
            label="X icon"
          />

          <SocialIconButton
            href={socialLinks.instagram}
            icon={<FaInstagram className="text-2xl" />}
            label="Instagram icon"
          />

          <SocialIconButton
            href={socialLinks.linkedin}
            icon={<FaLinkedin className="text-2xl" />}
            label="LinkedIn icon"
          />

          <SocialIconButton
            href={socialLinks.whatsapp}
            icon={<FaWhatsapp className="text-2xl" />}
            label="WhatsApp icon"
          />

          <SocialIconButton
            href={socialLinks.tiktok}
            icon={<FaTiktok className="text-2xl" />}
            label="TikTok icon"
          />

          <SocialIconButton
            href={socialLinks.youtube}
            icon={<FaYoutube className="text-2xl" />}
            label="YouTube icon"
          />
        </div>
      </div>

      <div className="pt-4 border-t border-border text-muted-foreground">
        <p className="text-xs text-center">
          © 2010 - {getCurrentYear()} Paul Mbingu and/or Excite! Innovation
          Limited. All rights reserved. All other trademarks, service marks, and
          company names are the property of their respective owners.{" "}
          <Link
            href="https://www.linkedin.com/company/exciteinnovation"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold transition-colors hover:text-foreground"
          >
            Excite! Innovation Limited
          </Link>{" "}
          is a Premier Digital Product Innovation Company that specializes in
          UIUX Research, Design & Software Engineering. Sellex Commerce is an
          intellectual property designed & built by{" "}
          <Link
            href="https://www.linkedin.com/in/paulxmbingu/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold transition-colors hover:text-foreground"
          >
            Paul Mbingu
          </Link>{" "}
          for Excite! Innovation Limited. Special thanks to{" "}
          <Link
            href="https://www.linkedin.com/in/denil-anyonyi/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold transition-colors hover:text-foreground"
          >
            Denil Anyonyi
          </Link>
          ,{" "}
          <Link
            href="https://www.linkedin.com/in/adamswonder/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold transition-colors hover:text-foreground"
          >
            Wonder Adams
          </Link>
          ,{" "}
          <Link
            href="https://www.linkedin.com/in/pauline-wanjiku-669500205/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold transition-colors hover:text-foreground"
          >
            Pauline Wanjiru
          </Link>
          , and{" "}
          <Link
            href="https://www.linkedin.com/in/andrew-muatha-6a61421b9/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold transition-colors hover:text-foreground"
          >
            Andrew Muatha
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

export const MobileAppButtons = () => {
  const APP_STORE_URL = "https://apps.apple.com/us/app";
  const GOOGLE_PLAY_URL = "https://play.google.com/store/apps";

  return (
    <div className="flex flex-col gap-2 shrink-0">
      <AppStoreButton
        size="md"
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
      />
      <GooglePlayButton
        size="md"
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
      />
    </div>
  );
};

type SocialIconButtonProps = {
  href: string;
  icon: React.ReactNode;
  label?: string;
};

function SocialIconButton({
  href,
  icon,
  label = "social link",
}: SocialIconButtonProps) {
  const handleClick = () => {
    if (!href) return;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      aria-label={label}
      className="w-6 h-6 text-muted-foreground hover:text-foreground hover:cursor-pointer"
    >
      {icon}
    </Button>
  );
}
