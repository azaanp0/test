// Email utility — set RESEND_API_KEY in .env to enable
// npm install resend

const FROM = process.env.EMAIL_FROM ?? 'noreply@sahr.sa'

export async function sendOrderConfirmation(data: {
  to: string; name: string; orderNumber: string; total: number
  items: Array<{ nameAr: string; quantity: number; price: number }>
}): Promise<void> {
  if (!process.env.RESEND_API_KEY) { console.log('[Email] Skipping — RESEND_API_KEY not set'); return }
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { Resend } = require('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: FROM,
      to: data.to,
      subject: `تأكيد طلبكِ #${data.orderNumber} — سحر`,
      html: `<p>شكراً ${data.name}! طلبكِ #${data.orderNumber} بمبلغ ${data.total} ر.س تم استلامه.</p>`,
    })
  } catch (err) { console.error('[Email] Order confirmation failed:', err) }
}

export async function sendWelcomeEmail(data: { to: string; name: string }): Promise<void> {
  if (!process.env.RESEND_API_KEY) { console.log('[Email] Skipping — RESEND_API_KEY not set'); return }
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { Resend } = require('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: FROM,
      to: data.to,
      subject: 'مرحباً بكِ في سحر ✦',
      html: `<p>مرحباً ${data.name}، نرحب بكِ في سحر!</p>`,
    })
  } catch (err) { console.error('[Email] Welcome email failed:', err) }
}
