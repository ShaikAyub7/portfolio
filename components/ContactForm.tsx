"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/utils/action";

const initialState: ContactState = { status: "idle", message: "" };

const fieldClass =
  "mt-2 w-full border border-line bg-surface px-3 py-2.5 text-base";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendMessage,
    initialState,
  );

  return (
    <form action={formAction} className="contact-form space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-medium">
          Your name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          defaultValue={state.values?.name}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-medium">
          Your email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state.values?.email}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          defaultValue={state.values?.message}
          className={`${fieldClass} resize-y`}
        />
      </div>

      {/* Spam trap: people never see this field, bots fill it. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="site-button site-button-primary disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
        </button>

        <p
          role="status"
          className={`text-sm ${
            state.status === "error" ? "text-red-700" : "text-live"
          }`}
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}
