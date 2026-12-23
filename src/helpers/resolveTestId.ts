import { slugify } from './slugify'

export function resolveTestId(
  testId: string | undefined,
  prefix: string,
  fallbackLabel: string,
): string {
  if (testId && testId.trim().length > 0) {
    return testId.trim()
  }
  const slug = slugify(fallbackLabel)
  return slug ? `${prefix}-${slug}` : prefix
}
