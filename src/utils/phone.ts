const digitsOnly = (value: string) => value.replace(/\D/g, '')

export const normalizePhone = (value: string) => digitsOnly(value)

export const formatPhone = (value: string) => {
  const digits = digitsOnly(value)

  if (digits.length >= 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`
  }

  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6, 10)}`
  }

  return value
}
