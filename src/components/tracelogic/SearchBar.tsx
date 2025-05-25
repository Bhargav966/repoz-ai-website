
import React, { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  onSearch: (term: string) => void;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, className }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const clearSearch = () => {
    setSearchTerm('');
    onSearch('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Focus search input on Cmd+F or Ctrl+F
      if ((e.metaKey || e.ctrlKey) && e.key === 'f') {
        e.preventDefault();
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }
      
      // Clear search on Escape
      if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        clearSearch();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div 
      className={cn(
        'search-wrapper',
        'bg-white/60 backdrop-blur-md border border-zinc-200 rounded-xl',
        'shadow-sm transition-all duration-300 ease-in-out',
        isFocused ? 'shadow-lg shadow-highlight/5 ring-1 ring-highlight/20' : '',
        className
      )}
    >
      <div className="relative flex items-center">
        <Search 
          size={18} 
          className={cn(
            'absolute left-3 transition-colors',
            isFocused ? 'text-highlight' : 'text-zinc-400'
          )}
        />
        
        <input
          ref={inputRef}
          type="text"
          placeholder="Search nodes..."
          value={searchTerm}
          onChange={handleSearch}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={cn(
            'w-full py-2.5 pl-10 pr-8',
            'bg-transparent outline-none',
            'text-sm placeholder:text-zinc-400',
            'transition-all duration-300 ease-in-out',
            'rounded-xl'
          )}
        />
        
        {searchTerm && (
          <button
            onClick={clearSearch}
            className="absolute right-3 text-zinc-400 hover:text-zinc-600 transition-colors"
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>
      
      <div className="px-3 pb-2 text-xs text-zinc-500">
        <span className="opacity-70">Press </span>
        <kbd className="px-1.5 py-0.5 rounded bg-zinc-100 border border-zinc-300 shadow-sm mx-1 text-zinc-500">
          ⌘F
        </kbd>
        <span className="opacity-70"> to search, </span>
        <kbd className="px-1.5 py-0.5 rounded bg-zinc-100 border border-zinc-300 shadow-sm mx-1 text-zinc-500">
          Esc
        </kbd>
        <span className="opacity-70"> to clear</span>
      </div>
    </div>
  );
};

export default SearchBar;
