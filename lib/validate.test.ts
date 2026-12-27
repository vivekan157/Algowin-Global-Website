import assert from "node:assert/strict";
import { test } from "node:test";
import {
  checkApplication,
  checkDemo,
  looksLikeResume,
  RESUME_MAX,
} from "./validate.ts";

const form = (fields: Record<string, string | File>) => {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
};
const pdf = (size = 10, name = "resume.pdf") =>
  new File([new Uint8Array(size)], name);

test("a good demo request passes, trimmed", () => {
  const { data, errors } = checkDemo(
    form({
      name: "  Ada Lovelace ",
      email: "ada@example.com",
      service: "GIS",
      msg: "Line one\nLine two",
    }),
  );
  assert.equal(errors, undefined);
  assert.deepEqual(data, {
    name: "Ada Lovelace",
    email: "ada@example.com",
    company: "",
    service: "GIS",
    message: "Line one\nLine two",
  });
});

test("a demo request needs a name and a real email address", () => {
  assert.deepEqual(Object.keys(checkDemo(form({})).errors!), ["name", "email"]);
  assert.ok(
    checkDemo(form({ name: "Ada", email: "ada@example" })).errors!.email,
  );
  assert.ok(
    checkDemo(form({ name: "Ada", email: "ada @example.com" })).errors!.email,
  );
});

test("a one-line field cannot carry a line break into the email subject", () => {
  const { data } = checkDemo(
    form({ name: "Ada\r\nBcc: someone@example.com", email: "ada@example.com" }),
  );
  assert.equal(data!.name, "Ada Bcc: someone@example.com");
});

test("too long text is refused", () => {
  assert.ok(
    checkDemo(form({ name: "a".repeat(101), email: "ada@example.com" })).errors!
      .name,
  );
  assert.ok(
    checkDemo(
      form({ name: "Ada", email: "ada@example.com", msg: "a".repeat(5001) }),
    ).errors!.msg,
  );
});

test("a good application passes", () => {
  const { data, errors } = checkApplication(
    form({
      role: "OSP Fiber Designer",
      name: "Ada",
      email: "ada@example.com",
      resume: pdf(),
    }),
  );
  assert.equal(errors, undefined);
  assert.equal(data!.resume.name, "resume.pdf");
});

test("an application needs a resume of the right kind and size", () => {
  const base = { name: "Ada", email: "ada@example.com" };
  assert.equal(
    checkApplication(form(base)).errors!.resume,
    "Please attach your resume.",
  );
  assert.equal(
    checkApplication(form({ ...base, resume: pdf(0) })).errors!.resume,
    "Please attach your resume.",
  );
  assert.equal(
    checkApplication(form({ ...base, resume: pdf(10, "resume.exe") })).errors!
      .resume,
    "The resume must be a PDF or Word file.",
  );
  assert.equal(
    checkApplication(form({ ...base, resume: pdf(RESUME_MAX + 1) })).errors!
      .resume,
    "The resume is larger than 4 MB.",
  );
  assert.equal(
    checkApplication(form({ ...base, resume: pdf(RESUME_MAX, "Resume.DOCX") }))
      .errors,
    undefined,
  );
});

test("the first bytes tell a real PDF or Word file from a renamed one", () => {
  const bytes = (text: string) => new TextEncoder().encode(text);
  assert.ok(looksLikeResume(bytes("%PDF-1.7")));
  assert.ok(looksLikeResume(new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x14])));
  assert.ok(looksLikeResume(new Uint8Array([0xd0, 0xcf, 0x11, 0xe0])));
  assert.ok(!looksLikeResume(bytes("MZ this is a program")));
  assert.ok(!looksLikeResume(new Uint8Array(0)));
});
