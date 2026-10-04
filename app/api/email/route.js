import sendEmail from "@utils/email.js";

export async function POST(request) {
  const body = await request.json();
  const message = String(body.message ?? "").slice(0, 5000);
  try {
    sendEmail("communityalis@gmail.com", "Club Website Tech Support", message);
    const data = { message: "Email sent successfully" };
    return new Response(JSON.stringify(data), {
      headers: {
        "Content-Type": "application/json",
      },
      status: 200,
    });
  } catch (err) {
    console.log(err);
    const data = { message: "Internal server error" };
    return new Response(JSON.stringify(data), {
      headers: {
        "Content-Type": "application/json",
      },
      status: 500,
    });
  }
}