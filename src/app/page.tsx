// Enable React's client-side rendering
'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AuroraBackground } from '@/components/ui/aurora-background'
import { About3 } from '@/components/ui/about-3'
import { ContainerScroll } from '@/components/ui/container-scroll-animation'

export default function MarketingLanding() {
  return (
    <main className="min-h-screen bg-background">
      <AuroraBackground className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <header className="w-full px-8 py-6 flex justify-between items-center bg-transparent z-10">
          <div className="text-2xl font-bold text-black tracking-tight">AdFlock</div>
          <nav className="flex-1 flex justify-center">
            <ul className="flex gap-8 text-black font-medium text-base">
              <li><a href="#home" className="hover:text-blue-500 transition">Home</a></li>
              <li><a href="#about" className="hover:text-blue-500 transition">About</a></li>
              <li><a href="#services" className="hover:text-blue-500 transition">Services</a></li>
              <li><a href="#testimonials" className="hover:text-blue-500 transition">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-blue-500 transition">Contact</a></li>
            </ul>
          </nav>
          <div className="flex gap-4">
            <Link href="/login">
              <button className="px-4 py-2 rounded-md bg-white border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition shadow-sm">Client Portal</button>
            </Link>
            <Link href="#contact">
              <button className="px-4 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-sm">Get in Touch</button>
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <div className="flex-1 flex flex-col items-center justify-center relative pt-24 pb-32 px-4">
          <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto z-10">
            <span className="mb-6 inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-600 font-medium text-sm">Award-winning creative agency</span>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-black mb-4">
              We craft <span className="text-blue-500">digital experiences</span><br />that transform brands
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              Elevate your brand with our strategic approach to design, marketing, and digital innovation. We turn ideas into impactful realities.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="#work">
                <button className="px-6 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow">Our Work</button>
              </Link>
              <Link href="#contact">
                <button className="px-6 py-2 rounded-md bg-white border border-gray-300 text-gray-900 font-semibold hover:bg-gray-50 transition shadow">Get in Touch</button>
              </Link>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
            <span className="animate-bounce text-2xl text-blue-400">↓</span>
          </div>
        </div>
      </AuroraBackground>

      {/* About Section */}
      <About3
        title="Transforming Data into Insights"
        description="At AdFlock, we help businesses unlock the full potential of their marketing data. By connecting and analyzing all your digital marketing sources, we turn complex data into clear, actionable insights that drive smarter decisions and better results.
Our unique embedded analytics service gives you direct access to your performance data through a secure, interactive dashboard—so you can track campaigns, measure ROI, and optimize in real time."
        mainImage={{
          src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          alt: "placeholder",
        }}
        secondaryImage={{
          src: "https://shadcnblocks.com/images/block/placeholder-2.svg",
          alt: "placeholder",
        }}
        breakout={{
          src: "/images/logos/adflock_v2.png",
          alt: "logo",
          title: "The AdFlock Advantage",
          description:
            "Complete Marketing Visibility See all your marketing data in one place, from ad spend to conversions, across every channel. Actionable Insights, Not Just Reports We go beyond numbers—delivering strategic insights that fuel growth. Your Own Analytics Portal Log in anytime to view live dashboards, monitor performance, and share results with your team.",
          buttonText: "Discover more",
          buttonUrl: "https://domo.com",
        }}
        companiesTitle="Valued by clients worldwide"
      companies={[
        {
          src: "data:image/png;base64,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",
          alt: "Arc",
        },
        {
          src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-2.svg",
          alt: "Descript",
        },
        {
          src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-3.svg",
          alt: "Mercury",
        },
        {
          src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-4.svg",
          alt: "Ramp",
        },
        {
          src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-5.svg",
          alt: "Retool",
        },
        {
          src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-6.svg",
          alt: "Watershed",
        },
        ]}
        achievementsTitle="Our Impact in Numbers"
        achievementsDescription="We've helped businesses across various industries achieve remarkable results through data-driven insights and advanced analytics."
        achievements={[
          { label: "Data Points Analyzed", value: "1B+" },
          { label: "Client Success Rate", value: "99%" },
          { label: "Time Saved", value: "60%" },
          { label: "ROI Improvement", value: "3x" },
        ]}
      />

      {/* Scroll Animation Section */}
      <div className="flex flex-col overflow-hidden">
        <ContainerScroll
          titleComponent={
            <>
              <h1 className="text-4xl font-semibold text-black dark:text-white">
                Experience the power of <br />
                <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                  Embedded Analytics
                </span>
              </h1>
            </>
          }
        >
          <Image
            src="/images/logos/dashboard.png"
            alt="Data visualization dashboard"
            width={1400}
            height={720}
            className="mx-auto rounded-2xl object-cover h-full object-center"
            priority
          />
        </ContainerScroll>
      </div>
    </main>
  )
}
