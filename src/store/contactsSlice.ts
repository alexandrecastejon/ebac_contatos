import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Contact, ContactInput } from '../types/contact'

type ContactsState = {
  items: Contact[]
}

const initialState: ContactsState = {
  items: [],
}

const createContactId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.round(Math.random() * 100000)}`
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: {
      reducer: (state, action: PayloadAction<Contact>) => {
        state.items.push(action.payload)
      },
      prepare: (payload: ContactInput) => ({
        payload: {
          ...payload,
          id: createContactId(),
        },
      }),
    },
    updateContact: (state, action: PayloadAction<Contact>) => {
      const index = state.items.findIndex((item) => item.id === action.payload.id)

      if (index === -1) {
        return
      }

      state.items[index] = action.payload
    },
    removeContact: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
  },
})

export const { addContact, updateContact, removeContact } = contactsSlice.actions
export const contactsReducer = contactsSlice.reducer
