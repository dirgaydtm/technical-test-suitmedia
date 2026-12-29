import Image from "next/image";

type BannerProps = {
  title: string;
  subtitle: string;
  image: string;
};

export function Banner({ title, subtitle, image }: BannerProps) {
  return (
    <section className="relative box-content h-[max(26vw,16rem)] pt-20 md:pt-25 [clip-path:polygon(0_0,100%_0,100%_calc(100%-9vw),0_100%)]">
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="motion-safe:parallax object-cover object-top brightness-60 [--parallax:40vh]"
      />
      <div className="motion-safe:parallax relative grid h-full place-content-center text-center text-white [--parallax:20vh]">
        <h1 className="text-4xl md:text-5xl">{title}</h1>
        <p className="mt-1 md:text-xl">{subtitle}</p>
      </div>
    </section>
  );
}
