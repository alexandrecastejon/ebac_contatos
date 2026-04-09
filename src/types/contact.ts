export type Contact = {
  id: string
  fullName: string
  email: string
  phone: string
}

export type ContactInput = Omit<Contact, 'id'>
