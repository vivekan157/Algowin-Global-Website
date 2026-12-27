import { expect, test } from "@playwright/test";

// No test sends a real email: server answers are mocked, and real requests are ones it must refuse.

test("Book a demo: a filled form is posted and the thanks appear", async ({
  page,
}) => {
  let posted = "";
  await page.route("**/api/demo", (route) => {
    posted = route.request().postData() ?? "";
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto("/demo");
  await page.getByLabel("Name").fill("Ada Lovelace");
  await page.getByLabel("Work email").fill("ada@example.com");
  await page.getByLabel("What are you building?").fill("A fiber route.");
  await page.getByRole("button", { name: "Request demo" }).click();
  await expect(page.getByText("Request sent")).toBeVisible();
  expect(posted).toContain("Ada Lovelace");
  expect(posted).toContain("ada@example.com");
});

test("Book a demo: when sending fails, the visitor gets the inbox address", async ({
  page,
}) => {
  await page.route("**/api/demo", (route) =>
    route.fulfill({ status: 502, json: { errors: { form: "no" } } }),
  );
  await page.goto("/demo");
  await page.getByLabel("Name").fill("Ada Lovelace");
  await page.getByLabel("Work email").fill("ada@example.com");
  await page.getByRole("button", { name: "Request demo" }).click();
  await expect(page.locator("form .note")).toContainText(
    "This did not go through. Please write to",
  );
  await expect(page.locator("form .note a")).toHaveAttribute(
    "href",
    /^mailto:/,
  );
});

test("Careers: a resume that is too large is refused before it is uploaded", async ({
  page,
}) => {
  let posted = false;
  await page.route("**/api/apply", (route) => {
    posted = true;
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto("/careers");
  const job = page.locator("details.job").first();
  await job.locator("summary").click();
  await job.getByLabel("Name").fill("Ada Lovelace");
  await job.getByLabel("Email").fill("ada@example.com");
  await job.getByLabel("Resume").setInputFiles({
    name: "resume.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.alloc(4 * 1024 * 1024 + 1),
  });
  await job.getByRole("button", { name: "Apply for this role" }).click();
  await expect(job.locator(".note")).toHaveText(
    "The resume is larger than 4 MB.",
  );
  expect(posted).toBe(false);

  await job.getByLabel("Resume").setInputFiles({
    name: "resume.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4"),
  });
  await job.getByRole("button", { name: "Apply for this role" }).click();
  await expect(job.getByText("Application sent")).toBeVisible();
  expect(posted).toBe(true);
});

test("the server refuses what the browser check would have stopped", async ({
  request,
}) => {
  const demo = await request.post("/api/demo", {
    multipart: { email: "not an address" },
  });
  expect(demo.status()).toBe(400);
  expect(Object.keys((await demo.json()).errors)).toEqual(["name", "email"]);

  const person = { name: "Ada Lovelace", email: "ada@example.com" };
  const program = {
    name: "resume.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("MZ this is a program"),
  };
  const apply = await request.post("/api/apply", {
    multipart: { ...person, resume: program },
  });
  expect(apply.status()).toBe(400);
  expect((await apply.json()).errors.resume).toBe(
    "The resume must be a PDF or Word file.",
  );

  // a bot that fills the hidden field gets ok, and nothing is sent
  const robot = await request.post("/api/demo", {
    multipart: { ...person, website: "http://spam.example" },
  });
  expect(await robot.json()).toEqual({ ok: true });
});
