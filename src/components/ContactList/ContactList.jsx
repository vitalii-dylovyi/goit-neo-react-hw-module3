import { memo } from 'react';

import Contact from '../Contact';

const ContactList = memo(({ items, onDelete }) => {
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
