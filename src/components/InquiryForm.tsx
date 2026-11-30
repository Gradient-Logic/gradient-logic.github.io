import { SITE, copy, type Locale } from "@/content";

type InquiryFormProps = {
  locale: Locale;
  source: string;
};

export function InquiryForm({ locale, source }: InquiryFormProps) {
  const form = copy[locale].contact.form;

  return (
    <form className="inquiry-form" action={SITE.formAction} method="POST">
      <input type="hidden" name="_subject" value={form.subject} />
      <input type="hidden" name="_next" value={SITE.thanksUrl} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="source" value={source} />
      <p className="inquiry-honey" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <label>
        {form.name}
        <input name="name" type="text" required autoComplete="name" />
      </label>
      <label>
        {form.company}
        <input name="company" type="text" required autoComplete="organization" />
      </label>
      <label>
        {form.email}
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        {form.need}
        <textarea name="message" required rows={5} />
      </label>
      <button className="btn btn--primary" type="submit">
        {form.submit}
      </button>
    </form>
  );
}
