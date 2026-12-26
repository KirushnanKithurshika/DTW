import { site } from "@/content/site";

/** Both files of a job application together. The forms service has the same limit. */
export const MAX_UPLOAD_MB = 4;

/** A hidden field that people never see. Spam programs fill it in. */
export const TRAP_FIELD = "website";

export const SEND_ERROR = `Sorry, your message could not be sent. Please email ${site.email.label} or call ${site.phone.label}.`;
