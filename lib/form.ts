import { site } from "@/content/site";

/** The service that receives the forms. It is set when the site is built. */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

/** While this is false, pages show the phone number and email address in place of a form. */
export const FORMS_OPEN = API_URL !== "";

/** Both files of a job application together. The forms service has the same limit. */
export const MAX_UPLOAD_MB = 4;

/** A hidden field that people never see. Spam programs fill it in. */
export const TRAP_FIELD = "website";

export const SEND_ERROR = `Sorry, your message could not be sent. Please email ${site.email.label} or call ${site.phone.label}.`;
