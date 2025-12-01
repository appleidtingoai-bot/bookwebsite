import Link from "next/link"
import { StyledImage } from "@/components/styled-image"

export function Hero() {
  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-white dark:from-gray-900 to-gray-50 dark:to-gray-950">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="flex flex-col justify-center order-2 md:order-1">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white text-balance">
              AGAINST THE ODDS
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 text-balance">
              My Journey Through Storms and Triumphs
              <br />
              <strong className="text-gray-900 dark:text-white">by Dozy Mmobuosi</strong>
            </p>
            <Link
              href="#buy"
              className="inline-block bg-white text-red-600 hover:bg-red-50 dark:bg-white dark:text-red-600 dark:hover:bg-red-50 px-6 sm:px-8 py-2 sm:py-3 rounded-lg transition font-medium w-fit"
            >
              Buy Now
            </Link>
          </div>

          <div className="order-1 md:order-2 flex justify-center md:justify-end w-full">
            <div className="w-full max-w-[250px] xs:max-w-[280px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[450px] xl:max-w-[500px]">
              <StyledImage
                src="/images/sharp.jpeg"
                alt="Against The Odds Book Cover"
                width={500}
                height={700}
                variant="book"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
