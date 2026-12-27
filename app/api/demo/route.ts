import { company } from "@/content/site";
import { postForm } from "@/lib/mail";
import { checkDemo } from "@/lib/validate";

export const POST = (request: Request) =>
  postForm(request, "request", async (form) => {
    const { data, errors } = checkDemo(form);
    if (errors) return { errors };
    return {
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
    };
  });
