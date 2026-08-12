import nodemailer from "nodemailer";

export const runtime = "nodejs";

const recipient = process.env.ENQUIRY_RECIPIENT_EMAIL;
const sender = "noreply@amhs.in";

type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  class: string;
  message: string;
};

function escapeHtml(value: string) {
  return value.trim().replace(
    /[&<>'"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      })[character] ?? character,
  );
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = escapeHtml(body.name);
  const phone = escapeHtml(body.phone);
  const email = escapeHtml(body.email);
  const interestedClass = escapeHtml(body.class);
  const message = escapeHtml(body.message);

  if (
    name.length < 2 ||
    name.length > 100 ||
    !/^\+?[\d\s()-]{10,20}$/.test(phone) ||
    (email &&
      (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) ||
    interestedClass.length < 2 ||
    interestedClass.length > 50 ||
    message.length < 10 ||
    message.length > 2000
  ) {
    return Response.json(
      { error: "Please check the enquiry details and try again." },
      { status: 400 },
    );
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;

  if (!host || !user || !password || !Number.isInteger(port)) {
    console.error("SMTP environment variables are not configured.");
    return Response.json(
      { error: "The enquiry service is temporarily unavailable." },
      { status: 503 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: process.env.SMTP_SECURE === "true",
      auth: { user, pass: password },
    });

    await transporter.sendMail({
      from: sender,
      to: recipient,
      ...(email ? { replyTo: email } : {}),
      subject: `New Admission Enquiry — ${name} | ${interestedClass}`,
      text: [
        "NEW ADMISSION ENQUIRY",
        "===================",
        "",
        `Name:              ${name}`,
        `Phone:             ${phone}`,
        `Email:             ${email || "Not provided"}`,
        `Class Interested:  ${interestedClass}`,
        "",
        "MESSAGE",
        "-------",
        message,
        "",
        "-------------------",
        "Reply directly to this email to respond to the enquiry.",
        "This enquiry was submitted through the Alpha Model High School website.",
      ].join("\n"),
      html: `
        <div style="margin:0; padding:32px 16px; background:#f2f1eb; font-family:Arial,Helvetica,sans-serif; color:#26251c; line-height:1.5;">
          <div style="max-width:640px; margin:0 auto; background:#ffffff; border:1px solid #deddd4;">
            <div style="padding:28px 32px; background:#26251c; color:#efece3;">
              <p style="margin:0 0 8px; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#d6c899;">Alpha Model High School</p>
              <h1 style="margin:0; font-family:Georgia,'Times New Roman',serif; font-size:28px; line-height:1.15; font-weight:normal;">New website enquiry</h1>
              <p style="margin:12px 0 0; font-size:13px; color:#d9d8ce;">A parent or student has contacted the school through the website.</p>
            </div>

            <div style="padding:28px 32px;">
              <p style="margin:0 0 18px; font-size:12px; letter-spacing:1.5px; text-transform:uppercase; color:#777866;">Contact details</p>
              <table role="presentation" style="width:100%; border-collapse:collapse; font-size:14px;">
                <tr><td style="padding:10px 0; width:38%; border-bottom:1px solid #e8e7df; color:#777866;">Name</td><td style="padding:10px 0; border-bottom:1px solid #e8e7df; font-weight:bold;">${name}</td></tr>
                <tr><td style="padding:10px 0; border-bottom:1px solid #e8e7df; color:#777866;">Phone</td><td style="padding:10px 0; border-bottom:1px solid #e8e7df;"><a href="tel:${phone}" style="color:#5e623e; text-decoration:underline;">${phone}</a></td></tr>
                <tr><td style="padding:10px 0; border-bottom:1px solid #e8e7df; color:#777866;">Email</td><td style="padding:10px 0; border-bottom:1px solid #e8e7df;">${email ? `<a href="mailto:${email}" style="color:#5e623e; text-decoration:underline;">${email}</a>` : "Not provided"}</td></tr>
                <tr><td style="padding:10px 0; color:#777866;">Class interested in</td><td style="padding:10px 0; font-weight:bold;">${interestedClass}</td></tr>
              </table>
              <p style="margin:28px 0 12px; font-size:12px; letter-spacing:1.5px; text-transform:uppercase; color:#777866;">Message</p>
              <div style="padding:16px; border-left:4px solid #b8a878; background:#f7f6f0; font-size:14px;">${message}</div>
              <div style="margin-top:28px; padding-top:20px; border-top:1px solid #e8e7df; font-size:12px; color:#777866;">
                Reply directly to this email to respond to ${name}.
              </div>
            </div>
            <div style="padding:18px 32px; background:#efece3; font-size:11px; color:#777866;">
              LIFE IS WHAT, WE MAKE IT.<br />Submitted through amhs.in
            </div>
          </div>
        </div>
      `,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return Response.json(
      {
        error:
          "We could not send your enquiry. Please call the school directly.",
      },
      { status: 502 },
    );
  }
}
