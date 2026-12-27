"use client";

import Link from "next/link";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { checkApplication, checkDemo, type Errors } from "@/lib/validate";

type State = "idle" | "sending" | "sent" | "failed";

function useSend(
  address: string,
  check: (form: FormData) => { errors?: Errors },
) {
  const [state, setState] = useState<State>("idle");
  const [wrong, setWrong] = useState("");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const stop = (errors: Errors) => {
      setWrong(Object.values(errors)[0]);
      setState("idle");
    };
    const found = check(form).errors;
    if (found) return stop(found);
    setWrong("");
    setState("sending");
    try {
      const response = await fetch(address, { method: "POST", body: form });
      if (response.ok) return setState("sent");
      const answer =
        response.status === 400
          ? await response.json().catch(() => null)
          : null;
      if (answer?.errors) stop(answer.errors);
      else setState("failed");
    } catch {
      setState("failed"); // no connection
    }
  }
  return { state, wrong, send };
}

function Note({
  state,
  wrong,
  inbox,
}: {
  state: State;
  wrong: string;
  inbox: string;
}) {
  return (
    <span className="note" role="status">
      {state === "sending" ? (
        "Sending…"
      ) : state === "failed" ? (
        <>
          This did not go through. Please write to{" "}
          <a href={`mailto:${inbox}`}>{inbox}</a>.
        </>
      ) : (
        wrong || <Link href="/privacy">Privacy policy</Link>
      )}
    </span>
  );
}

function Sent({ label, children }: { label: string; children: ReactNode }) {
  return (
    // focus here so a screen reader announces the result
    <div className="done" tabIndex={-1} ref={(el) => el?.focus()}>
      <div className="eyebrow">{label}</div>
      <h3 className="t-h3" style={{ marginBottom: 8 }}>
        Thank you.
      </h3>
      <p className="sub" style={{ margin: 0 }}>
        {children}
      </p>
    </div>
  );
}

// honeypot: people leave it empty, bots fill it
const Trap = () => (
  <input
    className="trap"
    name="website"
    tabIndex={-1}
    autoComplete="off"
    aria-hidden="true"
  />
);

export function DemoForm({
  services,
  inbox,
}: {
  services: string[];
  inbox: string;
}) {
  const id = useId();
  const { state, wrong, send } = useSend("/api/demo", checkDemo);
  if (state === "sent")
    return (
      <Sent label="Request sent">
        We reply by email and find a time that suits you.
      </Sent>
    );
  return (
    <form className="wipe" onSubmit={send}>
      <div>
        <label htmlFor={`${id}name`}>Name</label>
        <input
          id={`${id}name`}
          name="name"
          required
          maxLength={100}
          autoComplete="name"
        />
      </div>
      <div>
        <label htmlFor={`${id}email`}>Work email</label>
        <input
          id={`${id}email`}
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
        />
      </div>
      <div>
        <label htmlFor={`${id}company`}>Company</label>
        <input
          id={`${id}company`}
          name="company"
          maxLength={150}
          autoComplete="organization"
        />
      </div>
      <div>
        <label htmlFor={`${id}service`}>Service</label>
        <select id={`${id}service`} name="service">
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="full">
        <label htmlFor={`${id}msg`}>What are you building?</label>
        <textarea id={`${id}msg`} name="msg" rows={5} maxLength={5000} />
      </div>
      <div className="full">
        <button
          className="btn btn-p"
          type="submit"
          disabled={state === "sending"}
        >
          Request demo
        </button>
        <Note state={state} wrong={wrong} inbox={inbox} />
      </div>
      <Trap />
    </form>
  );
}

// without a role, the form sends a general resume
export function ApplyForm({ role, inbox }: { role?: string; inbox: string }) {
  const id = useId();
  const { state, wrong, send } = useSend("/api/apply", checkApplication);
  if (state === "sent")
    return (
      <Sent label="Application sent">Your application is with our team.</Sent>
    );
  return (
    <form onSubmit={send}>
      <input type="hidden" name="role" value={role ?? ""} />
      <div>
        <label htmlFor={`${id}name`}>Name</label>
        <input
          id={`${id}name`}
          name="name"
          required
          maxLength={100}
          autoComplete="name"
        />
      </div>
      <div>
        <label htmlFor={`${id}email`}>Email</label>
        <input
          id={`${id}email`}
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
        />
      </div>
      <div>
        <label htmlFor={`${id}phone`}>Phone</label>
        <input
          id={`${id}phone`}
          name="phone"
          type="tel"
          maxLength={40}
          autoComplete="tel"
        />
      </div>
      <div>
        <label htmlFor={`${id}resume`}>Resume (PDF or Word, up to 4 MB)</label>
        <input
          id={`${id}resume`}
          name="resume"
          type="file"
          required
          accept=".pdf,.doc,.docx"
        />
      </div>
      <div className="full">
        <label htmlFor={`${id}note`}>Anything to add?</label>
        <textarea id={`${id}note`} name="note" rows={4} maxLength={5000} />
      </div>
      <div className="full">
        <button
          className="btn btn-p"
          type="submit"
          disabled={state === "sending"}
        >
          {role ? "Apply for this role" : "Send resume"}
        </button>
        <Note state={state} wrong={wrong} inbox={inbox} />
      </div>
      <Trap />
    </form>
  );
}
