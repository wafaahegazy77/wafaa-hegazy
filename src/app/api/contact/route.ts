import { Resend } from "resend";

const resend = new Resend(
    process.env.RESEND_API_KEY
);


// =========================================================
// HTML ESCAPE
// =========================================================

const escapeHtml = (value: string) => {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
};


// =========================================================
// POST
// =========================================================

export async function POST(request: Request) {
    try {

        const body = await request.json();


        // ---------------- Fields ----------------

        const name =
            typeof body.name === "string"
                ? body.name.trim()
                : "";

        const email =
            typeof body.email === "string"
                ? body.email.trim()
                : "";

        const subject =
            typeof body.subject === "string"
                ? body.subject.trim()
                : "";

        const message =
            typeof body.message === "string"
                ? body.message.trim()
                : "";


        // ---------------- Validate required fields ----------------

        if (!name || !email || !subject || !message) {
            return Response.json(
                {
                    success: false,
                    message: "All fields are required.",
                },
                {
                    status: 400,
                }
            );
        }


        // ---------------- Basic email validation ----------------

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return Response.json(
                {
                    success: false,
                    message: "Invalid email address.",
                },
                {
                    status: 400,
                }
            );
        }


        // ---------------- Escape HTML ----------------

        const safeName =
            escapeHtml(name);

        const safeEmail =
            escapeHtml(email);

        const safeSubject =
            escapeHtml(subject);

        const safeMessage =
            escapeHtml(message);


        // ---------------- Send Email ----------------

        const { data, error } =
            await resend.emails.send({

                from:
                    "Wafaa Hegazy Portfolio <onboarding@resend.dev>",

                to: [
                    "wafaahegazy7720@gmail.com",
                ],

                replyTo: email,

                subject:
                    `Portfolio Contact — ${subject}`,

                html: `
                    <!DOCTYPE html>

                    <html lang="en">

                    <head>

                        <meta charset="UTF-8" />

                        <meta
                            name="viewport"
                            content="width=device-width, initial-scale=1.0"
                        />

                        <title>
                            New Portfolio Contact
                        </title>

                    </head>


                    <body
                        style="
                            margin: 0;
                            padding: 40px 20px;
                            background: #f5f5f5;
                            font-family:
                                Arial,
                                Helvetica,
                                sans-serif;
                            color: #111111;
                        "
                    >

                        <div
                            style="
                                max-width: 650px;
                                margin: 0 auto;
                                background: #ffffff;
                                border-radius: 18px;
                                overflow: hidden;
                                border: 1px solid #e8e8e8;
                            "
                        >

                            <!-- Header -->

                            <div
                                style="
                                    padding: 32px;
                                    background: #030303;
                                    color: #ffffff;
                                "
                            >

                                <div
                                    style="
                                        font-size: 12px;
                                        letter-spacing: 2px;
                                        text-transform: uppercase;
                                        opacity: 0.55;
                                        margin-bottom: 12px;
                                    "
                                >
                                    Portfolio Contact
                                </div>


                                <h1
                                    style="
                                        margin: 0;
                                        font-size: 28px;
                                        line-height: 1.3;
                                        font-weight: 500;
                                    "
                                >
                                    New Message
                                </h1>

                            </div>


                            <!-- Content -->

                            <div
                                style="
                                    padding: 32px;
                                "
                            >

                                <!-- Name -->

                                <div
                                    style="
                                        margin-bottom: 24px;
                                    "
                                >

                                    <div
                                        style="
                                            margin-bottom: 7px;
                                            font-size: 11px;
                                            letter-spacing: 1.5px;
                                            text-transform: uppercase;
                                            color: #888888;
                                        "
                                    >
                                        Name
                                    </div>


                                    <div
                                        style="
                                            font-size: 16px;
                                            font-weight: 600;
                                        "
                                    >
                                        ${safeName}
                                    </div>

                                </div>


                                <!-- Email -->

                                <div
                                    style="
                                        margin-bottom: 24px;
                                    "
                                >

                                    <div
                                        style="
                                            margin-bottom: 7px;
                                            font-size: 11px;
                                            letter-spacing: 1.5px;
                                            text-transform: uppercase;
                                            color: #888888;
                                        "
                                    >
                                        Email
                                    </div>


                                    <a
                                        href="mailto:${safeEmail}"
                                        style="
                                            color: #111111;
                                            font-size: 16px;
                                            text-decoration: none;
                                        "
                                    >
                                        ${safeEmail}
                                    </a>

                                </div>


                                <!-- Subject -->

                                <div
                                    style="
                                        margin-bottom: 28px;
                                    "
                                >

                                    <div
                                        style="
                                            margin-bottom: 7px;
                                            font-size: 11px;
                                            letter-spacing: 1.5px;
                                            text-transform: uppercase;
                                            color: #888888;
                                        "
                                    >
                                        Subject
                                    </div>


                                    <div
                                        style="
                                            font-size: 16px;
                                            font-weight: 600;
                                        "
                                    >
                                        ${safeSubject}
                                    </div>

                                </div>


                                <!-- Message -->

                                <div>

                                    <div
                                        style="
                                            margin-bottom: 10px;
                                            font-size: 11px;
                                            letter-spacing: 1.5px;
                                            text-transform: uppercase;
                                            color: #888888;
                                        "
                                    >
                                        Message
                                    </div>


                                    <div
                                        style="
                                            padding: 20px;
                                            background: #f7f7f7;
                                            border: 1px solid #eeeeee;
                                            border-radius: 12px;
                                            font-size: 15px;
                                            line-height: 1.8;
                                            white-space: pre-wrap;
                                        "
                                    >
                                        ${safeMessage}
                                    </div>

                                </div>

                            </div>


                            <!-- Footer -->

                            <div
                                style="
                                    padding: 20px 32px;
                                    border-top: 1px solid #eeeeee;
                                    color: #999999;
                                    font-size: 12px;
                                "
                            >
                                Sent from
                                <strong>
                                    Wafaa Hegazy Portfolio
                                </strong>
                            </div>

                        </div>

                    </body>

                    </html>
                `,
            });


        // ---------------- Resend Error ----------------

        if (error) {

            console.error(
                "Resend error:",
                error
            );

            return Response.json(
                {
                    success: false,
                    message:
                        "Failed to send message.",
                },
                {
                    status: 500,
                }
            );
        }


        // ---------------- Success ----------------

        return Response.json(
            {
                success: true,
                message:
                    "Message sent successfully.",
                data,
            },
            {
                status: 200,
            }
        );

    } catch (error) {

        console.error(
            "Contact API error:",
            error
        );

        return Response.json(
            {
                success: false,
                message:
                    "Something went wrong.",
            },
            {
                status: 500,
            }
        );
    }
}