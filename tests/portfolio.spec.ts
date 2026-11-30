import { test, expect } from "@playwright/test";
test("theme preference persists across reloads and case studies", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".journal")).toHaveCSS(
    "background-color",
    "rgb(25, 26, 31)",
  );
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("/projects/autotube-ai/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator(".journal")).toHaveCSS(
    "background-color",
    "rgb(255, 255, 255)",
  );
});
test("theme toggle changes page colors when React bundles cannot load", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.route("**/_next/**/*.js*", (route) => route.abort());
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator(".journal")).toHaveCSS(
    "background-color",
    "rgb(25, 26, 31)",
  );
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator(".journal")).toHaveCSS(
    "background-color",
    "rgb(255, 255, 255)",
  );
});
test("light mode is the default even with a dark system theme", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "light" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
test("archives stay removed and agentic skills replace the project block", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#archives")).toHaveCount(0);
  await expect(page.locator('a[href*="#archives"]')).toHaveCount(0);
  await expect(
    page.locator(".skill-group").filter({ hasText: "AutoTube AI" }),
  ).toHaveCount(0);
  const group = page.locator(".skill-group").first();
  await expect(
    group.getByRole("heading", {
      name: "Agentic AI & Generative AI",
      exact: true,
    }),
  ).toBeVisible();
  for (const skill of [
    "LangGraph",
    "LangChain",
    "Model Context Protocol (MCP)",
    "RAG & Vector Search",
  ])
    await expect(group.getByText(skill, { exact: true })).toBeVisible();
  await expect(group).not.toContainText("EXPLORING / LEARNING");
  await expect(page.locator(".skill-group").nth(1)).toContainText(
    "Programming Languages",
  );
  await page.keyboard.press("Control+k");
  await page
    .getByRole("textbox", { name: "Search sections and projects" })
    .fill("archives");
  await expect(
    page.getByText("No matches. Try “projects” or “AI”."),
  ).toBeVisible();
});
test("command palette supports keyboard search and escape", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page
    .getByRole("textbox", { name: "Search sections and projects" })
    .fill("roomie");
  await expect(page.getByRole("dialog").getByRole("link")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
test("AI workflow updates stage explanation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Observe", exact: true }).click();
  await expect(page.locator(".workflow-detail")).toContainText(
    "Read the actual result",
  );
  await expect(
    page.getByRole("button", { name: "Observe", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});
test("mobile menu navigates and closes without overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Open navigation", exact: true })
    .click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page).toHaveURL(/#contact/);
  await expect(
    page.getByRole("button", { name: "Open navigation", exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});
test("all case studies load directly and return to projects", async ({
  page,
}) => {
  for (const slug of [
    "autotube-ai",
    "roomiematch",
    "ai-classroom-assistant",
    "darukaa-earth",
    "roxstar-ai",
    "interviewiq",
    "roxstar-voice-studio",
    "meddeutsch",
    "decisionlab",
  ]) {
    const response = await page.goto(`/projects/${slug}/`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Engineering takeaway" }),
    ).toBeVisible();
  }
  await page
    .getByRole("link", { name: "The technology desk", exact: true })
    .click();
  await expect(page).toHaveURL(/#projects/);
});
test("reduced motion leaves all content visible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("section[id]")).toHaveCount(8);
  await expect(page.locator(".page-turn").first()).toBeVisible();
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("link", { name: "Write a letter" }),
  ).toBeVisible();
});
test("section dividers render and direct navigation works", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.locator(".page-turn").first()).toBeVisible();
  await page.goto("/#skills");
  await expect(
    page.getByRole("heading", { name: "Inside the toolbox." }),
  ).toBeVisible();
});

test("AutoTube is featured first without homepage video previews and loads 3 EpochByte videos in case study", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).not.toHaveTitle(/\.exe/i);
  await expect(page.locator("body")).not.toContainText(/\.exe\b/i);

  const card = page.locator(".project-card").first();
  await expect(
    card.getByRole("heading", { name: "AutoTube AI", exact: true }),
  ).toBeVisible();
  await expect(
    card.getByRole("link", { name: "GitHub Repository" }),
  ).toHaveAttribute("href", "https://github.com/sameerakmal/AutoTube");
  await expect(
    card.getByRole("link", { name: /YouTube Channel/ }),
  ).toHaveAttribute("href", "https://www.youtube.com/@EpochByte-c8l");
  await expect(card.locator(".video-poster")).toHaveCount(0);
  await expect(card.locator(".video-watch-link")).toHaveCount(0);

  await card.getByRole("link", { name: "View Project" }).click();
  await expect(page).toHaveURL(/projects\/autotube-ai/);
  await expect(page).not.toHaveTitle(/\.exe/i);
  await expect(page.locator("body")).not.toContainText(/\.exe\b/i);
  await expect(
    page.getByRole("link", { name: /YouTube Channel · EpochByte/ }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Script & critic", exact: true })
    .click();
  await expect(page.locator(".autotube-stage-detail")).toContainText(
    "contradictions back to evidence",
  );

  const videoCards = page.locator(".video-demonstrations .retro-window");
  await expect(videoCards).toHaveCount(3);
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(
    page.locator(".autotube-action").getByRole("link", {
      name: "View All Videos",
    }),
  ).toHaveAttribute("href", "https://www.youtube.com/@EpochByte-c8l");

  const dates = await videoCards
    .locator("time")
    .evaluateAll((els) =>
      els.map((el) => Date.parse(el.getAttribute("datetime") || "")),
    );
  expect(dates.length).toBe(3);
  expect(dates[0]).toBeGreaterThanOrEqual(dates[1]);
  expect(dates[1]).toBeGreaterThanOrEqual(dates[2]);

  const firstWatchHref = await videoCards
    .first()
    .locator(".video-watch-link")
    .getAttribute("href");
  expect(firstWatchHref).toMatch(
    /^https:\/\/www\.youtube\.com\/(shorts|watch\?v=)/,
  );
  const firstVideoId = firstWatchHref?.match(/([A-Za-z0-9_-]{11})$/)?.[1];
  expect(firstVideoId).toBeTruthy();

  // Intercept the third party player so this regression does not depend on YouTube availability.
  await page.route("https://www.youtube-nocookie.com/**", (route) =>
    route.fulfill({
      body: "<html><body>Player</body></html>",
      contentType: "text/html",
    }),
  );
  await videoCards.first().locator(".video-poster").click();
  await expect(page.locator("iframe")).toHaveCount(1);
  await expect(page.locator("iframe")).toHaveAttribute(
    "src",
    `https://www.youtube-nocookie.com/embed/${firstVideoId}`,
  );
  await expect(page.locator("iframe")).toHaveAttribute("loading", "lazy");

  const apiResponse = await page.request.get("/api/epochbyte-videos/");
  expect(apiResponse.status()).toBe(200);
  expect(apiResponse.headers()["cache-control"]).toContain("s-maxage=3600");
  const apiJson = await apiResponse.json();
  expect(Array.isArray(apiJson.videos)).toBe(true);
  expect(apiJson.videos.length).toBeGreaterThan(0);
  expect(apiJson.videos.length).toBeLessThanOrEqual(3);
});

for (const width of [375, 768, 1440])
  test(`agentic layouts fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of ["/#skills", "/projects/autotube-ai/"]) {
      await page.goto(path);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
  });
