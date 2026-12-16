"use server";

import { site } from "@/content/site";

export type ContactField = "name" | "company" | "contact" | "need" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: Partial<Record<ContactField, string>>;
  values: {
    name: string;
    company: string;
    contact: string;
    need: string;
    message: string;
  };
  whatsappUrl?: string;
};

const MESSAGE_LIMIT = 2000;

function phoneDigits(value: string) {
  return value.replace(/[^\d]/g, "");
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    company: String(formData.get("company") ?? "").trim(),
    contact: String(formData.get("contact") ?? "").trim(),
    need: String(formData.get("need") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const honeypot = String(formData.get("website") ?? "").trim();
  const errors: Partial<Record<ContactField, string>> = {};

  if (honeypot) {
    return { status: "success", message: "Terima kasih, pesan Anda sudah kami terima.", errors, values };
  }

  if (values.name.length < 2 || values.name.length > 80) {
    errors.name = "Nama wajib diisi (2–80 karakter).";
  }

  const contactLength = values.contact.length;
  const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.contact);
  const looksLikePhone = /^[+\d][\d\s()-]{6,}$/.test(values.contact);
  if (contactLength < 3 || contactLength > 120 || (!looksLikeEmail && !looksLikePhone)) {
    errors.contact = "Isi email atau nomor telepon yang valid.";
  }

  if (!values.need) {
    errors.need = "Pilih kebutuhan hauling.";
  }

  if (values.message.length < 10 || values.message.length > MESSAGE_LIMIT) {
    errors.message = `Pesan wajib diisi (10–${MESSAGE_LIMIT} karakter).`;
  }

  if (values.company.length > 120) {
    errors.company = "Nama perusahaan maksimal 120 karakter.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Periksa kembali isian formulir.",
      errors,
      values,
    };
  }

  const toEmail = process.env.CONTACT_EMAIL_TO;
  const apiKey = process.env.RESEND_API_KEY;

  if (toEmail && apiKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_EMAIL_FROM ?? "RAJM Website <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: looksLikeEmail ? values.contact : undefined,
          subject: `Permintaan hauling: ${values.name}`,
          text: [
            `Nama: ${values.name}`,
            `Perusahaan: ${values.company || "-"}`,
            `Kontak: ${values.contact}`,
            `Kebutuhan: ${values.need}`,
            "",
            values.message,
          ].join("\n"),
        }),
      });

      if (!response.ok) {
        throw new Error(`Resend responded ${response.status}`);
      }

      return {
        status: "success",
        message: "Terima kasih, pesan Anda sudah terkirim.",
        errors,
        values: { name: "", company: "", contact: "", need: "", message: "" },
      };
    } catch (error) {
      console.error("Contact form delivery failed", error);
    }
  }

  const digits = phoneDigits(site.contactInfo.whatsapp);
  const text = [
    `Halo ${site.company.shortName}, saya ${values.name}.`,
    values.company ? `Perusahaan: ${values.company}.` : "",
    `Kebutuhan: ${values.need}.`,
    `Kontak: ${values.contact}.`,
    "",
    values.message,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
    : undefined;

  return {
    status: "success",
    message: whatsappUrl
      ? "Formulir tersusun. Karena pengiriman email belum aktif, lanjutkan melalui WhatsApp dengan tombol di bawah."
      : "Formulir tersusun. Pengiriman otomatis belum aktif; silakan hubungi kami lewat kontak yang tersedia.",
    errors,
    values: { name: "", company: "", contact: "", need: "", message: "" },
    whatsappUrl,
  };
}
