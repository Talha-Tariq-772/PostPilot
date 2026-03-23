export const ALL_CATEGORIES = "All categories";

export const SORT_OPTIONS = [
  { value: "recent", label: "Most recent" },
  { value: "engagement", label: "Top engagement" },
  { value: "readTime", label: "Longest read" },
  { value: "title", label: "Title A-Z" },
];

const categories = [
  "Product",
  "Growth",
  "Engineering",
  "Customer Success",
  "Revenue",
  "Operations",
];

const statuses = ["published", "scheduled", "draft"];
const priorities = ["high", "medium", "low"];
const authors = [
  "Ava Chen",
  "Mason Patel",
  "Noah Brooks",
  "Leila Carter",
  "Sofia Bennett",
  "Mila Rivera",
];
const tags = [
  "automation",
  "roadmap",
  "playbook",
  "retention",
  "reporting",
  "launch",
  "analytics",
  "ai",
  "conversion",
  "workflow",
  "customer",
  "onboarding",
];

const titleDescriptors = [
  "scalable",
  "predictive",
  "frictionless",
  "adaptive",
  "high-signal",
  "customer-led",
  "conversion-ready",
  "self-serve",
];

const titleObjects = [
  "playbook",
  "framework",
  "blueprint",
  "workflow",
  "brief",
  "launch plan",
  "campaign system",
  "report",
];

const bodyFragments = [
  "Outline the operational risk, clarify the rollout path, and make the value visible to the revenue team.",
  "Show how the feature changes activation, what metrics matter, and where the team should monitor adoption.",
  "Keep the structure concise, outcome-driven, and readable enough for marketing, product, and support leaders.",
  "Emphasize the decision criteria, supporting data, and the next action each stakeholder needs to take.",
  "Frame the narrative around customer pain, time-to-value, and the repeatable process behind the release.",
  "Use the draft to align campaign timing, messaging hierarchy, and channel execution across the organization.",
];

function createId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function createSeededRandom(seed) {
  let current = seed % 2147483647;

  if (current <= 0) current += 2147483646;

  return function nextRandom() {
    current = (current * 16807) % 2147483647;
    return (current - 1) / 2147483646;
  };
}

function randomNumber(random, min, max) {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randomItem(random, items) {
  return items[Math.floor(random() * items.length)];
}

function randomItems(random, items, count) {
  const pool = [...items];
  const selectedItems = [];

  while (pool.length > 0 && selectedItems.length < count) {
    const nextIndex = Math.floor(random() * pool.length);
    selectedItems.push(pool.splice(nextIndex, 1)[0]);
  }

  return selectedItems;
}

function buildBodySentences(random) {
  return randomItems(random, bodyFragments, 3).join(" ");
}

function buildTitle(random, category) {
  return `${randomItem(random, titleDescriptors)} ${category.toLowerCase()} ${randomItem(
    random,
    titleObjects
  )}`;
}

function buildRecentDate(random) {
  const currentDate = Date.now();
  const maxOffset = 45 * 24 * 60 * 60 * 1000;
  return new Date(currentDate - randomNumber(random, 0, maxOffset)).toISOString();
}

function createSeededPost(seed, overrides = {}) {
  const random = createSeededRandom(seed);

  const category = randomItem(random, categories);
  const status = overrides.status ?? randomItem(random, statuses);
  const priority = overrides.priority ?? randomItem(random, priorities);
  const selectedTags = randomItems(random, tags, randomNumber(random, 2, 4));

  return {
    id: createId("post"),
    title: buildTitle(random, category),
    body: buildBodySentences(random),
    category,
    status,
    priority,
    author: randomItem(random, authors),
    readTime: randomNumber(random, 3, 12),
    views: randomNumber(random, 1200, 32000),
    engagementRate: randomNumber(random, 42, 91),
    createdAt: buildRecentDate(random),
    tags: selectedTags,
    ...overrides,
  };
}

export function generateMockPosts(count = 14, seed = 20260323) {
  return Array.from({ length: count }, (_, index) =>
    createSeededPost(seed + index, {
      status:
        index % 6 === 0 ? "draft" : index % 4 === 0 ? "scheduled" : "published",
      priority:
        index % 7 === 0 ? "high" : index % 3 === 0 ? "medium" : "low",
    })
  ).sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
}

export function generateArchivePosts(count = 18, seed = 20260423) {
  return Array.from({ length: count }, (_, index) =>
    createSeededPost(seed + index, {
      status: "published",
      priority: index % 4 === 0 ? "high" : "medium",
    })
  ).sort((left, right) => right.engagementRate - left.engagementRate);
}

export function createPostFromDraft(draft) {
  const normalizedTags = draft.tags
    .split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 4);

  return {
    id: createId("post"),
    title: draft.title.trim(),
    body: draft.body.trim(),
    category: draft.category,
    status: draft.status,
    priority: draft.priority,
    author: "You",
    readTime: Math.max(2, Math.ceil(draft.body.trim().split(/\s+/).length / 120)),
    views: 0,
    engagementRate: 0,
    createdAt: new Date().toISOString(),
    tags: normalizedTags.length > 0 ? normalizedTags : ["custom", "draft"],
  };
}
