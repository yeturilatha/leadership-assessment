import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ success: false, error: "Method not allowed" });
    }

    const { name, email, scores, bands, overall } = req.body;

    // Basic validation
    if (!name || !email || !scores || !bands || !overall) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields"
      });
    }

    // Summary logic
    let summary = "";
    if (overall >= 36) {
      summary = "You demonstrate strong leadership capabilities.";
    } else if (overall >= 24) {
      summary = "You show solid leadership potential, with some areas to refine further.";
    } else {
      summary = "You have opportunities to significantly improve your leadership skills.";
    }

    // Feedback logic
    const feedback = {
      decision:
        bands.decision === "High"
          ? "You make confident and effective decisions."
          : bands.decision === "Medium"
          ? "You make balanced decisions, but could improve speed and clarity."
          : "Work on structured decision-making and confidence.",

      communication:
        bands.communication === "High"
          ? "You communicate clearly and effectively."
          : bands.communication === "Medium"
          ? "Your communication is good, but can improve in clarity and confidence."
          : "Focus on expressing ideas clearly and confidently.",

      strategy:
        bands.strategy === "High"
          ? "You have strong strategic thinking."
          : bands.strategy === "Medium"
          ? "You have good awareness but can improve long-term planning."
          : "Work on planning and long-term vision."
    };

    // EMAIL TEMPLATE (matches exactly what you asked)
    const html = `
      <h2>Hello ${name}</h2>

      <p>Your leadership assessment results are below:</p>

      <p><b>Decision:</b> ${scores.decision} (${bands.decision})</p>
      <p><b>Communication:</b> ${scores.communication} (${bands.communication})</p>
      <p><b>Strategy:</b> ${scores.strategy} (${bands.strategy})</p>

      <p><b>Overall Score:</b> ${overall}</p>

      <p><b>Summary:</b> ${summary}</p>

      <h3>Personalized Feedback</h3>

      <p><b>Decision:</b> ${feedback.decision}</p>
      <p><b>Communication:</b> ${feedback.communication}</p>
      <p><b>Strategy:</b> ${feedback.strategy}</p>
    `;

    const response = await resend.emails.send({
      from: "onboarding@resend.dev", // safe default sender
      to: email,
      subject: "Your Leadership Report",
      html
    });

    console.log("EMAIL SENT:", response);

    return res.status(200).json({ success: true });

  } catch (error) {
    console.error("ERROR:", error);

    return res.status(500).json({
      success: false,
      error: "Failed to send email"
    });
  }
}