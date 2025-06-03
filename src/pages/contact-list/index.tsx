// Common components
import { SearchIcon } from '@components/icons';
import { Input } from '@components/ui';
// Hooks
import { useState } from 'react';

export default function ContactList() {
  const [search, setSearch] = useState('');
  return (
    <div className="px-4 py-6">
      <Input
        startIcon={<SearchIcon className="text-muted-foreground" />}
        placeholder="Search Contacts"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
