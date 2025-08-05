import { Input } from '../ui/input';

interface SearchBox {
  value: string;
  onFilter: (newValue: string) => void;
}

const SearchBox = ({ value, onFilter }: SearchBox) => {
  return (
    <div className='gap-1 flex flex-col'>
      <p className='m-0'>Find contacts by name</p>
      <Input type='text' className='min-w-80' value={value} onChange={(e) => onFilter(e.target.value)} />
    </div>
  );
};

export default SearchBox;
