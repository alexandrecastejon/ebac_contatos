import type { Contact } from '../types/contact'
import { ActionsRow, Button } from '../styles/layout'
import styled from 'styled-components'
import { formatPhone } from '../utils/phone'

type ContactItemProps = {
  contact: Contact
  onEdit: (contact: Contact) => void
  onRemove: (contactId: string) => void
}

const Item = styled.li`
  list-style: none;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.medium};
  padding: ${({ theme }) => theme.spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  background-color: #fff;
`

const Name = styled.strong`
  font-size: 1rem;
`

const Data = styled.span`
  color: ${({ theme }) => theme.colors.mutedText};
  font-size: 0.93rem;
`

export const ContactItem = ({ contact, onEdit, onRemove }: ContactItemProps) => {
  return (
    <Item>
      <Name>{contact.fullName}</Name>
      <Data>{contact.email}</Data>
      <Data>{formatPhone(contact.phone)}</Data>

      <ActionsRow>
        <Button type="button" $variant="secondary" onClick={() => onEdit(contact)}>
          Editar
        </Button>
        <Button type="button" $variant="danger" onClick={() => onRemove(contact.id)}>
          Remover
        </Button>
      </ActionsRow>
    </Item>
  )
}
