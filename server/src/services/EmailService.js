// Uses Brevo's HTTPS API, so no SMTP port or extra package is needed
export class EmailService {
  #apiKey;
  #from;
  #appUrl;

  constructor({ brevoApiKey, mailFrom, appUrl }) {
    this.#apiKey = brevoApiKey;
    this.#from = mailFrom;
    this.#appUrl = appUrl;
  }

  // Returns false instead of throwing: a mail problem must not undo a created account
  async sendCredentials({ fullName, email }, temporaryPassword) {
    if (!this.#apiKey || !this.#from) return false;
    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': this.#apiKey, 'content-type': 'application/json' },
        body: JSON.stringify({
          sender: { email: this.#from, name: 'LessTaxi HR' },
          to: [{ email, name: fullName }],
          subject: 'Your LessTaxi HR account',
          textContent: `Hello ${fullName},\n\nEmail: ${email}\nTemporary password: ${temporaryPassword}\n${this.#appUrl ?? ''}\n\nYou must change this password at your first login.`,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) console.error('Email failed with status', response.status);
      return response.ok;
    } catch (error) {
      console.error('Email failed:', error.message);
      return false;
    }
  }
}
