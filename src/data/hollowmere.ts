const HIGGS_RESIZER = "https://images.higgs.ai/";
const SOURCE = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";

// These are the original generation assets, served through the same resizer.
// Keeping the URLs external also means the site does not duplicate large images.
const asset = (file: string, width = 2400) =>
  `${HIGGS_RESIZER}?default=1&output=webp&url=${encodeURIComponent(
    `${SOURCE}${file}`,
  )}&w=${width}&q=85`;

export const HOLLOWMERE_ASSETS = {
  hero: asset(
    "hf_20261029_023809_d6836117-c958-4680-aa43-1e1973fbc17c.png",
  ),
  story: asset(
    "hf_20261029_023812_40e3f5f5-a613-4a33-9c78-4cab8b04a992.png",
  ),
  rites: asset(
    "hf_20261029_023814_b2c8f33a-3c90-4aa1-bb91-cce7f0deb878.png",
  ),
  night: asset(
    "hf_20261029_023817_3e21faea-ad1c-4723-be92-9b22692094e1.png",
  ),
  finale: asset(
    "hf_20261029_023819_5b21be3d-159e-4d1d-a3b3-80339bc5d5f1.png",
  ),
  seam1: asset(
    "hf_20261029_025938_e54c50c3-9748-4d00-af68-886bef6e65e7.png",
  ),
  seam2: asset(
    "hf_20261029_030022_7a86d576-94d5-4069-b515-62547af3b50c.png",
  ),
  seam3: asset(
    "hf_20261029_025940_a85237c9-d7e3-4c28-b1d9-71ad7d8cbca4.png",
  ),
  seam4: asset(
    "hf_20261029_025942_debc2172-5187-4ad4-af0d-307c5e0277b5.png",
  ),
  sprites: asset(
    "hf_20261029_023917_156ac3d3-e103-4a95-947d-07554914ab0b.png",
    1024,
  ),
} as const;

export type GhostCrop = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export const GHOST_CROPS = {
  ghost1: { x: 39, y: 103, w: 204, h: 221 },
  ghost2: { x: 303, y: 122, w: 152, h: 212 },
  ghost3: { x: 538, y: 125, w: 208, h: 201 },
  ghost4: { x: 833, y: 70, w: 131, h: 280 },
} satisfies Record<string, GhostCrop>;

export const BAT_CROPS = {
  up: { x: 41, y: 389, w: 203, h: 221 },
  down: { x: 299, y: 389, w: 195, h: 221 },
} satisfies Record<"up" | "down", GhostCrop>;

export const SPRITE_SHEET_SIZE = { width: 1024, height: 688 } as const;

export const SCENE_IMAGES = [
  HOLLOWMERE_ASSETS.hero,
  HOLLOWMERE_ASSETS.story,
  HOLLOWMERE_ASSETS.rites,
  HOLLOWMERE_ASSETS.night,
  HOLLOWMERE_ASSETS.finale,
] as const;

export const SEAM_IMAGES = [
  HOLLOWMERE_ASSETS.seam1,
  HOLLOWMERE_ASSETS.seam2,
  HOLLOWMERE_ASSETS.seam3,
  HOLLOWMERE_ASSETS.seam4,
] as const;
