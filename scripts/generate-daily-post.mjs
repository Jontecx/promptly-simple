import fs from "fs";
import path from "path";

const ROOT_DIR = process.cwd();
const PLAN_PATH = path.join(ROOT_DIR, "content", "weekly-plan.json");
const POSTS_DIR = path.join(ROOT_DIR, "content", "posts");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://promptlysimple.com").replace(/\/+$/, "");
const API_KEY = (process.env.GEMINI_API_KEY || "").trim();

if (!API_KEY) {
  console.error("Error: GEMINI_API_KEY environment variable is missing.");
  process.exit(1);
}

function slugify(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

async function callLlm(prompt, expectJson = false) {
  if (API_KEY.startsWith("sk-or-")) {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 6000,
        ...(expectJson ? { response_format: { type: "json_object" } } : {}),
      }),
    });

    if (!res.ok) {
      throw new Error(`OpenRouter API error (${res.status}): ${await res.text()}`);
    }
    const data = await res.json();
    return data.choices?.[0]?.message?.content || "";
  }

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        ...(expectJson ? { generationConfig: { responseMimeType: "application/json" } } : {}),
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`Gemini API error (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

async function createAdHocTopic(directive, existingSlugs) {
  const categories = directive?.priorityCategories?.length
    ? directive.priorityCategories
    : ["Productivity", "Business & Career", "Content Creation", "AI Tools"];

  const prompt = `
You are the Editor-in-Chief of "Promptly Simple".
Create 1 original, practical article topic in American English based on the weekly directive below:
- Weekly Theme: ${directive?.weekTheme || "Practical AI prompts for everyday work"}
- Audience: ${directive?.targetAudience || "Professionals, freelancers, and business owners"}
- Allowed Categories: ${categories.join(", ")}
- Existing Slugs (DO NOT repeat these topics): ${existingSlugs.join(", ")}

Return strictly valid JSON:
{
  "title": "Clear, compelling SEO article title in English",
  "category": "Exact match from Allowed Categories",
  "angle": "Brief summary of the practical angle",
  "promptFocus": "What copy-paste prompts will be provided"
}
`;

  const raw = await callLlm(prompt, true);
  const parsed = JSON.parse(raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim());
  const today = new Date(Date.now() - 3 * 3600 * 1000).toISOString().split("T")[0];
  const title = parsed.title || `Practical AI Workflow Guide — ${today}`;
  return {
    id: `auto-${Date.now()}`,
    dayOfWeek: "Automatic",
    scheduledDate: today,
    slot: "09:00",
    title,
    slug: slugify(title),
    category: categories.includes(parsed.category) ? parsed.category : categories[0],
    angle: parsed.angle || "Immediate practical application",
    promptFocus: parsed.promptFocus || "Copy-paste prompt templates",
    status: "pending",
  };
}

async function main() {
  if (!fs.existsSync(POSTS_DIR)) {
    fs.mkdirSync(POSTS_DIR, { recursive: true });
  }

  let plan = {
    weeklyDirective: {
      weekTheme: "Practical AI prompts for productivity, sales, and small business operations",
      targetAudience: "Founders and professionals",
      toneGuidelines: "Natural American English, clear and actionable",
      priorityCategories: ["Productivity", "Business & Career", "Content Creation", "AI Tools"],
    },
    queue: [],
  };

  if (fs.existsSync(PLAN_PATH)) {
    plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  }

  const existingSlugs = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.(mdx|md)$/, ""));

  let targetTopic = (plan.queue || []).find(
    (item) => item.status === "pending" && !existingSlugs.includes(slugify(item.slug || item.title))
  );

  if (!targetTopic) {
    targetTopic = await createAdHocTopic(plan.weeklyDirective, existingSlugs);
    plan.queue = plan.queue || [];
    plan.queue.push(targetTopic);
  }

  const finalSlug = slugify(targetTopic.slug || targetTopic.title);
  const todayIso = new Date(Date.now() - 3 * 3600 * 1000).toISOString().split("T")[0];

  const mdxPrompt = `
Write as Jonatas Alcantara, Founder & Editor at "Promptly Simple".
Write a complete, original, highly practical article in American English (minimum 950 words) in MDX format.

Title: "${targetTopic.title}"
Exact Category: "${targetTopic.category}"
Angle: "${targetTopic.angle}"
Prompt Focus: "${targetTopic.promptFocus}"
Weekly Theme: "${plan.weeklyDirective?.weekTheme || ""}"
Target Audience: "${plan.weeklyDirective?.targetAudience || "Professionals and founders"}"

MANDATORY RULES:
1. Start EXACTLY with this valid YAML frontmatter:
---
title: "${targetTopic.title.replace(/"/g, "'")}"
description: "Compelling SEO meta description between 130 and 155 characters in English"
date: "${todayIso}"
updatedAt: "${todayIso}"
category: "${targetTopic.category}"
author:
  name: "Jonatas Alcantara"
  role: "Founder & Editor at Promptly Simple"
  bio: "Automation specialist and AI workflow builder translating practical prompt engineering into real-world results for teams and founders."
tags:
  - ai prompts
  - productivity
  - ${slugify(targetTopic.category).replace(/-/g, " ")}
featured: false
---

2. Write a 2-paragraph clear introduction (the site inserts an ad unit after paragraph 2).
3. Use ## H2 and ### H3 subheadings, actionable lists, and realistic workplace examples.
4. Include 3 to 5 copy-paste prompt blocks using EXACTLY:
\`\`\`prompt title="Prompt 1: Clear Objective Title"
Prompt instructions with customizable fields in [brackets]...
\`\`\`
5. Avoid AI buzzwords ("delve", "tapestry", "revolutionize", "in today's fast-paced world").
6. Return ONLY the raw MDX content (do not wrap in outer \`\`\`markdown fences).
`;

  const rawMdx = await callLlm(mdxPrompt, false);
  const cleanMdx = rawMdx
    .replace(/^```[a-z0-9_-]*\s*\r?\n?/i, "")
    .replace(/\r?\n?```\s*$/i, "")
    .trim() + "\n";

  const outPath = path.join(POSTS_DIR, `${finalSlug}.mdx`);
  fs.writeFileSync(outPath, cleanMdx, "utf8");

  targetTopic.status = "published";
  targetTopic.slug = finalSlug;
  targetTopic.publishedAt = new Date().toISOString();
  targetTopic.publishedUrl = `${SITE_URL}/blog/${finalSlug}`;

  fs.writeFileSync(PLAN_PATH, JSON.stringify(plan, null, 2) + "\n", "utf8");
  console.log(`Article saved: ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
