import { Resend } from "resend";
import type { Errors } from "./validate";

// settings: RESEND_API_KEY and MAIL_FROM, see .env.example
type Mail = {
  to: string;
  subject: string;
  text: string;
  replyTo: string;
  attachments?: { filename: string; content: Buffer }[];
};

async function sendMail(mail: Mail) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!key || !from) {
    if (process.env.NODE_ENV === "production")
      throw new Error(
        "Email is not set up: RESEND_API_KEY and MAIL_FROM are missing.",
      );
    // no key in dev: print the mail instead of sending it
    const files = mail.attachments?.map(
      (file) => `${file.filename} (${file.content.length} bytes)`,
    );
    console.log("Email not sent (no RESEND_API_KEY). It would have been:", {
      ...mail,
      attachments: files,
    });
    return;
  }
  const { error } = await new Resend(key).emails.send({ from, ...mail });
  if (error) throw new Error(`Resend refused the email: ${error.message}`);
}

// The two form routes. what: "request" or "application". read: the mail to send, or what is wrong in the form.
// shortcut: only a hidden field stops spam, no rate limit. Add Turnstile if spam gets through.
export async function postForm(
  request: Request,
  what: string,
  read: (form: FormData) => Promise<Mail | { errors: Errors }>,
) {
  const form = await request.formData().catch(() => null);
  if (!form)
    return Response.json(
      { errors: { form: `The ${what} could not be read.` } },
      { status: 400 },
    );
  if (form.get("website")) return Response.json({ ok: true }); // a bot filled the hidden field: answer ok, send nothing

  const mail = await read(form);
  if ("errors" in mail) return Response.json(mail, { status: 400 });
  try {
    await sendMail(mail);
  } catch (error) {
    console.error(`The ${what} was not sent`, error);
    return Response.json(
      { errors: { form: `The ${what} could not be sent.` } },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
