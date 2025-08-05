import type { ContactItem } from '@/interfaces';

import Contact from '../Contact';
import { memo } from 'react';

interface ContactListProps {
  items: ContactItem[];
  onDelete: (contactId: string) => void;
}

const ContactList = memo(({ items, onDelete }: ContactListProps) => {
  return (
    <div className='gap-4 flex flex-col flex-wrap'>
      {items.map((i) => (
        <Contact
          key={i.id}
          name={i.name}
          number={i.number}
          onDelete={() => onDelete(i.id)}
        />
      ))}
    </div>
  );
});

export default ContactList;
