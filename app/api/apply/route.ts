import { company } from "@/content/site";
import { postForm } from "@/lib/mail";
import { checkApplication, looksLikeResume } from "@/lib/validate";

export const POST = (request: Request) =>
  postForm(request, "application", async (form) => {
    const { data, errors } = checkApplication(form);
    if (errors) return { errors };
    const resume = Buffer.from(await data.resume.arrayBuffer());
    if (!looksLikeResume(resume))
      return { errors: { resume: "The resume must be a PDF or Word file." } };
    return {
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
    };
  });
