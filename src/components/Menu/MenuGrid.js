import React, { useState } from 'react';
import { MenuCard } from './MenuCard';
import { SearchBar } from './SearchBar';
import { useMenu } from '../../contexts/MenuContext';

export const MenuGrid = () => {
  const { menuItems, categories } = useMenu();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch && item.available;
  });

  const styles = {
    container: {
      maxWidth: '80rem',
      margin: '0 auto',
      padding: '2rem 1rem',
    },
    hero: {
      textAlign: 'center',
      marginBottom: '3rem',
    },
    heroTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      color: '#111827',
      marginBottom: '1rem',
    },
    highlight: {
      color: '#F97316',
    },
    heroText: {
      fontSize: '1.25rem',
      color: '#4B5563',
      maxWidth: '40rem',
      margin: '0 auto 2rem',
    },
    categoryContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '1rem',
      marginBottom: '2rem',
    },
    categoryButton: isActive => ({
      padding: '0.5rem 1.5rem',
      borderRadius: '9999px',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: isActive ? '#F97316' : '#E5E7EB',
      color: isActive ? '#fff' : '#374151',
      transition: 'background-color 0.2s ease',
    }),
    searchInfo: {
      textAlign: 'center',
      marginBottom: '1.5rem',
      color: '#4B5563',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '1.5rem',
    },
    gridMd: {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    gridLg: {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
    noItems: {
      textAlign: 'center',
      padding: '3rem 0',
      fontSize: '1.125rem',
      color: '#6B7280',
    },
  };

  // Responsive grid styles
  let gridStyle = { ...styles.grid };
  if (window.innerWidth >= 1024) {
    gridStyle = { ...gridStyle, ...styles.gridLg };
  } else if (window.innerWidth >= 768) {
    gridStyle = { ...gridStyle, ...styles.gridMd };
  }

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Delicious Food, <span style={styles.highlight}>Delivered Fresh</span>
        </h1>
        <p style={styles.heroText}>
          Discover our carefully crafted menu featuring the finest ingredients and bold flavors
        </p>
      </div>

      {/* Search Bar */}
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      {/* Category Filter */}
      <div style={styles.categoryContainer}>
        <button
          onClick={() => setSelectedCategory('All')}
          style={styles.categoryButton(selectedCategory === 'All')}
        >
          All
        </button>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={styles.categoryButton(selectedCategory === category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Search Results Info */}
      {searchTerm && (
        <div style={styles.searchInfo}>
          <p>
            {filteredItems.length > 0
              ? `Found ${filteredItems.length} item${filteredItems.length !== 1 ? 's' : ''} for "${searchTerm}"`
              : `No items found for "${searchTerm}"`}
          </p>
        </div>
      )}

      {/* Menu Grid */}
      <div style={gridStyle}>
        {filteredItems.map(item => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>

      {filteredItems.length === 0 && !searchTerm && (
        <div style={styles.noItems}>
          <p>No items found in this category.</p>
        </div>
      )}
    </div>
  );
};
