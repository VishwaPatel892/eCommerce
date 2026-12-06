import Image from "next/image";
import Link from "next/link";

const philosophyPillars = [
  {
    title: "Timeless Design",
    description:
      "Clean silhouettes and balanced proportions designed to feel effortless today and iconic decades from now.",
    image: "/images/jewellery/ring-classic-gold.jpg",
  },
  {
    title: "Fine Craftsmanship",
    description:
      "Every prong, clasp, and link is shaped with care so each stone catches light from every angle.",
    image: "/images/jewellery/necklace-marquise-pear.jpg",
  },
  {
    title: "Exceptional Quality",
    description:
      "Lustrous pearls, radiant diamonds, and warm gold finishes chosen for enduring beauty and daily comfort.",
    image: "/images/jewellery/earrings-pearl-drop.jpg",
  },
  {
    title: "Meaningful Moments",
    description:
      "Pieces created to mark engagements, anniversaries, celebrations, and quiet personal milestones.",
    image: "/images/jewellery/gifting.png",
  },
];

const craftsmanshipSteps = [
  {
    title: "Setting & Proportion",
    caption: "Careful stone placement for maximum brilliance.",
    image: "/images/jewellery/ring-pave-solitaire.jpg",
  },
  {
    title: "Diamond Detailing",
    caption: "Precision micro-pavé alignment along delicate bands.",
    image: "/images/jewellery/ring-pave-front.jpg",
  },
  {
    title: "Warm Gold Finishing",
    caption: "Mirror-polished surfaces with soft champagne warmth.",
    image: "/images/jewellery/bangle-floral-diamond.jpg",
  },
  {
    title: "Final Presentation",
    caption: "Inspected and dressed in our signature keepsake box.",
    image: "/images/jewellery/pendals.png",
  },
];

const brandValues = [
  {
    name: "Quality",
    note: "Thoughtfully selected stones and enduring precious metals.",
  },
  {
    name: "Elegance",
    note: "Refined designs that elevate both everyday and formal moments.",
  },
  {
    name: "Trust",
    note: "Transparent pricing, clear details, and attentive care.",
  },
  {
    name: "Timelessness",
    note: "Silhouettes created to outlast passing seasonal trends.",
  },
  {
    name: "Customer Experience",
    note: "Seamless discovery, thoughtful gifting, and lasting support.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F8F3ED] text-[#30251F]">
      {/* 1. Hero Section – Centered Editorial Story Header */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-[0.28em] text-[#B89565] uppercase">
            OUR STORY
          </span>
          <h1 className="font-serif-luxury mx-auto mt-3 max-w-3xl text-4xl leading-tight font-semibold text-[#30251F] sm:text-6xl">
            More Than Jewellery. A Story of Elegance.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#5C493E] sm:text-base">
            Discover a world where timeless design meets meaningful moments.
            Every piece reflects beauty, emotion and the art of fine jewellery.
          </p>
          <div className="mt-7">
            <a
              href="#brand-intro"
              className="inline-block rounded-lg bg-[#30251F] px-7 py-3 text-xs font-semibold tracking-wider text-[#F8F3ED] uppercase transition-colors hover:bg-[#B89565]"
            >
              Discover Our Story
            </a>
          </div>
        </div>

        {/* Asymmetrical Two-Photo Editorial Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E7DDD2] md:col-span-7">
            <Image
              src="/images/jewellery/about-model-5.jpg"
              alt="AURELLE Fine Jewellery Story"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover object-top"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7DDD2] md:col-span-5 md:aspect-auto">
            <Image
              src="/images/jewellery/about-model-1.jpg"
              alt="AURELLE Bridal Heritage Portrait"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* 2. Brand Introduction */}
      <section
        id="brand-intro"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6"
      >
        <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#E7DDD2] bg-[#FFFCF8] p-6 shadow-xs md:grid-cols-12 md:p-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E7DDD2] md:col-span-6">
            <Image
              src="/images/jewellery/about-model-4.jpg"
              alt="The Art of Timeless Beauty"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>

          <div className="md:col-span-6">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
              Philosophy &amp; Inspiration
            </span>
            <h2 className="font-serif-luxury mt-2 text-3xl font-semibold text-[#30251F] sm:text-4xl">
              The Art of Timeless Beauty
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C493E] sm:text-base">
              AURELLE was born from a simple belief: fine jewellery should feel
              personal, effortless, and enduring. Inspired by soft champagne
              light, architectural simplicity, and cherished life milestones,
              our pieces are designed to become quiet heirlooms.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#5C493E] sm:text-base">
              Whether chosen to celebrate a lifelong promise or to bring warmth
              to an ordinary morning, every ring, necklace, bracelet, and pair
              of earrings is crafted with devotion to lasting beauty and
              customer care.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Our Philosophy (4 Pillars) */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="border-b border-[#E7DDD2] pb-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
            What Guides Us
          </span>
          <h2 className="font-serif-luxury mt-1 text-3xl font-semibold text-[#30251F] sm:text-4xl">
            Our Philosophy
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {philosophyPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group overflow-hidden rounded-xl border border-[#E7DDD2] bg-[#FFFCF8] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-square overflow-hidden bg-[#E9D8C5]/40">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-serif-luxury text-xl font-semibold text-[#30251F]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6B5B50]">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Craftsmanship Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rounded-2xl border border-[#E7DDD2] bg-[#FFFCF8] p-6 shadow-xs sm:p-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
              Attention to Detail
            </span>
            <h2 className="font-serif-luxury mt-1 text-3xl font-semibold text-[#30251F] sm:text-4xl">
              Every Detail Tells a Story.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C493E]">
              True elegance lives in the details you feel every time you wear a
              piece—from balanced stone settings and smooth inner bands to the
              warm lustre of finished gold.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {craftsmanshipSteps.map((step) => (
              <div
                key={step.title}
                className="group overflow-hidden rounded-xl border border-[#E7DDD2] bg-[#F8F3ED]"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif-luxury text-lg font-semibold text-[#30251F]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#6B5B50]">{step.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Brand Values */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="border-b border-[#E7DDD2] pb-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
            Our Promise
          </span>
          <h2 className="font-serif-luxury mt-1 text-3xl font-semibold text-[#30251F] sm:text-4xl">
            Brand Values
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {brandValues.map((value, index) => (
            <div
              key={value.name}
              className="rounded-xl border border-[#E7DDD2] bg-[#FFFCF8] p-5"
            >
              <span className="text-xs font-semibold text-[#B89565]">
                0{index + 1}
              </span>
              <h3 className="font-serif-luxury mt-2 text-xl font-semibold text-[#30251F]">
                {value.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B5B50]">
                {value.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Closing Campaign Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-[#E7DDD2]">
          <div className="relative min-h-[340px] w-full sm:min-h-[400px]">
            <Image
              src="/images/jewellery/about-model-2.jpg"
              alt="Jewellery is not just worn. It is remembered."
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#30251F]/85 via-[#30251F]/55 to-transparent" />
            <div className="relative z-10 flex h-full min-h-[340px] max-w-xl flex-col justify-center p-8 text-[#F8F3ED] sm:min-h-[400px] sm:p-14">
              <h2 className="font-serif-luxury text-3xl leading-tight font-semibold sm:text-5xl">
                Jewellery is not just worn. It is remembered.
              </h2>
              <p className="mt-3 text-sm text-[#E9D8C5] sm:text-base">
                Find the pieces that become part of your story.
              </p>
              <div className="mt-7">
                <Link
                  href="/collections"
                  className="inline-block rounded-lg bg-[#F8F3ED] px-7 py-3 text-xs font-semibold tracking-wider text-[#30251F] uppercase transition-colors hover:bg-[#E9D8C5]"
                >
                  Explore Our Collections
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
