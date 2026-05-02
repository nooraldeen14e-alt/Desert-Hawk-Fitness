import { Router, type IRouter } from "express";
import { Resend } from "resend";
import { z } from "zod";

const router: IRouter = Router();

const ContactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(200),
  message: z.string().trim().min(1, "Message is required").max(5000),
});

const TO_ADDRESS = process.env.CONTACT_TO_EMAIL ?? "nooraldeen14e@gmail.com";
const FROM_ADDRESS = process.env.CONTACT_FROM_EMAIL ?? "Desert Hawk Gym <onboarding@resend.dev>";

router.post("/contact", async (req, res) => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    req.log.error("RESEND_API_KEY is not configured");
    return res.status(500).json({ error: "Email service is not configured" });
  }

  const parsed = ContactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid input",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { name, email, message } = parsed.data;
  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: [TO_ADDRESS],
      replyTo: email,
      subject: `New Message from ${name} — Desert Hawk Gym`,
      text: [
        `New message from the Desert Hawk Gym website contact form.`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; background:#0a0a0a; color:#e5e5e5; padding:32px;">
          <div style="max-width:600px; margin:0 auto; background:#141414; border:1px solid #2a2a2a; padding:32px;">
            <h1 style="color:#F97316; font-size:24px; letter-spacing:2px; margin:0 0 24px; text-transform:uppercase;">
              Desert Hawk Gym — New Inquiry
            </h1>
            <table style="width:100%; border-collapse:collapse;">
              <tr>
                <td style="padding:8px 0; color:#888; text-transform:uppercase; font-size:12px; letter-spacing:1px;">Name</td>
                <td style="padding:8px 0; color:#fff;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#888; text-transform:uppercase; font-size:12px; letter-spacing:1px;">Email</td>
                <td style="padding:8px 0; color:#fff;">${escapeHtml(email)}</td>
              </tr>
            </table>
            <div style="margin-top:24px; padding-top:24px; border-top:1px solid #2a2a2a;">
              <div style="color:#888; text-transform:uppercase; font-size:12px; letter-spacing:1px; margin-bottom:12px;">Message</div>
              <div style="color:#fff; line-height:1.6; white-space:pre-wrap;">${escapeHtml(message)}</div>
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      req.log.error({ err: error }, "Resend API returned error");
      return res.status(502).json({ error: "Failed to send message" });
    }

    req.log.info({ id: data?.id }, "Contact email sent");
    return res.status(200).json({ ok: true });
  } catch (err: any) {
    req.log.error({ err }, "Failed to send contact email");
    return res.status(500).json({ error: "Failed to send message" });
  }
});

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export default router;
