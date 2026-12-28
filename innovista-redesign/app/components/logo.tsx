import Image from "next/image";

type LogoProps = {
  priority?: boolean;
};

export function Logo({ priority = false }: LogoProps) {
  return (
    <>
      <Image
        src="/images/innovista-logo-light-full-1600w.png"
        alt="Innovista Solution"
        width={1600}
        height={582}
        priority={priority}
        sizes="(max-width: 650px) 190px, 240px"
        className="logo-img logo-light"
      />
      <Image
        src="/images/innovista-logo-dark-full-1600w.png"
        alt="Innovista Solution"
        width={1600}
        height={587}
        priority={priority}
        sizes="(max-width: 650px) 190px, 240px"
        className="logo-img logo-dark"
      />
    </>
  );
}

export default Logo;
