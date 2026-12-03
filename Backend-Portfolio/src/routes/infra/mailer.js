import { Resend } from 'resend';
import espaceHtml from 'escape-html';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactMail({ nom, email, message }) {

    const espace_nom = espaceHtml(nom);
    const espace_email = espaceHtml(email);
    const espace_message = espaceHtml(message);

    await resend.emails.send({
        from: 'no-reply@nolhandev.fr',
        to: 'nolhan.marteau@gmail.com',
        subject: `Nouveau message de ${espace_nom} (portfolio)`,
        html: `<p>Message de ${espace_nom} (${espace_email}) :</p><p>${espace_message}</p>`
    });
}