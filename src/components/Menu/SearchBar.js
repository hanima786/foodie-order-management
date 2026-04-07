import React from 'react';
import { Search, X } from 'lucide-react';

const styles = {
  container: {
    position: 'relative',
    maxWidth: '28rem', // roughly matches max-w-md
    margin: '0 auto',
    marginBottom: '2rem', // mb-8
  },
  wrapper: {
    position: 'relative',
  },
  searchIcon: {
    position: 'absolute',
    left: '0.75rem', // left-3
    top: '50%',
    transform: 'translateY(-50%)',
    height: '1.25rem', // h-5
    width: '1.25rem', // w-5
    color: '#9CA3AF', // text-gray-400
  },
  input: {
    width: '100%',
    paddingLeft: '2.5rem', // pl-10
    paddingRight: '2.5rem', // pr-10
    paddingTop: '0.75rem', // py-3
    paddingBottom: '0.75rem',
    border: '1px solid #D1D5DB', // border-gray-300
    borderRadius: '9999px', // rounded-full
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', // shadow-sm
    color: '#111827', // text-gray-900
    fontSize: '1rem',
  },
  inputFocus: {
    outline: 'none',
    borderColor: 'transparent',
    boxShadow: '0 0 0 2px #F97316', // focus:ring-2 focus:ring-orange-500
  },
  clearButton: {
    position: 'absolute',
    right: '0.75rem', // right-3
    top: '50%',
    transform: 'translateY(-50%)',
    padding: '0.25rem', // p-1
    borderRadius: '9999px',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
  },
  clearButtonHover: {
    backgroundColor: '#F3F4F6', // hover:bg-gray-100
  },
  clearIcon: {
    height: '1rem', // h-4
    width: '1rem', // w-4
    color: '#9CA3AF', // text-gray-400
  }
};

export const SearchBar = ({ searchTerm, onSearchChange }) => {
  const [isFocused, setIsFocused] = React.useState(false);
  const [isHoveringClear, setIsHoveringClear] = React.useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <Search style={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search for delicious food..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            ...styles.input,
            ...(isFocused ? styles.inputFocus : {})
          }}
        />
        {searchTerm && (
          <button
            onClick={() => onSearchChange('')}
            onMouseEnter={() => setIsHoveringClear(true)}
            onMouseLeave={() => setIsHoveringClear(false)}
            style={{
              ...styles.clearButton,
              ...(isHoveringClear ? styles.clearButtonHover : {})
            }}
          >
            <X style={styles.clearIcon} />
          </button>
        )}
      </div>
    </div>
  );
};
