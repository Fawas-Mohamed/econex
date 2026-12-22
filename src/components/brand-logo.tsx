import { useEffect, useState } from "react";
import { brand } from "../data/brand";

type LogoBackground = "auto" | "light" | "dark";

interface BrandLogoProps {
  background?: LogoBackground;
  className?: string;
  width?: number;
  height?: number;
}

export function BrandLogo({
  background = "auto",
  className,
  width = 190,
  height = 66,
}: BrandLogoProps) {
  const [themeDark, setThemeDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setThemeDark(root.classList.contains("dark"));
    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const useDarkVariant = background === "dark" || (background === "auto" && themeDark);
  const src = useDarkVariant ? brand.logos.onDark : brand.logos.onLight;

  return <img className={className} src={src} alt={brand.logoAlt} width={width} height={height} />;
}
