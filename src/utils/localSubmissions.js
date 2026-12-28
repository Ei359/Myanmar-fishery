const STORAGE_KEY = 'myanmar-fishery-local-submissions'

export function saveLocalSubmission(type, form) {
  const existing = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')

  if (!Array.isArray(existing)) {
    throw new Error('Saved submissions are not in the expected format.')
  }

  const data = Object.fromEntries(new FormData(form).entries())
  form.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    data[input.name] = input.checked
  })

  const submission = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    type,
    submittedAt: new Date().toISOString(),
    data,
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, submission]))
  return submission
}
