// Field validation shared by every form on the site.
// A field is shown as invalid by adding `.invalid` to its `.field` wrapper (see styles.css).

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isEmail(value: string) {
  return EMAIL.test(value.trim())
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

export function validField(el: Control) {
  const field = el.closest('.field')
  let ok: boolean
  if (el instanceof HTMLInputElement && el.type === 'radio') {
    ok = !!el.form?.querySelector(`input[name="${el.name}"]:checked`)
  } else if (el instanceof HTMLInputElement && el.type === 'checkbox') {
    ok = el.checked
  } else if (el instanceof HTMLInputElement && el.type === 'email') {
    ok = isEmail(el.value)
  } else {
    ok = el.value.trim() !== ''
  }
  field?.classList.toggle('invalid', !ok)
  return ok
}

/** Validates every visible required control inside `scope` and focuses the first invalid one. */
export function validate(scope: ParentNode) {
  let ok = true
  let first: Control | null = null
  scope.querySelectorAll<Control>('[required]').forEach((el) => {
    if (el.closest('[hidden]')) return
    if (!validField(el)) {
      ok = false
      if (!first) first = el
    }
  })
  ;(first as Control | null)?.focus()
  return ok
}

/** Re-checks a field that is already marked invalid as soon as the user edits it. */
export function revalidateOnEdit(e: Event) {
  const target = e.target as Control | null
  if (target?.closest?.('.field.invalid')) validField(target)
}
