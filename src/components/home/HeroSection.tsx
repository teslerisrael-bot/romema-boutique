"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function HeroSection() {
  return (
    <section className="hero-section w-full">
      <div className="hero-stage">
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/hero.jpg" />
          <img
            src="/images/hero-mobile.png"
            alt="מטפחות וכיסויי ראש יוקרתיים מבוטיק רוממה"
            width={681}
            height={1024}
            className="hero-bg hero-image-fade-in"
            decoding="async"
            fetchPriority="high"
            draggable={false}
          />
        </picture>
        <div className="grain absolute inset-0 z-[2]" aria-hidden="true" />
        <div className="hero-content">
          <HeroCopy />
        </div>
      </div>

      <div className="hero-marquee border-t border-warmgray-200 bg-white py-3">
        <div className="flex gap-12 overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee-rtl gap-12 text-base font-medium text-warmgray-600 sm:text-sm">
            {Array.from({ length: 2 }).map((_, g) => (
              <div key={g} className="flex gap-12">
                <span>✦ משלוח חינם בהזמנה מעל {siteConfig.shipping.freeShippingThreshold} ₪</span>
                <span>✦ אריזת מתנה בכל קניה</span>
                <span>✦ 100% עבודת יד</span>
                <span>✦ החזרה תוך 14 יום</span>
                <span>✦ ייעוץ אישי בוואטסאפ</span>
                <span>✦ תשלום מאובטח</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroCopy() {
  return (
    <div className="hero-copy">
      <div className="hero-headline-block">
        <div className="hero-overline-group hero-fade-in">
          <p className="hero-overline label-overline">בוטיק יוקרה לכיסויי ראש</p>
          <div className="hero-star-divider hero-fade-in-delay-1" aria-hidden="true">
            <span className="hero-star-divider-line" />
            <span className="hero-star-divider-star">✦</span>
            <span className="hero-star-divider-line" />
          </div>
        </div>

        <h1 className="hero-fade-in hero-fade-in-delay-1 hero-title">
          <span className="hero-title-gold block text-balance">רבות בנות עשו חיל</span>
          <span className="hero-title-accent mt-1 block text-balance sm:mt-1.5">ואת עלית על כולנה</span>
        </h1>
      </div>

      <div className="hero-fade-in hero-fade-in-delay-2 hero-subtitle" dir="ltr">
        <h2 className="hero-brand-title">ROMEMA</h2>
        <p className="hero-brand-line">Luxury in every detail.</p>
        <p className="hero-brand-line">Confidence in every look.</p>
        <p className="hero-brand-line">Elegance in every woman.</p>
      </div>

      <div className="hero-fade-in hero-fade-in-delay-3 hero-actions">
        <Link href="/shop" className="btn hero-btn-primary">
          לכל הקולקציה ←
        </Link>
        <Link href="/about" className="btn hero-btn-secondary">
          הסיפור שלי
        </Link>
      </div>
    </div>
  );
}
