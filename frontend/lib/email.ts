const BREVO_API = "https://api.brevo.com/v3/smtp/email";

function getApiKey() {
  const key = process.env.BREVO_API_KEY;
  if (!key) throw new Error("BREVO_API_KEY not configured");
  return key;
}

async function sendBrevoEmail(payload: {
  sender: { name: string; email: string };
  to: { email: string; name: string }[];
  subject: string;
  htmlContent: string;
}) {
  const res = await fetch(BREVO_API, {
    method: "POST",
    headers: {
      "api-key": getApiKey(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Brevo API error ${res.status}: ${body}`);
  }

  return res.json();
}

export async function sendContactNotification(data: {
  name: string;
  email: string;
  subject?: string | null;
  message: string;
}) {
  const ownerEmail = process.env.CONTACT_EMAIL || "ekwogeprosperekwoge@gmail.com";
  const ownerName = process.env.CONTACT_EMAIL_NAME || "Ekwoge Prosper";

  await sendBrevoEmail({
    sender: { name: data.name, email: data.email },
    to: [{ email: ownerEmail, name: ownerName }],
    subject: `New Contact Message: ${data.subject || "No Subject"}`,
    htmlContent: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <h2 style="color:#8B5CF6;">New Contact Message</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px 0;color:#666;font-size:14px;width:100px;"><strong>Name:</strong></td><td style="padding:8px 0;color:#333;font-size:14px;">${data.name}</td></tr>
          <tr><td style="padding:8px 0;color:#666;font-size:14px;"><strong>Email:</strong></td><td style="padding:8px 0;color:#333;font-size:14px;"><a href="mailto:${data.email}" style="color:#8B5CF6;">${data.email}</a></td></tr>
          ${data.subject ? `<tr><td style="padding:8px 0;color:#666;font-size:14px;"><strong>Subject:</strong></td><td style="padding:8px 0;color:#333;font-size:14px;">${data.subject}</td></tr>` : ""}
        </table>
        <hr style="border:none;border-top:1px solid #eee;margin:16px 0;" />
        <p style="color:#333;font-size:14px;line-height:1.6;white-space:pre-wrap;">${data.message.replace(/\n/g, "<br>")}</p>
        <hr style="border:none;border-top:1px solid #eee;margin:16px 0;" />
        <p style="color:#999;font-size:12px;">Sent from your portfolio contact form.</p>
      </div>
    `,
  });
}

export async function sendAutoReply(data: {
  name: string;
  email: string;
}) {
  const ownerEmail = process.env.CONTACT_EMAIL || "ekwogeprosperekwoge@gmail.com";
  const ownerName = process.env.CONTACT_EMAIL_NAME || "Ekwoge Prosper";
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Portfolio";

  await sendBrevoEmail({
    sender: { name: ownerName, email: ownerEmail },
    to: [{ email: data.email, name: data.name }],
    subject: `Thank You for Contacting ${siteName}`,
    htmlContent: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <div style="text-align:center;padding:32px 0;">
          <div style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,#8B5CF6,#6D28D9);display:inline-flex;align-items:center;justify-content:center;margin-bottom:16px;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2L15 22L11 13L2 9L22 2Z"/></svg>
          </div>
          <h1 style="color:#1a1a2e;font-size:24px;margin:0 0 8px;">Thank You, ${data.name}!</h1>
          <p style="color:#666;font-size:15px;line-height:1.6;max-width:400px;margin:0 auto;">
            I received your message and will get back to you as soon as possible.
          </p>
        </div>
        <hr style="border:none;border-top:1px solid #eee;" />
        <p style="color:#999;font-size:13px;text-align:center;padding:16px 0;">
          &copy; ${new Date().getFullYear()} ${siteName}. All rights reserved.
        </p>
      </div>
    `,
  });
}
