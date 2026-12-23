import type { FormEvent } from 'react'
import { useCallback, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { contactContent } from '../content/contact'
import type { NavigationState } from '../interfaces/NavigationState'

export interface TrialFormValues {
  name: string
  email: string
  style: string
  level: string
  studio: string
  message: string
}

export interface TrialFormErrors {
  name?: string
  email?: string
  message?: string
}

export function useTrialForm() {
  const location = useLocation()
  const navState = (location.state as NavigationState | null) ?? null

  const defaultStyle =
    navState?.preferredStyle &&
    (contactContent.form.styleOptions as readonly string[]).includes(navState.preferredStyle)
      ? navState.preferredStyle
      : contactContent.form.styleOptions[0]

  const defaultLevel =
    navState?.preferredLevel &&
    (contactContent.form.levelOptions as readonly string[]).includes(navState.preferredLevel)
      ? navState.preferredLevel
      : contactContent.form.levelOptions[1]

  const defaultStudio =
    navState?.preferredStudio &&
    (contactContent.form.studioOptions as readonly string[]).includes(navState.preferredStudio)
      ? navState.preferredStudio
      : contactContent.form.studioOptions[0]

  const [values, setValues] = useState<TrialFormValues>({
    name: '',
    email: '',
    style: defaultStyle,
    level: defaultLevel,
    studio: defaultStudio,
    message: navState?.note ?? '',
  })
  const [errors, setErrors] = useState<TrialFormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const updateField = useCallback((field: keyof TrialFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => (prev[field as keyof TrialFormErrors] ? { ...prev, [field]: undefined } : prev))
  }, [])

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const nextErrors: TrialFormErrors = {}
      if (!values.name.trim()) {
        nextErrors.name = contactContent.form.validation.nameRequired
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
        nextErrors.email = contactContent.form.validation.emailInvalid
      }
      if (!values.message.trim()) {
        nextErrors.message = contactContent.form.validation.messageRequired
      }

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors)
        return
      }

      setErrors({})
      setSubmitted(true)
    },
    [values],
  )

  const resetForm = useCallback(() => {
    setValues({
      name: '',
      email: '',
      style: contactContent.form.styleOptions[0],
      level: contactContent.form.levelOptions[1],
      studio: contactContent.form.studioOptions[0],
      message: '',
    })
    setErrors({})
    setSubmitted(false)
  }, [])

  return {
    values,
    errors,
    submitted,
    updateField,
    handleSubmit,
    resetForm,
  }
}
