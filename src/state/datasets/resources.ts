import {
  GroundingLink,
  RealtimeResourcesPayload,
  ResourceType,
  SuggestedResource,
} from "../../types/career";
import { CURATED_RESOURCE_CATALOG } from "./curatedCatalog";

export function getCuratedResourcesForContext(
  query: string,
  careerTitle: string,
  stage: string
): SuggestedResource[] {
  const queryLower = query.toLowerCase();
  const queryTokens = queryLower
    .split(/[^a-z0-9+/]+/)
    .filter((t) => t.length >= 2);
  const combined = `${queryLower} ${careerTitle} ${stage}`.toLowerCase();

  const scored = CURATED_RESOURCE_CATALOG.map((item) => {
    let score = 0;
    const titleAndProvider = `${item.title} ${item.provider}`.toLowerCase();
    for (const token of queryTokens) {
      if (titleAndProvider.includes(token)) score += 6;
      if (item.keywords.some((kw) => kw === token || kw.includes(token))) {
        score += 4;
      }
    }
    for (const kw of item.keywords) {
      if (queryLower.includes(kw)) score += 5;
      else if (combined.includes(kw)) score += 1;
    }
    return { item, score };
  }).sort((a, b) => b.score - a.score);

  return scored.slice(0, 4).map(({ item }) => ({
    id: item.id,
    title: item.title,
    provider: item.provider,
    type: item.type,
    cost: item.cost,
    duration: item.duration,
    url: item.url,
    whyItFits: item.whyItFits,
  }));
}

export function parseGroundedResourcesPayload(
  rawText: string,
  groundingLinks: GroundingLink[],
  fallbackItems: SuggestedResource[],
  query: string,
  fetchedAt = new Date().toISOString()
): RealtimeResourcesPayload {
  let parsedResources: SuggestedResource[] = [];

  const jsonMatch =
    rawText.match(/```json\s*([\s\S]*?)```/i) ?? rawText.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      const candidate = jsonMatch[1] ?? jsonMatch[0];
      const parsed = JSON.parse(candidate) as {
        resources?: Array<Partial<SuggestedResource>>;
      };
      if (Array.isArray(parsed.resources)) {
        const validTypes: ResourceType[] = [
          "Course",
          "Certification",
          "Official Docs",
          "Exam Portal",
          "Practice",
        ];
        parsedResources = parsed.resources
          .filter((r) =>
            Boolean(r.title && r.url && /^https?:\/\//i.test(r.url))
          )
          .slice(0, 5)
          .map((r, i) => ({
            id: r.id || `live-res-${i}-${Date.now()}`,
            title: String(r.title),
            provider: String(r.provider || "Verified Web Source"),
            type: validTypes.includes(r.type as ResourceType)
              ? (r.type as ResourceType)
              : "Course",
            cost:
              r.cost === "Free" ||
              r.cost === "Free Audit / Paid Cert" ||
              r.cost === "Paid"
                ? r.cost
                : "Free Audit / Paid Cert",
            duration: String(r.duration || "Self-paced"),
            url: String(r.url),
            whyItFits: String(
              r.whyItFits || `Recommended live match for "${query}".`
            ),
          }));
      }
    } catch {
      // Fall back cleanly if model returned prose instead of valid JSON
    }
  }

  // Deduplicate verified Google Search grounding links
  const seenUrls = new Set<string>();
  const uniqueGrounding: GroundingLink[] = [];
  for (const link of groundingLinks) {
    if (
      !link.uri ||
      !/^https?:\/\//i.test(link.uri) ||
      seenUrls.has(link.uri)
    ) {
      continue;
    }
    seenUrls.add(link.uri);
    uniqueGrounding.push(link);
  }

  // If JSON parsing returned nothing, promote verified Google Search chunks into structured cards
  if (parsedResources.length === 0 && uniqueGrounding.length > 0) {
    parsedResources = uniqueGrounding.slice(0, 4).map((link, idx) => ({
      id: `chunk-res-${idx}-${Date.now()}`,
      title: link.title || `Resource for ${query}`,
      provider: new URL(link.uri).hostname.replace(/^www\./, ""),
      type: "Course",
      cost: "Free Audit / Paid Cert",
      duration: "Self-paced",
      url: link.uri,
      whyItFits: `Live web result grounded for ${query}.`,
    }));
  }

  const finalResources =
    parsedResources.length > 0 ? parsedResources : fallbackItems;

  return {
    query,
    resources: finalResources,
    groundingLinks: uniqueGrounding.slice(0, 6),
    fetchedAt,
    source: parsedResources.length > 0 ? "gemini-live-search" : "fallback",
  };
}

export function getCurriculumResourceUrl(
  topic: string,
  resourceTitle: string
): string {
  const combined = `${topic} ${resourceTitle}`.toLowerCase();
  if (
    combined.includes("narrowing") ||
    combined.includes("typescript handbook")
  ) {
    return "https://www.typescriptlang.org/docs/handbook/2/narrowing.html";
  }
  if (combined.includes("custom hooks") || combined.includes("react.dev")) {
    return "https://react.dev/learn/reusing-logic-with-custom-hooks";
  }
  if (
    combined.includes("express production") ||
    combined.includes("best practices")
  ) {
    return "https://expressjs.com/en/advanced/best-practice-performance.html";
  }
  if (
    combined.includes("structured output") ||
    combined.includes("google ai for developers")
  ) {
    return "https://ai.google.dev/gemini-api/docs/structured-output";
  }
  if (combined.includes("neetcode") || combined.includes("blind 75")) {
    return "https://neetcode.io/practice";
  }
  if (
    combined.includes("test runner") ||
    combined.includes("node:test") ||
    combined.includes("node.js built-in")
  ) {
    return "https://nodejs.org/api/test.html";
  }
  if (combined.includes("yc startup") || combined.includes("storytelling")) {
    return "https://www.ycombinator.com/library";
  }
  if (
    combined.includes("react") ||
    combined.includes("typescript") ||
    combined.includes("express") ||
    combined.includes("api")
  ) {
    return "https://fullstackopen.com/en/";
  }
  if (
    combined.includes("gemini") ||
    combined.includes("ai") ||
    combined.includes("llm") ||
    combined.includes("rag")
  ) {
    return "https://www.deeplearning.ai/short-courses/";
  }
  if (
    combined.includes("sql") ||
    combined.includes("postgres") ||
    combined.includes("database")
  ) {
    return "https://www.postgresql.org/docs/current/tutorial.html";
  }
  if (
    combined.includes("system design") ||
    combined.includes("docker") ||
    combined.includes("cloud")
  ) {
    return "https://github.com/donnemartin/system-design-primer";
  }
  if (
    combined.includes("dsa") ||
    combined.includes("algorithm") ||
    combined.includes("python")
  ) {
    return "https://neetcode.io/roadmap";
  }
  if (
    combined.includes("figma") ||
    combined.includes("ux") ||
    combined.includes("design")
  ) {
    return "https://help.figma.com/hc/en-us";
  }
  return "https://roadmap.sh/";
}
