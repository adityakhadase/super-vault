import * as cheerio from 'cheerio';

export const isGenericInstagramAsset = (imgUrl?: string | null): boolean => {
  if (!imgUrl) return true;
  const lower = imgUrl.toLowerCase();
  return (
    lower.includes('static.cdninstagram.com') ||
    lower.includes('rsrc.php') ||
    lower.includes('s2/favicons') ||
    lower.includes('/images/instagram') ||
    lower.includes('instagram.com/static') ||
    lower.startsWith('data:image/svg')
  );
};

export const isGenericInstagramTitle = (title?: string | null): boolean => {
  if (!title) return true;
  const t = title.trim().toLowerCase();
  return (
    !t ||
    t === 'instagram' ||
    t === 'instagram reel' ||
    t.includes('login • instagram') ||
    t.includes('log in • instagram') ||
    t.includes('create an account or log in to instagram')
  );
};

export async function scrapeInstagramMetadata(url: string): Promise<{
  title: string;
  thumbnailUrl: string | null;
}> {
  let title = '';
  let thumbnailUrl: string | null = null;

  const browserHeaders = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    'Accept-Language': 'en-US,en;q=0.9',
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
  };

  // 1. Try Instagram /embed/captioned/ endpoint first (best source for cover image + caption)
  const codeMatch = url.match(/instagram\.com\/(?:reel|reels|p|tv)\/([^/?#]+)/i);
  if (codeMatch && codeMatch[1]) {
    const shortcode = codeMatch[1];
    const embedCandidates = [
      `https://www.instagram.com/reel/${shortcode}/embed/captioned/`,
      `https://www.instagram.com/p/${shortcode}/embed/captioned/`,
      `https://www.instagram.com/reel/${shortcode}/embed/`,
    ];

    for (const embedUrl of embedCandidates) {
      if (thumbnailUrl && !isGenericInstagramTitle(title)) break;
      try {
        const embedRes = await fetch(embedUrl, { headers: browserHeaders });
        if (!embedRes.ok) continue;
        const embedHtml = await embedRes.text();
        const $e = cheerio.load(embedHtml);

        if (!thumbnailUrl) {
          const embedImg =
            $e('img.EmbeddedMediaImage').attr('src') ||
            $e('.EmbedMedia img').attr('src') ||
            $e('img[src*="cdninstagram.com"], img[src*="fbcdn.net"]')
              .toArray()
              .map((el) => $e(el).attr('src') || '')
              .find((src) => src && !src.includes('s150x150') && !isGenericInstagramAsset(src));

          if (embedImg && !isGenericInstagramAsset(embedImg)) {
            thumbnailUrl = embedImg;
          } else {
            const jsonMatch =
              embedHtml.match(/"display_url"\s*:\s*"([^"]+)"/) ||
              embedHtml.match(/"thumbnail_src"\s*:\s*"([^"]+)"/) ||
              embedHtml.match(/"thumbnail_url"\s*:\s*"([^"]+)"/);
            if (jsonMatch && jsonMatch[1]) {
              const decoded = jsonMatch[1].replace(/\\u0026/g, '&').replace(/\\\//g, '/');
              if (!isGenericInstagramAsset(decoded)) {
                thumbnailUrl = decoded;
              }
            }
          }
        }

        if (isGenericInstagramTitle(title)) {
          const captionText =
            $e('.Caption').clone().children('.CaptionUsername').remove().end().text().trim() ||
            $e('.Caption').text().trim();
          if (captionText && !isGenericInstagramTitle(captionText)) {
            title = captionText;
          }
        }
      } catch (err) {
        console.error('Instagram embed scrape error:', err);
      }
    }
  }

  // 2. Fallback: Crawler User-Agent OpenGraph scrape
  if (!thumbnailUrl || isGenericInstagramTitle(title)) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
          'Accept-Language': 'en-US,en;q=0.9',
        },
      });
      if (res.ok) {
        const html = await res.text();
        const $ = cheerio.load(html);

        if (isGenericInstagramTitle(title)) {
          const ogDesc = $('meta[property="og:description"]').attr('content');
          const ogTitle = $('meta[property="og:title"]').attr('content') || $('title').text();
          const candidateTitle = (ogDesc || ogTitle || '').trim();
          if (!isGenericInstagramTitle(candidateTitle)) {
            title = candidateTitle;
          }
        }

        if (!thumbnailUrl) {
          const candidate =
            $('meta[property="og:image"]').attr('content') ||
            $('meta[property="og:image:secure_url"]').attr('content') ||
            $('meta[name="twitter:image"]').attr('content');
          if (candidate && !isGenericInstagramAsset(candidate)) {
            thumbnailUrl = candidate;
          }
        }
      }
    } catch (err) {
      console.error('Instagram OG scrape error:', err);
    }
  }

  // 3. Fallback: Microlink public metadata API
  if (!thumbnailUrl || isGenericInstagramTitle(title)) {
    try {
      const microRes = await fetch(
        `https://api.microlink.io/?url=${encodeURIComponent(url)}`,
        { headers: { Accept: 'application/json' } }
      );
      if (microRes.ok) {
        const microJson = await microRes.json();
        const data = microJson?.data;
        if (data) {
          if (!thumbnailUrl && data.image?.url && !isGenericInstagramAsset(data.image.url)) {
            thumbnailUrl = data.image.url;
          }
          if (isGenericInstagramTitle(title)) {
            const candidateTitle = (data.description || data.title || '').trim();
            if (!isGenericInstagramTitle(candidateTitle)) {
              title = candidateTitle;
            }
          }
        }
      }
    } catch (err) {
      console.error('Microlink fallback error:', err);
    }
  }

  return {
    title: !isGenericInstagramTitle(title) ? title : 'Instagram Reel',
    thumbnailUrl,
  };
}
