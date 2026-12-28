import Image from "next/image";

type BrandLogoProps = {
  priority?: boolean;
};

export function BrandLogo({ priority = false }: BrandLogoProps) {
  return (
    <>
      <Image
        src="/images/innovista-logo-light-header-1200w.png"
        alt="Innovista Solution"
        width={1200}
        height={268}
        priority={priority}
        sizes="(max-width: 650px) 190px, 240px"
        className="brand-logo-img brand-logo-light"
      />
      <Image
        src="/images/innovista-logo-dark-header-1200w.png"
        alt="Innovista Solution"
        width={1200}
        height={276}
        priority={priority}
        sizes="(max-width: 650px) 190px, 240px"
        className="brand-logo-img brand-logo-dark"
      />
    </>
  );
}
