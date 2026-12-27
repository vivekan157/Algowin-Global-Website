import { company } from "@/content/site";
import { sendMail } from "@/lib/mail";
import { checkApplication, looksLikeResume } from "@/lib/validate";

// shortcut: only a hidden field stops spam, no rate limit. Add Turnstile if spam gets through.
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form)
    return Response.json(
      { errors: { form: "The application could not be read." } },
      { status: 400 },
    );
  if (form.get("website")) return Response.json({ ok: true }); // a bot filled the hidden field: answer ok, send nothing

  const { data, errors } = checkApplication(form);
  if (errors) return Response.json({ errors }, { status: 400 });
  const resume = Buffer.from(await data.resume.arrayBuffer());
  if (!looksLikeResume(resume))
    return Response.json(
      { errors: { resume: "The resume must be a PDF or Word file." } },
      { status: 400 },
    );

  try {
    await sendMail({
      to: company.careersEmail,
      replyTo: data.email,
      subject: `Application: ${data.role || "no open role"}, ${data.name}`,
      text: [
        `Role: ${data.role || "none (resume for a later opening)"}`,
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || "not given"}`,
        "",
        data.note || "No note.",
      ].join("\n"),
      attachments: [
        {
          filename: data.resume.name.replace(/[^\w.\- ]+/g, "_").slice(-80),
          content: resume,
        },
      ],
    });
  } catch (error) {
    console.error("Application not sent", error);
    return Response.json(
      { errors: { form: "The application could not be sent." } },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
