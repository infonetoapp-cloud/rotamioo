import { env } from "@/lib/env";

const PARTNER_LINKS_API_URL = "https://api.travelpayouts.com/links/v1/create";

export const acceptedProgramRegistry = {
  airalo: {
    hostPatterns: ["airalo.com"],
    label: "Airalo",
    placement: "esim-comparison",
  },
  yesim: {
    hostPatterns: ["yesim.app", "yesim.tech"],
    label: "Yesim",
    placement: "esim-comparison",
  },
  tiqets: {
    hostPatterns: ["tiqets.com"],
    label: "Tiqets",
    placement: "ticket-shortlist",
  },
  gettransfer: {
    hostPatterns: ["gettransfer.com"],
    label: "GetTransfer",
    placement: "airport-transfer-comparison",
  },
  getrentacar: {
    hostPatterns: ["getrentacar.com"],
    label: "GetRentacar",
    placement: "car-rental-need-check",
  },
  welcomepickups: {
    hostPatterns: ["welcomepickups.com"],
    label: "Welcome Pickups",
    placement: "airport-transfer-comparison",
  },
} as const;

export type AcceptedProgramKey = keyof typeof acceptedProgramRegistry;

export interface PartnerLinkInput {
  campaign?: string;
  sourceUrl: string;
}

export interface PartnerLinkResult {
  affiliateUrl: string;
  campaign?: string;
  sourceUrl: string;
}

interface TravelpayoutsPartnerLinksResponse {
  result?: {
    links?: {
      code?: string;
      message?: string;
      partner_url?: string;
      url?: string;
    }[];
    marker?: number | string;
    shorten?: boolean;
    trs?: number | string;
  };
  code?: string;
  error?: string;
  message?: string;
  status?: number;
}

function normalizeProjectId(trs?: string) {
  if (!trs || trs.trim().length === 0) {
    throw new Error(
      "Travelpayouts deeplink uretimi icin TRAVELPAYOUTS_TRS gerekir.",
    );
  }

  return trs.trim();
}

function ensureSupportedProgram(url: string) {
  const hostname = new URL(url).hostname.replace(/^www\./, "");

  const program = Object.entries(acceptedProgramRegistry).find(([, config]) =>
    config.hostPatterns.some((pattern) => hostname === pattern || hostname.endsWith(`.${pattern}`)),
  );

  if (!program) {
    throw new Error(
      `Bu URL su an tanimli kabul edilen program listesinde degil: ${hostname}`,
    );
  }

  return program[0] as AcceptedProgramKey;
}

function buildPayloadLinks(links: PartnerLinkInput[]) {
  return links.map(({ sourceUrl }) => {
    ensureSupportedProgram(sourceUrl);

    return {
      url: sourceUrl,
    };
  });
}

export async function createTravelpayoutsPartnerLinks(
  links: PartnerLinkInput[],
  options?: {
    marker?: string;
    trs?: string;
  },
) {
  if (links.length === 0) {
    return [] satisfies PartnerLinkResult[];
  }

  const marker = options?.marker ?? env.TRAVELPAYOUTS_MARKER;
  const trs = normalizeProjectId(options?.trs ?? env.TRAVELPAYOUTS_TRS);

  const response = await fetch(PARTNER_LINKS_API_URL, {
    method: "POST",
    headers: {
      "X-Access-Token": env.TRAVELPAYOUTS_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      marker,
      trs,
      shorten: false,
      links: buildPayloadLinks(links),
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Travelpayouts partner links API ${response.status} ile hata dondu.`,
    );
  }

  const payload =
    (await response.json()) as TravelpayoutsPartnerLinksResponse;

  if (payload.error || payload.code === "failed") {
    throw new Error(
      payload.message ??
        payload.error ??
        "Travelpayouts partner links API basarisiz dondu.",
    );
  }

  return links.map((link, index) => {
    const item = payload.result?.links?.[index];
    const affiliateUrl = item?.partner_url;

    if (!affiliateUrl) {
      throw new Error(
        `Travelpayouts partner links API ${link.sourceUrl} icin link donmedi.`,
      );
    }

    return {
      sourceUrl: link.sourceUrl,
      campaign: link.campaign,
      affiliateUrl,
    } satisfies PartnerLinkResult;
  });
}

export function getProgramPlacement(program: AcceptedProgramKey) {
  return acceptedProgramRegistry[program].placement;
}

export function getProgramLabel(program: AcceptedProgramKey) {
  return acceptedProgramRegistry[program].label;
}
