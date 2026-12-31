"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { newsArticles } from "@/data/news";

export default function RecentNewsSection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const moveCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    const container = carouselRef.current;

    const distance = container.clientWidth * 0.8;

    container.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-white py-10 sm:py-12">

      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <h2 className="
          mb-4
          text-3xl
          font-normal
          text-[#222222]
          sm:text-4xl
        ">
          Recent News
        </h2>

        {/* Carousel Container */}
        <div className="
            relative
            rounded-md
            border
            border-[#D5D5D5]
            shadow-sm
            !px-10
            sm:p-3
            lg:p-4
          ">
          {/* News Cards */}
          <div
            ref={carouselRef}
            className="
                flex
                gap-8
                overflow-x-auto
                scroll-smooth
                snap-x
                snap-mandatory
                !mx-10
                !px-2
                py-5
                sm:px-8
                lg:px-10
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
          >

            {newsArticles.map((news) => (

              <article
                key={news.slug}
                className="
                    flex
                    min-w-[85%]
                    snap-start
                    flex-col
                    sm:min-w-[48%]
                    lg:min-w-[calc((100%-72px)/4)]
                  "
              >

                {/* Image and Title */}
                <Link
                  href={`/newsroom/${news.slug}`}
                  className="block"
                >

                  <div className="
                    relative
                    mb-4
                    h-[170px]
                    w-full
                    overflow-hidden
                    bg-white
                  ">

                    <Image
                      src={news.image}
                      alt={news.title}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 48vw, 25vw"
                      className="object-contain"
                    />

                  </div>

                  <h3 className="
                      text-center
                      text-[15px]
                      font-normal
                      leading-[1.4]
                      !text-[#337ab7]
                      !transition-all
                      !duration-200
                      !hover:text-[#234f75]
                      !sm:text-base
                    ">
                      {news.title}
                    </h3>
                </Link>

                {/* Description */}
                <p className="
                      mt-2
                      !text-[14px]
                      leading-[1.2]
                      text-[#555555]
                      sm:text-sm
                    ">
                      {news.description}
                    </p>
                {/* Press Release */}
                <Link
                    href={`/newsroom/${news.slug}`}
                    className="
                      mt-6
                      inline-block
                      w-fit
                      text-[13px]
                      font-normal
                      text-[#5185A9]
                      transition-colors
                      duration-200
                      hover:text-[#174F7D]
                      hover:underline
                      sm:text-sm
                    "
                  >
                    Press Release
                  </Link>

              </article>

            ))}

          </div>

          {/* Previous Button */}
          <button
            onClick={() => moveCarousel("left")}
            aria-label="Previous news"
            className="
              absolute
              left-0
              top-1/2
              z-10
              flex
              h-20
              w-10
              -translate-y-1/2
              items-center
              justify-center
              rounded-r-lg
              bg-[#D0D0D0]
              text-4xl
              text-white
              shadow
              transition-colors
              hover:bg-[#AFAFAF]
            "
          >
            ‹
          </button>

          {/* Next Button */}
          <button
            onClick={() => moveCarousel("right")}
            aria-label="Next news"
            className="
              absolute
              right-0
              top-1/2
              z-10
              flex
              h-20
              w-10
              -translate-y-1/2
              items-center
              justify-center
              rounded-l-lg
              bg-[#D0D0D0]
              text-4xl
              text-white
              shadow
              transition-colors
              hover:bg-[#AFAFAF]
            "
          >
            ›
          </button>

        </div>

      </div>

    </section>
  );
}
