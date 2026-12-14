import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

type BrandLinkProps = {
  className?: string;
  logoClassName?: string;
  logoSize?: number;
  nameClassName?: string;
  nameStyle?: CSSProperties;
  nameTag?: "span" | "h1";
  subtitle?: string;
  subtitleClassName?: string;
  textClassName?: string;
};

export default function BrandLink({
  className,
  logoClassName,
  logoSize = 42,
  nameClassName,
  nameStyle,
  nameTag = "span",
  subtitle,
  subtitleClassName,
  textClassName,
}: BrandLinkProps) {
  const Name = nameTag;

  return (
    <Link href="/" className={className}>
      <Image
        src="/assets/images/apartment-sewa-logo.png"
        alt=""
        width={logoSize}
        height={logoSize}
        className={`brand-logo-image ${logoClassName ?? ""}`}
      />
      <div className={textClassName}>
        <Name className={nameClassName} style={nameStyle}>
          Apartment Sewa
        </Name>
        {subtitle && <span className={subtitleClassName}>{subtitle}</span>}
      </div>
    </Link>
  );
}
