import { ActionError, defineAction } from "astro:actions";
import { RESEND_API_KEY } from "astro:env/server";
import { z } from "astro/zod";
import { Resend } from "resend";

const FROM = "Portfolio Contact Form <joshua@jrtechscv.com>";
const TO = "joshrashtian1@gmail.com";

// Names and subjects end up in the email's subject line, so keep them on one line
const singleLine = (max: number) =>
    z
        .string()
        .trim()
        .min(1)
        .max(max)
        .transform((value) => value.replace(/\s+/g, " "));

export const server = {
    contact: defineAction({
        accept: "form",
        input: z.object({
            name: singleLine(100),
            email: z.email().max(254),
            subject: singleLine(150),
            message: z.string().trim().min(1).max(5000),
            // Hidden from people; only bots fill this in
            website: z.string().nullish(),
        }),
        handler: async ({ name, email, subject, message, website }) => {
            if (website) return { sent: true };

            const failed = new ActionError({
                code: "INTERNAL_SERVER_ERROR",
                message: "Message could not be sent.",
            });

            if (!RESEND_API_KEY) {
                console.error("Contact form: RESEND_API_KEY is not set");
                throw failed;
            }

            const { error } = await new Resend(RESEND_API_KEY).emails.send({
                from: FROM,
                to: TO,
                replyTo: email,
                subject: `New message from ${name}: ${subject}`,
                text: `From: ${name} (${email})\nSubject: ${subject}\n\n${message}`,
            });

            if (error) {
                console.error("Contact form: Resend error", error);
                throw failed;
            }

            return { sent: true };
        },
    }),
};
