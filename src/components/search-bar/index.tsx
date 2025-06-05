// Common components
import { SearchIcon } from '@components/icons';
import { Input } from '@components/ui';

interface SearchBarProps {
  searchTerm?: string;
  onSearch?: (term: string) => void;
}
export default function SearchBar({ searchTerm, onSearch }: SearchBarProps) {
  return (
    <Input
      startIcon={<SearchIcon className="text-muted-foreground" />}
      placeholder="Search Contacts"
      type="search"
      value={searchTerm}
      onChange={(e) => onSearch?.(e.target.value)}
    />
  );
}
