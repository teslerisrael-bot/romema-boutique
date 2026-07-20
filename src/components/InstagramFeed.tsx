"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramFeedGrid } from "@/components/InstagramFeedGrid";
import type { InstagramPost } from "@/lib/instagram";

export function InstagramFeed() {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/instagram")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: InstagramPost[]) => {
        if (!cancelled) setPosts(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) setPosts([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="container-lux py-20 sm:py-28">
      <SectionHeading
        overline="עקבו אחרינו"
        title={`@${siteConfig.social.instagramHandle}`}
        description="הצטרפו לקהילת רוממה באינסטגרם — השראה יומיומית, סטיילינג והצצות לקולקציות חדשות."
      />

      {loading ? (
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square animate-pulse rounded-2xl bg-gradient-to-br from-warmgray-100 to-champagne-100"
            />
          ))}
        </div>
      ) : (
        <InstagramFeedGrid posts={posts} />
      )}
    </section>
  );
}
