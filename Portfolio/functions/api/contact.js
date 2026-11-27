const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Requête invalide." }, 400);
  }

  const { name, email, subject, message } = body;
  if (!name || !email || !message) {
    return json({ error: "Nom, email et message sont requis." }, 400);
  }

  if (!env.RESEND_API_KEY) {
    return json({ error: "Service d'envoi non configuré." }, 500);
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = subject ? escapeHtml(subject) : "";
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br>");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        reply_to: email,
        to: [env.EMAIL_USER || "phipsipy@gmail.com"],
        subject: safeSubject
          ? `[Portfolio] ${safeSubject} — de ${safeName}`
          : `[Portfolio] Nouveau message de ${safeName}`,
        html: `
          <div style="font-family:Arial,sans-serif;color:#111827;line-height:1.6">
            <h2 style="color:#059669">Nouveau message depuis votre portfolio</h2>
            <p><strong>Nom :</strong> ${safeName}</p>
            <p><strong>Email :</strong> <a href="mailto:${safeEmail}" style="color:#059669">${safeEmail}</a></p>
            ${safeSubject ? `<p><strong>Sujet :</strong> ${safeSubject}</p>` : ""}
            <p><strong>Date :</strong> ${new Date().toLocaleString("fr-FR")}</p>
            <div style="margin-top:20px;padding:16px;background:#f9fafb;border-left:4px solid #059669;border-radius:8px">
              ${safeMessage}
            </div>
          </div>`,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      return json({ error: data.message || "Erreur lors de l'envoi." }, 500);
    }

    return json({ success: true, message: "Message envoyé avec succès !" });
  } catch {
    return json({ error: "Erreur lors de l'envoi du message." }, 500);
  }
}
