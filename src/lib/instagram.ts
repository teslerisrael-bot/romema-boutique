import { siteConfig } from "@/lib/config";

export type InstagramPost = {
  id: string;
  shortcode: string;
  imageUrl: string;
  caption: string;
  permalink: string;
};

const IG_APP_ID = "936619743392459";
const FETCH_TIMEOUT_MS = 4000;

type InstagramApiNode = {
  id: string;
  shortcode: string;
  display_url?: string;
  thumbnail_src?: string;
  edge_media_to_caption?: {
    edges?: Array<{ node?: { text?: string } }>;
  };
};

type InstagramProfileResponse = {
  data?: {
    user?: {
      edge_owner_to_timeline_media?: {
        edges?: Array<{ node: InstagramApiNode }>;
      };
    };
  };
};

function mapNode(node: InstagramApiNode): InstagramPost {
  return {
    id: node.id,
    shortcode: node.shortcode,
    imageUrl: node.display_url ?? node.thumbnail_src ?? "",
    caption: node.edge_media_to_caption?.edges?.[0]?.node?.text ?? "",
    permalink: `https://www.instagram.com/p/${node.shortcode}/`,
  };
}

function instagramHeaders(handle: string): HeadersInit {
  return {
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "X-IG-App-ID": IG_APP_ID,
    "X-Requested-With": "XMLHttpRequest",
    Accept: "*/*",
    "Accept-Language": "he-IL,he;q=0.9,en-US;q=0.8,en;q=0.7",
    Referer: `https://www.instagram.com/${handle}/`,
    Origin: "https://www.instagram.com",
    "Sec-Fetch-Dest": "empty",
    "Sec-Fetch-Mode": "cors",
    "Sec-Fetch-Site": "same-origin",
  };
}

export async function getInstagramPosts(limit = 6): Promise<InstagramPost[]> {
  const handle = siteConfig.social.instagramHandle;

  try {
    const response = await fetch(
      `https://www.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(handle)}`,
      {
        headers: instagramHeaders(handle),
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) return [];

    const data = (await response.json()) as InstagramProfileResponse;
    const edges = data.data?.user?.edge_owner_to_timeline_media?.edges ?? [];

    return edges
      .map(({ node }) => mapNode(node))
      .filter((post) => post.imageUrl)
      .slice(0, limit);
  } catch {
    return [];
  }
}
