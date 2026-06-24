import { useState } from "react";

interface Props {
  name: string;
  websiteUrl?: string;
  fallbackUrl?: string;
  size?: number;
  className?: string;
}

export function CompanyLogo({ name, websiteUrl, fallbackUrl, size = 40, className }: Props) {
  const key = import.meta.env.VITE_LOGO_DEV_PUBLISHABLE_KEY as string | undefined;
  const domain = websiteUrl?.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  const logoDevUrl =
    key && domain ? `https://img.logo.dev/${domain}?token=${key}&size=${size * 2}` : null;

  const sources = [logoDevUrl, fallbackUrl].filter(Boolean) as string[];
  const [idx, setIdx] = useState(0);
  const src = sources[idx];

  if (!src) {
    return (
      <div
        className={`flex items-center justify-center rounded-md bg-muted font-heading font-semibold text-foreground ${className ?? ""}`}
        style={{ width: size, height: size, fontSize: size * 0.4 }}
      >
        {name?.charAt(0).toUpperCase() || "?"}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} logo`}
      width={size}
      height={size}
      className={`rounded-md object-contain bg-white ${className ?? ""}`}
      onError={() => setIdx((i) => i + 1)}
    />
  );
}
