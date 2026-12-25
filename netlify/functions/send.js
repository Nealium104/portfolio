import { Resend } from "resend";

export const handler = async (event, context) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const { name, email, message, subject } = JSON.parse(event.body);

  try {
    const resend = new Resend(process.env.RSEND_KEY);

    const { error } = await resend.emails.send({
      from: "nealpowers@neal-powers.com",
      to: "nealpowers@neal-powers.com",
      replyTo: email,
      subject: `${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      console.error(error);
      return { statusCode: 500, body: "Internal Server Error" };
    }

    return { statusCode: 200, body: "Message sent" };
  } catch (error) {
    console.error(error);
    return { statusCode: 500, body: "Internal Server Error" };
  }
};
