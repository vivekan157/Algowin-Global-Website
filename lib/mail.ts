import { Resend } from "resend";

// settings: RESEND_API_KEY and MAIL_FROM, see .env.example
type Mail = {
  to: string;
  subject: string;
  text: string;
  replyTo: string;
  attachments?: { filename: string; content: Buffer }[];
};

export async function sendMail(mail: Mail) {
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
