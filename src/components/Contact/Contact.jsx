import { PhoneIcon, UserIcon } from 'lucide-react';
import { Button } from '../ui/button';

const Contact = ({ name, number, onDelete }) => {
  return (
    <div className='flex p-4 min-w-80 border rounded-md items-center justify-between'>
      <div className='gap-2 flex flex-col text-left'>
        <div className='flex gap-2 items-center'>
          <UserIcon size={20} />
          <span>{name}</span>
        </div>
        <div className='flex gap-2 items-center'>
          <PhoneIcon size={20} />
          <span>{number}</span>
        </div>
      </div>

      <Button onClick={onDelete}>Delete</Button>
    </div>
  );
};

export default Contact;
