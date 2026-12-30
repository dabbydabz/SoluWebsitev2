import { after } from "next/server"
import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

function welcomeEmailHtml(name: string): string {
  const firstName = name?.split(" ")[0] || "there"
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>You're in.</title>
</head>
<body style="margin:0;padding:0;background-color:#FBE9E4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FBE9E4" style="background-color:#FBE9E4;background-image:radial-gradient(circle at 0% 0%, rgba(244,168,138,0.75) 0%, rgba(244,168,138,0) 55%),radial-gradient(circle at 100% 0%, rgba(180,138,232,0.6) 0%, rgba(180,138,232,0) 50%),radial-gradient(circle at 100% 100%, rgba(243,180,140,0.8) 0%, rgba(243,180,140,0) 55%);padding:40px 16px;">
  <tr>
    <td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">

        <!-- Logo -->
        <tr>
          <td align="center" style="padding-bottom:28px;">
            <img src="https://solu.ae/images/solu-logo-full.png" alt="Solu" width="80" style="display:block;" />
          </td>
        </tr>

        <!-- Main card -->
        <tr>
          <td bgcolor="#ffffff" style="background:#ffffff;border-radius:20px;padding:36px 32px;border:1px solid #E8E6E3;">

            <!-- Heading -->
            <h1 style="margin:0 0 16px;font-size:26px;font-weight:800;line-height:1.2;color:#111111;letter-spacing:-0.3px;">
              You're in, ${firstName}.
            </h1>

            <!-- Body -->
            <p style="margin:0 0 24px;font-size:15px;line-height:1.7;color:#555555;">
              The first 300 members to subscribe get Solu+ at <strong style="color:#111111;">AED 149.99/year, locked in forever</strong>, even as the price goes up. Your spot is waiting.
            </p>

            <!-- Claim button -->
            <table cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:10px;">
              <tr>
                <td align="center">
                  <a href="https://solu-api-uae.azurewebsites.net/v1/checkout/founding?src=welcome-email" style="display:block;background:#F7941D;color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;padding:16px 12px;border-radius:100px;text-align:center;">
                    Claim my founding member spot
                  </a>
                </td>
              </tr>
            </table>
            <p style="margin:0 0 28px;font-size:12px;color:#999999;text-align:center;">Starts with a 7-day free trial.</p>

            <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#555555;">
              <strong style="color:#111111;">Solu is live.</strong> Download it and sign in with the same email you pay with (on Apple, choose Share My Email). Solu+ will already be on your account.
            </p>

            <!-- Store buttons -->
            <table cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:28px;">
              <tr>
                <td align="center" width="50%" style="padding:0 6px 0 0;">
                  <a href="https://apps.apple.com/ae/app/solu-womens-wellness-cycle/id6844181669" style="display:block;background:#ffffff;color:#C97415;border:1.5px solid #F7941D;font-size:15px;font-weight:700;text-decoration:none;padding:12px 12px;border-radius:100px;text-align:center;">
                    App Store
                  </a>
                </td>
                <td align="center" width="50%" style="padding:0 0 0 6px;">
                  <a href="https://play.google.com/store/apps/details?id=com.solu.solumobile" style="display:block;background:#ffffff;color:#C97415;border:1.5px solid #F7941D;font-size:15px;font-weight:700;text-decoration:none;padding:12px 12px;border-radius:100px;text-align:center;">
                    Google Play
                  </a>
                </td>
              </tr>
            </table>

            <!-- Divider -->
            <table cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:24px;">
              <tr>
                <td style="border-top:1px solid #EEECE9;font-size:0;">&nbsp;</td>
              </tr>
            </table>

            <!-- Blog nudge -->
            <p style="margin:0 0 4px;font-size:12px;color:#999999;text-transform:uppercase;letter-spacing:0.05em;">From the blog</p>
            <a href="https://solu.ae/blog" style="color:#111111;font-size:15px;font-weight:600;text-decoration:none;">
              Read our latest articles
            </a>

          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td align="center" style="padding-top:28px;">
            <p style="margin:0 0 6px;font-size:13px;color:#999999;">The Solu team</p>
            <p style="margin:0;font-size:11px;color:#BBBBBB;line-height:1.6;">
              You received this because you signed up at solu.ae.<br/>
              <a href="https://solu.ae" style="color:#BBBBBB;text-decoration:underline;">Visit solu.ae</a>
            </p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>
</body>
</html>`
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, whatsapp, whatsappOptIn } = await req.json()
    const optedIn = whatsappOptIn === true
    if (!email || typeof email !== "string") {
      return NextResponse.json({ success: false }, { status: 400 })
    }

    const webhookUrl = process.env.SLACK_WAITLIST_WEBHOOK
    if (!webhookUrl) {
      console.error("SLACK_WAITLIST_WEBHOOK is not set")
      return NextResponse.json({ success: false }, { status: 500 })
    }

    const timestamp = new Date().toLocaleString("en-AE", {
      timeZone: "Asia/Dubai",
      dateStyle: "medium",
      timeStyle: "short",
    })

    const fields: object[] = [
      { type: "mrkdwn", text: `*Name*\n${name || "_Not provided_"}` },
      { type: "mrkdwn", text: `*Email*\n${email}` },
      { type: "mrkdwn", text: `*WhatsApp*\n${whatsapp || "_Not provided_"}` },
      { type: "mrkdwn", text: `*WhatsApp opt-in*\n${optedIn ? "Yes" : "No"}` },
      { type: "mrkdwn", text: `*Signed up*\n${timestamp}` },
    ]

    const body = {
      text: `New waitlist signup: ${email}`,
      attachments: [
        {
          color: "#F7941D",
          blocks: [
            {
              type: "section",
              text: { type: "mrkdwn", text: "*New waitlist signup*" },
            },
            { type: "section", fields },
          ],
        },
      ],
    }

    const slackRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    if (!slackRes.ok) {
      console.error("Slack webhook error:", await slackRes.text())
      return NextResponse.json({ success: false }, { status: 500 })
    }

    const trimmedEmail = email.trim()
    const trimmedName = name?.trim()
    const firstName = trimmedName?.split(" ")[0] || "there"
    const sheetsWebhook = process.env.GOOGLE_SHEETS_WEBHOOK

    // Run after response is sent — keeps serverless function alive for async work
    after(async () => {
      // Create the Resend client here, not at module load, so builds without the key (previews) don't fail
      const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null
      await Promise.allSettled([
        sheetsWebhook
          ? fetch(sheetsWebhook, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ name: trimmedName, email: trimmedEmail, whatsapp, whatsappOptIn: optedIn }),
            })
          : Promise.resolve(),
        resend
          ? resend.emails.send({
              from: "Solu <hello@solu.ae>",
              to: trimmedEmail,
              subject: "You're in. Claim your founding member spot.",
              html: welcomeEmailHtml(firstName),
            })
          : Promise.resolve(),
        resend && process.env.RESEND_AUDIENCE_ID
          ? resend.contacts.create({
              email: trimmedEmail,
              firstName: trimmedName?.split(" ")[0] || undefined,
              lastName: trimmedName?.split(" ").slice(1).join(" ") || undefined,
              audienceId: process.env.RESEND_AUDIENCE_ID,
              unsubscribed: false,
            })
          : Promise.resolve(),
      ])
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Waitlist API error:", err)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
