import { useSelector } from 'react-redux'
import type { RootState } from '../store'
import type { Contact } from '../types/contact'
import { SectionTitle } from '../styles/layout'
import { ContactItem } from './ContactItem'
import styled from 'styled-components'

type ContactListProps = {
  onEdit: (contact: Contact) => void
  onRemove: (contactId: string) => void
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`

const EmptyState = styled.p`
  color: ${({ theme }) => theme.colors.mutedText};
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.medium};
  padding: ${({ theme }) => theme.spacing.lg};
  text-align: center;
`

export const ContactList = ({ onEdit, onRemove }: ContactListProps) => {
  const contacts = useSelector((state: RootState) => state.contacts.items)

  return (
    <>
      <SectionTitle>Lista de contatos</SectionTitle>

      {contacts.length === 0 ? (
        <EmptyState>Adicione seu primeiro contato usando o formulario ao lado.</EmptyState>
      ) : (
        <List>
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              onEdit={onEdit}
              onRemove={onRemove}
            />
          ))}
        </List>
      )}
    </>
  )
}
