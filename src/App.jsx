import { useDeferredValue, useEffect, useMemo, useState } from 'react';

import './App.css';
import SearchBox from './components/SearchBox';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import { ModeToggle } from './components/mode-toggle';
import { ThemeProvider } from './providers/theme-provider';

const cotactsStorageKey = 'saved-contacts';

function App() {
  const [contacts, setContacts] = useState(() => {
    const savedContacts = window.localStorage.getItem(cotactsStorageKey);
    if (savedContacts !== null) {
      return JSON.parse(savedContacts);
    }
    return [
      { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
      { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
      { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
      { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
    ];
  });
  const [filter, setFilter] = useState('');
  const deferredFilter = useDeferredValue(filter);

  const addContact = (newContact) => {
    setContacts((prev) => [...prev, newContact]);
  };

  const removeContact = (contactId) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== contactId));
  };

  useEffect(() => {
    window.localStorage.setItem(cotactsStorageKey, JSON.stringify(contacts));
  }, [contacts]);

  const visibleContacts = useMemo(
    () =>
      contacts.filter((c) => c.name.toLowerCase().includes(deferredFilter.toLowerCase())),
    [contacts, deferredFilter]
  );

  return (
    <ThemeProvider defaultTheme='system' storageKey='vite-ui-theme'>
      <div className='gap-8 flex flex-col items-start'>
        <div className='flex gap-6 items-center'>
          <h1>Phonebook</h1>
          <ModeToggle />
        </div>
        <ContactForm onAdd={addContact} />
        <SearchBox value={filter} onFilter={setFilter} />
        <ContactList items={visibleContacts} onDelete={removeContact} />
      </div>
    </ThemeProvider>
  );
}

export default App;
