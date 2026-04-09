import { useMemo, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addContact, updateContact } from '../store/contactsSlice'
import type { AppDispatch } from '../store'
import type { Contact } from '../types/contact'
import {
  ActionsRow,
  Button,
  ErrorText,
  Input,
  Label,
  SectionTitle,
} from '../styles/layout'
import styled from 'styled-components'

type FormErrors = {
  fullName?: string
  email?: string
  phone?: string
}

type ContactFormProps = {
  editingContact: Contact | null
  onCancelEdit: () => void
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const normalizePhone = (value: string) => value.replace(/[^\d+()\-\s]/g, '').trim()

export const ContactForm = ({ editingContact, onCancelEdit }: ContactFormProps) => {
  const dispatch = useDispatch<AppDispatch>()
  const isEditing = Boolean(editingContact)

  const [fullName, setFullName] = useState(() => editingContact?.fullName ?? '')
  const [email, setEmail] = useState(() => editingContact?.email ?? '')
  const [phone, setPhone] = useState(() => editingContact?.phone ?? '')
  const [errors, setErrors] = useState<FormErrors>({})

  const actionLabel = useMemo(() => {
    if (isEditing) {
      return 'Salvar alteracoes'
    }

    return 'Adicionar contato'
  }, [isEditing])

  const resetForm = () => {
    setFullName('')
    setEmail('')
    setPhone('')
    setErrors({})
  }

  const validate = () => {
    const nextErrors: FormErrors = {}

    if (!fullName.trim()) {
      nextErrors.fullName = 'Informe o nome completo.'
    }

    if (!email.trim()) {
      nextErrors.email = 'Informe o e-mail.'
    } else if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Informe um e-mail valido.'
    }

    if (!phone.trim()) {
      nextErrors.phone = 'Informe o telefone.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    const payload = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: normalizePhone(phone),
    }

    if (editingContact) {
      dispatch(
        updateContact({
          id: editingContact.id,
          ...payload,
        }),
      )
      onCancelEdit()
    } else {
      dispatch(addContact(payload))
    }

    resetForm()
  }

  const handleCancel = () => {
    onCancelEdit()
    resetForm()
  }

  return (
    <>
      <SectionTitle>{isEditing ? 'Editar contato' : 'Novo contato'}</SectionTitle>
      <Form onSubmit={handleSubmit} noValidate>
        <Label htmlFor="fullName">
          Nome completo
          <Input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Ex.: Joao Silva"
          />
          <ErrorText>{errors.fullName}</ErrorText>
        </Label>

        <Label htmlFor="email">
          E-mail
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Ex.: joao@email.com"
          />
          <ErrorText>{errors.email}</ErrorText>
        </Label>

        <Label htmlFor="phone">
          Telefone
          <Input
            id="phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Ex.: (11) 99999-9999"
          />
          <ErrorText>{errors.phone}</ErrorText>
        </Label>

        <ActionsRow>
          <Button type="submit">{actionLabel}</Button>
          {isEditing && (
            <Button type="button" $variant="secondary" onClick={handleCancel}>
              Cancelar
            </Button>
          )}
        </ActionsRow>
      </Form>
    </>
  )
}
