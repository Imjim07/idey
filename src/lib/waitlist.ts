export const ORG_TYPES = ["School", "Estate", "Facility", "Other"] as const;

export const FIELDS = [
  "name",
  "organisation",
  "type",
  "size",
  "role",
  "whatsapp",
] as const;

export type Field = (typeof FIELDS)[number];
export type FieldValues = Record<Field, string>;

export type WaitlistEntry = Omit<FieldValues, "size"> & { size: number };

export type WaitlistState = {
  status: "idle" | "error" | "done";
  errors?: Partial<Record<Field, string>>;
  values?: FieldValues;
  message?: string;
};

/** Returns the number as +<digits>, or null. Local numbers are read as Nigerian. */
export function normalisePhone(input: string): string | null {
  if (!/^[+\d\s().-]+$/.test(input)) return null;
  let digits = input.replace(/\D/g, "");
  let international = input.trim().startsWith("+");
  if (digits.startsWith("00")) {
    digits = digits.slice(2);
    international = true;
  }
  if (digits.startsWith("234")) {
    // People often write +234 0803..., keeping the local zero.
    const local = digits.slice(3).replace(/^0/, "");
    return /^[789]\d{9}$/.test(local) ? `+234${local}` : null;
  }
  if (international) return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : null;
  const local = digits.replace(/^0/, "");
  return /^[789]\d{9}$/.test(local) ? `+234${local}` : null;
}

export function validate(
  form: FormData,
): { entry: WaitlistEntry } | { errors: Partial<Record<Field, string>>; values: FieldValues } {
  const values = Object.fromEntries(
    FIELDS.map((field) => {
      const value = form.get(field);
      // Single-line, bounded text: these values go into an email subject.
      return [field, typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, 200) : ""];
    }),
  ) as FieldValues;

  const errors: Partial<Record<Field, string>> = {};
  if (!values.name) errors.name = "Enter your full name.";
  if (!values.organisation) errors.organisation = "Enter the name of your school, estate or facility.";
  if (!(ORG_TYPES as readonly string[]).includes(values.type)) errors.type = "Choose the type of organisation.";
  if (!values.role) errors.role = "Enter your role, for example proprietor or estate chairman.";

  const size = /^\d[\d,\s]*$/.test(values.size) ? Number(values.size.replace(/\D/g, "")) : NaN;
  if (!(size >= 1 && size <= 100_000)) errors.size = "Enter a number, for example 45. A rough figure is fine.";

  const whatsapp = normalisePhone(values.whatsapp);
  if (!whatsapp) {
    errors.whatsapp = "Enter a full number, for example 0803 123 4567. Outside Nigeria, start with + and the country code.";
  }

  if (Object.keys(errors).length > 0 || !whatsapp) return { errors, values };
  return { entry: { ...values, size, whatsapp } };
}
