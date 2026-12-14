
"use client";

import { Logo } from "@/components/logo";
import {
  FaFacebook,
  FaXTwitter,
  FaInstagram,
  FaLinkedin,
  FaThreads,
  FaSnapchat,
  FaWhatsapp,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa6";
import {
  AppStoreButton,
  GooglePlayButton,
} from "@/components/app-store/app-store-buttons";
import Link from "next/link";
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
  threads: "https://www.threads.com/@sellexcommerce",
  snapchat: "https://www.snapchat.com/@sellexcommerce",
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
            icon={<FaFacebook className="text-xl" />}
            label="Facebook icon"
          />

          <SocialIconButton
            href={socialLinks.twitter}
            icon={<FaXTwitter className="text-xl" />}
            label="X icon"
          />

          <SocialIconButton
            href={socialLinks.instagram}
            icon={<FaInstagram className="text-xl" />}
            label="Instagram icon"
          />

          <SocialIconButton
            href={socialLinks.linkedin}
            icon={<FaLinkedin className="text-xl" />}
            label="LinkedIn icon"
          />

          <SocialIconButton
            href={socialLinks.threads}
            icon={<FaThreads className="text-xl" />}
            label="Threads icon"
          />

          <SocialIconButton
            href={socialLinks.snapchat}
            icon={<FaSnapchat className="text-xl" />}
            label="Snapchat icon"
          />

          <SocialIconButton
            href={socialLinks.whatsapp}
            icon={<FaWhatsapp className="text-xl" />}
            label="WhatsApp icon"
          />

          <SocialIconButton
            href={socialLinks.tiktok}
            icon={<FaTiktok className="text-xl" />}
            label="TikTok icon"
          />

          <SocialIconButton
            href={socialLinks.youtube}
            icon={<FaYoutube className="text-xl" />}
            label="YouTube icon"
          />
        </div>
      </div>

      <div className="pt-4 border-t border-border text-muted-foreground">
        <p className="text-xs text-center">
          © 2010–{getCurrentYear()}{" "}
          <Link
            href="https://www.linkedin.com/company/exciteinnovation"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold transition-colors hover:text-foreground"
          >
            Excite! Innovation Limited
          </Link>{" "}
          (Kenya), Excite! Innovation Incorporated (Delaware, USA), and their
          affiliates. All rights reserved.
          {" "}
          <strong>Sellex</strong> is a proprietary digital commerce ecosystem
          developed by Excite! Innovation, comprising <strong>Sellex Commerce,
          Sellex Shopper, Sellex Admin, Sellex Rider, Sellex Logistics</strong>,
          and associated products, services, and digital experiences. The
          ecosystem operates through Sellex Commerce Ltd (Kenya) and Sellex
          Commerce Inc. (Delaware, USA). All intellectual property rights are
          reserved. All third-party trademarks, service marks, and trade names
          remain the property of their respective owners.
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
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
    >
      {icon}
    </a>
  );
}
