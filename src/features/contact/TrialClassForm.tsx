import { FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import { contactContent } from '../../content/contact'
import { resolveTestId } from '../../helpers/resolveTestId'
import { useTrialForm } from '../../hooks/useTrialForm'
import type { TrialClassFormProps } from '../../interfaces/TrialClassFormProps'
import { FormSelectField } from '../../components/FormSelectField'

export function TrialClassForm({ testId }: TrialClassFormProps) {
  const id = resolveTestId(testId, 'contact', 'trial-form')
  const { values, errors, submitted, updateField, handleSubmit, resetForm } = useTrialForm()
  const { form } = contactContent

  if (submitted) {
    return (
      <div
        id={`${id}-success`}
        data-testid={`${id}-success`}
        role="status"
        className="rounded-xl border border-success/40 bg-surface p-8 md:p-10"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-success-container text-success">
          <FiCheckCircle className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-5 font-mono text-mono-sm uppercase text-success">
          {form.success.eyebrow}
        </p>
        <h3 className="mt-2 font-display text-headline-lg font-medium text-on-surface">
          {form.success.title}
        </h3>
        <p className="mt-3 text-body-md text-on-surface-variant">{form.success.description}</p>

        <dl className="mt-6 grid grid-cols-1 gap-3 rounded-lg bg-surface-container p-5 text-body-sm sm:grid-cols-2">
          <div>
            <dt className="font-mono text-mono-sm uppercase text-on-surface-variant">
              {form.success.summaryLabels.dancer}
            </dt>
            <dd className="mt-0.5 font-medium text-on-surface">{values.name}</dd>
          </div>
          <div>
            <dt className="font-mono text-mono-sm uppercase text-on-surface-variant">
              {form.success.summaryLabels.style}
            </dt>
            <dd className="mt-0.5 font-medium text-on-surface">{values.style}</dd>
          </div>
          <div>
            <dt className="font-mono text-mono-sm uppercase text-on-surface-variant">
              {form.success.summaryLabels.level}
            </dt>
            <dd className="mt-0.5 font-medium text-on-surface">{values.level}</dd>
          </div>
          <div>
            <dt className="font-mono text-mono-sm uppercase text-on-surface-variant">
              {form.success.summaryLabels.studio}
            </dt>
            <dd className="mt-0.5 font-medium text-on-surface">{values.studio}</dd>
          </div>
        </dl>

        <button
          type="button"
          id={`${id}-reset`}
          data-testid={`${id}-reset`}
          onClick={resetForm}
          className="mt-6 rounded-full border border-outline-variant px-5 py-2.5 font-mono text-mono-sm uppercase text-on-surface transition-colors hover:border-primary hover:text-primary cursor-pointer"
        >
          {form.resetLabel}
        </button>
      </div>
    )
  }

  return (
    <form
      id={id}
      data-testid={id}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-outline-variant bg-surface p-6 md:p-8"
    >
      <p className="font-mono text-mono-sm uppercase text-primary">{form.eyebrow}</p>
      <h2 className="mt-2 font-display text-headline-lg font-medium text-on-surface">
        {form.title} <span className="italic text-primary">{form.titleAccent}</span>
      </h2>
      <p className="mt-2.5 text-body-sm text-on-surface-variant">{form.description}</p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="trial-name"
            className="font-mono text-mono-sm uppercase text-on-surface-variant"
          >
            {form.fields.nameLabel}
          </label>
          <input
            id="trial-name"
            data-testid="trial-name"
            type="text"
            required
            placeholder={form.fields.namePlaceholder}
            value={values.name}
            onChange={(event) => updateField('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-body-sm text-on-surface placeholder:text-on-surface-variant/60 hover:border-secondary focus:border-primary"
          />
          {errors.name ? (
            <p role="alert" className="text-body-sm text-primary">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="trial-email"
            className="font-mono text-mono-sm uppercase text-on-surface-variant"
          >
            {form.fields.emailLabel}
          </label>
          <input
            id="trial-email"
            data-testid="trial-email"
            type="email"
            required
            placeholder={form.fields.emailPlaceholder}
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-body-sm text-on-surface placeholder:text-on-surface-variant/60 hover:border-secondary focus:border-primary"
          />
          {errors.email ? (
            <p role="alert" className="text-body-sm text-primary">
              {errors.email}
            </p>
          ) : null}
        </div>

        <FormSelectField
          id="trial-style"
          testId="trial-style"
          label={form.fields.styleLabel}
          value={values.style}
          options={form.styleOptions}
          onChange={(value) => updateField('style', value)}
        />

        <FormSelectField
          id="trial-level"
          testId="trial-level"
          label={form.fields.levelLabel}
          value={values.level}
          options={form.levelOptions}
          onChange={(value) => updateField('level', value)}
        />
      </div>

      <div className="mt-5">
        <FormSelectField
          id="trial-studio"
          testId="trial-studio"
          label={form.fields.studioLabel}
          value={values.studio}
          options={form.studioOptions}
          onChange={(value) => updateField('studio', value)}
        />
      </div>

      <div className="mt-5 flex flex-col gap-1.5">
        <label
          htmlFor="trial-message"
          className="font-mono text-mono-sm uppercase text-on-surface-variant"
        >
          {form.fields.messageLabel}
        </label>
        <textarea
          id="trial-message"
          data-testid="trial-message"
          rows={4}
          required
          placeholder={form.fields.messagePlaceholder}
          value={values.message}
          onChange={(event) => updateField('message', event.target.value)}
          aria-invalid={Boolean(errors.message)}
          className="rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-body-sm text-on-surface placeholder:text-on-surface-variant/60 hover:border-secondary focus:border-primary"
        />
        {errors.message ? (
          <p role="alert" className="text-body-sm text-primary">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        id={`${id}-submit`}
        data-testid={`${id}-submit`}
        className="elan-cta-stage mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-body-sm font-medium text-on-primary hover:bg-primary-hover sm:w-auto cursor-pointer"
      >
        <span>{form.submitLabel}</span>
        <FiArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  )
}
