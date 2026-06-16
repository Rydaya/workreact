export type ContactFormField =
  | "fname"
  | "lname"
  | "email"
  | "vertical"
  | "message"
  | "consent";

export type ContactFormValues = {
  fname: string;
  lname: string;
  email: string;
  company: string;
  telegram: string;
  vertical: string;
  budget: string;
  message: string;
  consent: boolean;
};

export const initialContactFormValues: ContactFormValues = {
  fname: "",
  lname: "",
  email: "",
  company: "",
  telegram: "",
  vertical: "",
  budget: "",
  message: "",
  consent: false,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const requiredFields: ContactFormField[] = [
  "fname",
  "lname",
  "email",
  "vertical",
  "message",
  "consent",
];

function validateRequired(value: string, message: string): string | undefined {
  if (!value.trim()) {
    return message;
  }
  return undefined;
}

function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Please enter your email address.";
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  return undefined;
}

export function validateContactField(
  field: ContactFormField,
  values: ContactFormValues,
): string | undefined {
  switch (field) {
    case "fname":
      return validateRequired(values.fname, "Please enter your first name.");
    case "lname":
      return validateRequired(values.lname, "Please enter your last name.");
    case "email":
      return validateEmail(values.email);
    case "vertical":
      return validateRequired(values.vertical, "Please select a vertical.");
    case "message":
      return validateRequired(values.message, "Please enter your message.");
    case "consent":
      return values.consent
        ? undefined
        : "Please accept the Privacy Policy and Terms of Service.";
    default:
      return undefined;
  }
}

export function validateContactForm(
  values: ContactFormValues,
): Partial<Record<ContactFormField, string>> {
  const errors: Partial<Record<ContactFormField, string>> = {};

  for (const field of requiredFields) {
    const error = validateContactField(field, values);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}

export function hasContactFormErrors(
  errors: Partial<Record<ContactFormField, string>>,
): boolean {
  return Object.keys(errors).length > 0;
}

export function isContactFormField(
  field: keyof ContactFormValues,
): field is ContactFormField {
  return requiredFields.includes(field as ContactFormField);
}
