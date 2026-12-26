import type { ContactChannel, ContactId } from "@/types";

/** The single source for contact details. Used by the contact section and footer. */
export const contact: Record<ContactId, ContactChannel> = {
  whatsapp: {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+237 651266190",
    href: "https://wa.me/237651266190",
  },
  email: {
    id: "email",
    label: "Email",
    value: "asonganyimaxwella@gmail.com",
    href: "mailto:asonganyimaxwella@gmail.com",
  },
  github: {
    id: "github",
    label: "GitHub",
    value: "Asonganyimaxwellakanju",
    href: "https://github.com/Asonganyimaxwellakanju",
  },
  linkedin: {
    id: "linkedin",
    label: "LinkedIn",
    value: "Asonganyi Maxwell Akanju",
    href: "https://www.linkedin.com/in/asonganyi-maxwell-akanju-a4556a35a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  tiktok: {
    id: "tiktok",
    label: "TikTok",
    value: "@maxglobaltech",
    href: "https://www.tiktok.com/@maxglobaltech",
  },
};

export const contactChannels = Object.values(contact);
export const socialProfiles = [contact.github, contact.linkedin, contact.tiktok];
