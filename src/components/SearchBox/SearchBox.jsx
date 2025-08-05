import { Input } from '../ui/input';

const SearchBox = ({ value, onFilter }) => {
  return (
    <div className='gap-1 flex flex-col'>
      <p className='m-0'>Find contacts by name</p>
      <Input
        type='text'
        className='min-w-80'
        value={value}
        onChange={(e) => onFilter(e.target.value)}
      />
    </div>
  );
};

export default SearchBox;
