import { company } from "@/content/site";
import { sendMail } from "@/lib/mail";
import { checkDemo } from "@/lib/validate";

// shortcut: only a hidden field stops spam, no rate limit. Add Turnstile if spam gets through.
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form)
    return Response.json(
      { errors: { form: "The request could not be read." } },
      { status: 400 },
    );
  if (form.get("website")) return Response.json({ ok: true }); // a bot filled the hidden field: answer ok, send nothing

  const { data, errors } = checkDemo(form);
  if (errors) return Response.json({ errors }, { status: 400 });

  try {
    await sendMail({
      to: company.salesEmail,
      replyTo: data.email,
      subject: `Demo request: ${data.name}${data.company && `, ${data.company}`}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Company: ${data.company || "not given"}`,
        `Service: ${data.service || "not given"}`,
        "",
        data.message || "No message.",
      ].join("\n"),
    });
  } catch (error) {
    console.error("Demo request not sent", error);
    return Response.json(
      { errors: { form: "The request could not be sent." } },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
