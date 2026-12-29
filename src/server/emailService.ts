import crypto from 'crypto';

export interface EmailDispatchResult {
  dispatched: boolean;
  provider: 'resend' | 'sendgrid' | 'dev_outbox';
  messageId: string;
  timestamp: string;
  recipient: string;
  subject: string;
  devPreview?: {
    verificationCode: string;
    resetUrl: string;
    expiresInMinutes: number;
  };
}

export interface PasswordResetEmailPayload {
  to: string;
  verificationCode: string;
  resetToken: string;
  expiresInMinutes: number;
  ipAddress: string;
}

export interface PasswordChangedEmailPayload {
  to: string;
  ipAddress: string;
}

function getAppBaseUrl(): string {
  return (process.env.APP_URL || 'http://localhost:3000').replace(/\/$/, '');
}

function getFromEmail(): string {
  return process.env.EMAIL_FROM || 'MindWash AI Academy Security <security@mindwash.ai>';
}

/**
 * Dispatches an email using configured transactional email providers (Resend or SendGrid),
 * or records it in the local development outbox when external credentials are not configured.
 */
async function sendTransactionalEmail(options: {
  to: string;
  subject: string;
  html: string;
  text: string;
}): Promise<{ provider: 'resend' | 'sendgrid' | 'dev_outbox'; messageId: string }> {
  const from = getFromEmail();

  // 1. Resend HTTP API
  if (process.env.RESEND_API_KEY) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from,
          to: [options.to],
          subject: options.subject,
          html: options.html,
          text: options.text
        })
      });

      if (response.ok) {
        const data = (await response.json()) as { id?: string };
        return {
          provider: 'resend',
          messageId: data.id || `re_${crypto.randomUUID()}`
        };
      }
    } catch (err) {
      console.error('[EmailService] Resend dispatch error, falling back to outbox:', err);
    }
  }

  // 2. SendGrid HTTP API
  if (process.env.SENDGRID_API_KEY) {
    try {
      const fromAddress = from.includes('<')
        ? from.match(/<([^>]+)>/)?.[1] || 'security@mindwash.ai'
        : from;

      const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: options.to }] }],
          from: { email: fromAddress, name: 'MindWash AI Academy Security' },
          subject: options.subject,
          content: [
            { type: 'text/plain', value: options.text },
            { type: 'text/html', value: options.html }
          ]
        })
      });

      if (response.ok || response.status === 202) {
        return {
          provider: 'sendgrid',
          messageId: response.headers.get('x-message-id') || `sg_${crypto.randomUUID()}`
        };
      }
    } catch (err) {
      console.error('[EmailService] SendGrid dispatch error, falling back to outbox:', err);
    }
  }

  // 3. Development / Local Outbox Fallback
  const messageId = `mw_mail_${crypto.randomBytes(8).toString('hex')}`;
  console.info(
    `[EmailService Outbox] Message ${messageId} -> ${options.to} | Subject: "${options.subject}"`
  );
  return {
    provider: 'dev_outbox',
    messageId
  };
}

export async function sendPasswordResetEmail(
  payload: PasswordResetEmailPayload
): Promise<EmailDispatchResult> {
  const baseUrl = getAppBaseUrl();
  const resetUrl = `${baseUrl}/sign-in?mode=reset&email=${encodeURIComponent(
    payload.to
  )}&token=${encodeURIComponent(payload.resetToken)}`;

  const subject = `[MindWash AI Academy] Your Password Recovery Code: ${payload.verificationCode}`;

  const text = [
    'MindWash AI Academy — Credential Recovery Request',
    '',
    `A password reset was requested for your account (${payload.to}).`,
    '',
    `Verification Code: ${payload.verificationCode}`,
    `Direct Recovery Link: ${resetUrl}`,
    '',
    `This code and link will expire in ${payload.expiresInMinutes} minutes.`,
    `Request IP: ${payload.ipAddress}`,
    '',
    'If you did not initiate this request, you can safely ignore this email. Your existing credentials remain unchanged.'
  ].join('\n');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 32px 24px; color: #081426; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px;">
      <div style="font-size: 11px; font-family: monospace; text-transform: uppercase; letter-spacing: 0.1em; color: #7C3AED; font-weight: 700; margin-bottom: 8px;">
        MindWash AI Academy Security
      </div>
      <h1 style="font-size: 22px; font-weight: 700; margin: 0 0 12px 0; color: #081426;">
        Recover Your Account Credentials
      </h1>
      <p style="font-size: 14px; line-height: 1.6; color: #243A55; margin: 0 0 24px 0;">
        We received a request to reset the password for <strong>${payload.to}</strong>. Enter the 6-digit verification code below in the recovery portal, or use the direct reset link:
      </p>
      <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px; text-align: center; margin-bottom: 24px;">
        <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #415873; margin-bottom: 6px;">
          6-Digit Verification Code
        </div>
        <div style="font-family: monospace; font-size: 28px; font-weight: 700; letter-spacing: 0.25em; color: #081426;">
          ${payload.verificationCode}
        </div>
      </div>
      <p style="font-size: 13px; line-height: 1.6; color: #415873; margin: 0 0 24px 0;">
        Alternatively, open the direct recovery link:<br />
        <a href="${resetUrl}" style="color: #6D28D9; word-break: break-all;">${resetUrl}</a>
      </p>
      <div style="border-top: 1px solid #E2E8F0; padding-top: 16px; font-size: 12px; color: #415873;">
        Expires in ${payload.expiresInMinutes} minutes · Originating IP: ${payload.ipAddress}
      </div>
    </div>
  `;

  const result = await sendTransactionalEmail({
    to: payload.to,
    subject,
    html,
    text
  });

  const isDevFallback = result.provider === 'dev_outbox';

  return {
    dispatched: true,
    provider: result.provider,
    messageId: result.messageId,
    timestamp: new Date().toISOString(),
    recipient: payload.to,
    subject,
    ...(isDevFallback
      ? {
          devPreview: {
            verificationCode: payload.verificationCode,
            resetUrl,
            expiresInMinutes: payload.expiresInMinutes
          }
        }
      : {})
  };
}

export async function sendPasswordChangedConfirmationEmail(
  payload: PasswordChangedEmailPayload
): Promise<void> {
  const subject = '[MindWash AI Academy] Your Password Has Been Updated';
  const text = [
    'MindWash AI Academy — Security Confirmation',
    '',
    `The password for your account (${payload.to}) was successfully changed at ${new Date().toUTCString()}.`,
    `Originating IP: ${payload.ipAddress}`,
    '',
    'If you did not authorize this change, please contact security@mindwash.ai immediately.'
  ].join('\n');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 32px 24px; color: #081426; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px;">
      <div style="font-size: 11px; font-family: monospace; text-transform: uppercase; letter-spacing: 0.1em; color: #7C3AED; font-weight: 700; margin-bottom: 8px;">
        MindWash AI Academy Security
      </div>
      <h1 style="font-size: 20px; font-weight: 700; margin: 0 0 12px 0; color: #081426;">
        Password Updated Successfully
      </h1>
      <p style="font-size: 14px; line-height: 1.6; color: #243A55; margin: 0 0 16px 0;">
        The password for <strong>${payload.to}</strong> has been updated. All active recovery tokens for this account have been invalidated.
      </p>
      <div style="border-top: 1px solid #E2E8F0; padding-top: 12px; font-size: 12px; color: #415873;">
        Timestamp: ${new Date().toISOString()} · IP: ${payload.ipAddress}
      </div>
    </div>
  `;

  await sendTransactionalEmail({
    to: payload.to,
    subject,
    html,
    text
  });
}
