import { NextResponse } from 'next/server'
import { Resend } from 'resend'

function escapeHtml(str: string): string {
  if (!str) return ''
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function generateNoticeEmailHtml({
  refNo,
  dateIssued,
  forTo,
  subject,
  body,
  hasLink,
  linkUrl,
  undersigned,
  designation,
  department,
  pdfFilename,
}: {
  refNo?: string
  dateIssued?: string
  forTo?: string
  subject: string
  body: string
  hasLink?: boolean
  linkUrl?: string | null
  undersigned?: string
  designation?: string
  department?: string
  pdfFilename: string
}) {
  const formattedBody = (body || '')
    .split('\n')
    .filter((p: string) => p.trim())
    .map((p: string) => `<p style="margin: 0 0 16px; font-size: 15px; line-height: 1.65; color: #334155;">${escapeHtml(p)}</p>`)
    .join('')

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
    <!-- Top Header -->
    <tr>
      <td style="background-color: #001E43; padding: 24px 32px; text-align: left;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td>
              <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #38BDF8; margin-bottom: 4px;">
                CAREER DEVELOPMENT CENTRE
              </div>
              <div style="font-size: 18px; font-weight: 700; color: #FFFFFF; letter-spacing: -0.3px;">
                Indira Gandhi Institute of Technology, Sarang
              </div>
              <div style="font-size: 12px; color: #94A3B8; margin-top: 2px;">
                An Autonomous Institute of Govt. of Odisha
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Notice Metadata Row -->
    <tr>
      <td style="background-color: #F1F5F9; padding: 12px 32px; border-bottom: 1px solid #E2E8F0;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td style="font-size: 12px; font-weight: 600; color: #475569;">
              <strong style="color: #0F172A;">Ref No:</strong> ${escapeHtml(refNo || 'IGIT/CDC/NOTICE')}
            </td>
            <td style="font-size: 12px; font-weight: 600; color: #475569; text-align: right;">
              <strong style="color: #0F172A;">Date:</strong> ${escapeHtml(dateIssued || new Date().toISOString().split('T')[0])}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Notice Body -->
    <tr>
      <td style="padding: 32px;">
        ${forTo ? `<div style="font-size: 13px; font-weight: 600; color: #64748B; margin-bottom: 16px;">To: ${escapeHtml(forTo)}</div>` : ''}

        <div style="border-left: 3px solid #4F46E5; padding-left: 14px; margin-bottom: 24px;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #4F46E5;">
            OFFICIAL NOTICE SUBJECT
          </div>
          <h1 style="font-size: 18px; font-weight: 700; color: #0F172A; margin: 4px 0 0; line-height: 1.4;">
            ${escapeHtml(subject)}
          </h1>
        </div>

        <div style="margin-bottom: 24px;">
          ${formattedBody}
        </div>

        ${hasLink && linkUrl ? `
        <div style="margin: 28px 0; text-align: center;">
          <a href="${escapeHtml(linkUrl)}" target="_blank" style="display: inline-block; background-color: #4F46E5; color: #FFFFFF; font-weight: 600; font-size: 14px; padding: 12px 24px; border-radius: 8px; text-decoration: none;">
            Open Associated Link &rarr;
          </a>
        </div>
        ` : ''}

        <!-- Attached PDF Callout -->
        <div style="background-color: #EEF2FF; border: 1px solid #C7D2FE; border-radius: 8px; padding: 14px 18px; margin: 28px 0;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            <tr>
              <td style="font-size: 13px; color: #3730A3;">
                <strong style="font-size: 14px; display: block; margin-bottom: 2px;">Official PDF Notice Attached</strong>
                The generated document <span style="font-weight: 600; color: #4338CA;">${escapeHtml(pdfFilename)}</span> is attached with institutional letterhead and signatures.
              </td>
            </tr>
          </table>
        </div>

        <!-- Official Sign-off -->
        <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid #E2E8F0;">
          <div style="font-size: 14px; font-weight: 700; color: #0F172A;">
            ${escapeHtml(undersigned || 'Placement Officer')}
          </div>
          <div style="font-size: 13px; color: #64748B; margin-top: 2px;">
            ${escapeHtml(designation || 'Head of Department / Placement Directorate')}
          </div>
          <div style="font-size: 12px; color: #94A3B8; margin-top: 2px;">
            ${escapeHtml(department || 'Career Development Centre')}, IGIT Sarang
          </div>
        </div>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: #F8FAFC; padding: 20px 32px; border-top: 1px solid #E2E8F0; text-align: center; font-size: 12px; color: #94A3B8; line-height: 1.5;">
        This automated broadcast is issued by the Career Development Centre, Indira Gandhi Institute of Technology (IGIT), Sarang.<br />
        Dhenkanal, Odisha — 759146 · <a href="mailto:cdc@igitsarang.ac.in" style="color: #6366F1; text-decoration: none;">cdc@igitsarang.ac.in</a>
      </td>
    </tr>
  </table>
</body>
</html>
`
}

export async function POST(req: Request) {
  try {
    const payload = await req.json()
    const {
      emails,
      subject,
      body,
      refNo,
      dateIssued,
      forTo,
      undersigned,
      designation,
      department,
      hasLink,
      linkUrl,
      pdfBase64,
      pdfUrl,
    } = payload

    if (!emails || !Array.isArray(emails) || emails.length === 0) {
      return NextResponse.json({ error: 'At least one recipient email is required.' }, { status: 400 })
    }

    if (!subject || !body) {
      return NextResponse.json({ error: 'Notice subject and body are required.' }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        {
          error: 'Resend API key is not configured. Please add RESEND_API_KEY to your .env.local file.',
          missingConfig: true,
        },
        { status: 400 }
      )
    }

    const resend = new Resend(apiKey)
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'CDC IGIT Sarang <onboarding@resend.dev>'
    const pdfFilename = `Notice_${(refNo || 'IGIT_CDC').replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`

    // Build attachment
    const attachments: Array<{ filename: string; content?: Buffer; path?: string }> = []

    if (pdfBase64) {
      try {
        attachments.push({
          filename: pdfFilename,
          content: Buffer.from(pdfBase64, 'base64'),
        })
      } catch (bufErr) {
        console.error('Error decoding base64 PDF:', bufErr)
      }
    } else if (pdfUrl) {
      try {
        const fetchRes = await fetch(pdfUrl)
        if (fetchRes.ok) {
          const arrayBuf = await fetchRes.arrayBuffer()
          attachments.push({
            filename: pdfFilename,
            content: Buffer.from(arrayBuf),
          })
        } else {
          attachments.push({
            filename: pdfFilename,
            path: pdfUrl,
          })
        }
      } catch (fetchErr) {
        console.warn('Failed to pre-fetch PDF from URL, attaching as path:', fetchErr)
        attachments.push({
          filename: pdfFilename,
          path: pdfUrl,
        })
      }
    }

    const emailHtml = generateNoticeEmailHtml({
      refNo,
      dateIssued,
      forTo,
      subject,
      body,
      hasLink: Boolean(hasLink),
      linkUrl,
      undersigned,
      designation,
      department,
      pdfFilename,
    })

    // Filter valid emails
    const validEmails = emails.filter((em: string) => typeof em === 'string' && em.includes('@'))
    if (validEmails.length === 0) {
      return NextResponse.json({ error: 'No valid recipient email addresses found.' }, { status: 400 })
    }

    // Send emails in batches of up to 50 recipients so each recipient receives a private message
    const CHUNK_SIZE = 50
    let totalSent = 0
    const errors: string[] = []

    for (let i = 0; i < validEmails.length; i += CHUNK_SIZE) {
      const chunk = validEmails.slice(i, i + CHUNK_SIZE)
      const batchPayload = chunk.map((email: string) => ({
        from: fromEmail,
        to: email,
        subject: `[CDC Notice] ${subject}`,
        html: emailHtml,
        attachments: attachments.length > 0 ? attachments : undefined,
      }))

      try {
        const { data, error } = await resend.batch.send(batchPayload)
        if (error) {
          console.error('[Resend Batch Error]:', error)
          errors.push(error.message)
        } else if (data) {
          totalSent += Array.isArray(data.data) ? data.data.length : chunk.length
        }
      } catch (err: any) {
        console.error('[Resend Send Exception]:', err)
        errors.push(err.message || 'Unknown send error')
      }
    }

    if (totalSent === 0 && errors.length > 0) {
      return NextResponse.json(
        {
          error: `Failed to deliver emails via Resend: ${errors.join(', ')}`,
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      deliveredCount: totalSent,
      totalRequested: validEmails.length,
      errors: errors.length > 0 ? errors : undefined,
      message: `Successfully emailed PDF notice to ${totalSent} student${totalSent === 1 ? '' : 's'}.`,
    })
  } catch (error: any) {
    console.error('[Broadcast Email Route Error]:', error)
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 })
  }
}
