"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  // Sent back on errors so the form keeps what the visitor typed.
  values?: { name: string; email: string; message: string };
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const values = { name, email, message };

  // Hidden spam-trap field: real visitors leave it empty.
  if (String(formData.get("company") ?? "") !== "") {
    return { status: "success", message: "Message sent." };
  }

  if (name.length < 2 || name.length > 80) {
    return {
      status: "error",
      message: "Enter your name (2 to 80 characters).",
      values,
    };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    return { status: "error", message: "Enter a valid email address.", values };
  }
  if (message.length < 10 || message.length > 2000) {
    return {
      status: "error",
      message: "Write a message of 10 to 2000 characters.",
      values,
    };
  }

  try {
    // Loaded here so a missing database never breaks the rest of the site.
    const { prisma } = await import("@/lib/prisma");
    await prisma.contact.create({ data: { name, email, message } });
    return {
      status: "success",
      message: "Message sent. I'll reply to the email you entered.",
    };
  } catch (error) {
    console.error("Contact form: could not save message", error);
    return {
      status: "error",
      message:
        "Your message didn't send. Try again, or email skayub929@gmail.com.",
      values,
    };
  }
}
