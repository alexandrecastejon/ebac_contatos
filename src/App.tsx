import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { Contact } from './types/contact'
import { removeContact } from './store/contactsSlice'
import type { AppDispatch, RootState } from './store'
import { ContactForm } from './components/ContactForm'
import { ContactList } from './components/ContactList'
import {
  AppContainer,
  Card,
  Header,
  HeaderTitle,
  HeaderSubtitle,
  Grid,
} from './styles/layout'

function App() {
  const dispatch = useDispatch<AppDispatch>()
  const contacts = useSelector((state: RootState) => state.contacts.items)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)

  const subtitle = useMemo(() => {
    if (contacts.length === 0) {
      return 'Nenhum contato cadastrado ainda.'
    }

    if (contacts.length === 1) {
      return '1 contato cadastrado.'
    }

    return `${contacts.length} contatos cadastrados.`
  }, [contacts.length])

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact)
  }

  const handleCancelEdit = () => {
    setEditingContact(null)
  }

  const handleRemove = (contactId: string) => {
    const shouldRemove = window.confirm('Deseja realmente remover este contato?')

    if (!shouldRemove) {
      return
    }

    dispatch(removeContact(contactId))
    if (editingContact?.id === contactId) {
      setEditingContact(null)
    }
  }

  return (
    <AppContainer>
      <Header>
        <HeaderTitle>Agenda de Contatos</HeaderTitle>
        <HeaderSubtitle>{subtitle}</HeaderSubtitle>
      </Header>

      <Grid>
        <Card>
          <ContactForm
            key={editingContact?.id ?? 'new'}
            editingContact={editingContact}
            onCancelEdit={handleCancelEdit}
          />
        </Card>

        <Card>
          <ContactList onEdit={handleEdit} onRemove={handleRemove} />
        </Card>
      </Grid>
    </AppContainer>
  )
}

export default App
