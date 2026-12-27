// Runs in the browser and again on the server.
// No imports, so the test runs with plain node.

export const RESUME_MAX = 4 * 1024 * 1024; // hosts such as Vercel refuse requests above 4.5 MB

export type Errors = Record<string, string>; // field name -> message
type Checked<T> =
  { data: T; errors?: undefined } | { data?: undefined; errors: Errors };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function reader(form: FormData) {
  const errors: Errors = {};
  // lines: false removes line breaks, so a value cannot add email headers
  const text = (
    name: string,
    label: string,
    max: number,
    required = false,
    lines = false,
  ) => {
    const raw = form.get(name);
    let value = typeof raw === "string" ? raw.trim() : "";
    if (!lines) value = value.replace(/\s+/g, " ");
    if (required && !value) errors[name] = `${label} is needed.`;
    else if (value.length > max)
      errors[name] = `${label} is too long (at most ${max} characters).`;
    return value;
  };
  const email = (name: string) => {
    const value = text(name, "Email", 200, true);
    if (value && !EMAIL.test(value))
      errors[name] = "This email address does not look right.";
    return value;
  };
  const done = <T>(data: T): Checked<T> =>
    Object.keys(errors).length ? { errors } : { data };
  return { errors, text, email, done };
}

export function checkDemo(form: FormData) {
  const { text, email, done } = reader(form);
  return done({
    name: text("name", "Name", 100, true),
    email: email("email"),
    company: text("company", "Company", 150),
    service: text("service", "Service", 60),
    message: text("msg", "The message", 5000, false, true),
  });
}

export function checkApplication(form: FormData) {
  const { errors, text, email, done } = reader(form);
  const resume = form.get("resume");
  if (!resume || typeof resume === "string" || !resume.size)
    errors.resume = "Please attach your resume.";
  else if (!/\.(pdf|docx?)$/i.test(resume.name))
    errors.resume = "The resume must be a PDF or Word file.";
  else if (resume.size > RESUME_MAX)
    errors.resume = "The resume is larger than 4 MB.";
  return done({
    role: text("role", "Role", 150),
    name: text("name", "Name", 100, true),
    email: email("email"),
    phone: text("phone", "Phone", 40),
    note: text("note", "The note", 5000, false, true),
    resume: resume as File,
  });
}

// first bytes of a PDF, .docx (zip) or .doc file
export function looksLikeResume(bytes: Uint8Array) {
  const starts = (...head: number[]) =>
    head.every((byte, i) => bytes[i] === byte);
  return (
    starts(0x25, 0x50, 0x44, 0x46) ||
    starts(0x50, 0x4b, 0x03, 0x04) ||
    starts(0xd0, 0xcf, 0x11, 0xe0)
  );
}
