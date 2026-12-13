import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { books, categories } from '../assets/data'
import BookCard from '../components/BookCard'

const sorters = {
  relevant: null,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
}

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('relevant')
  const category = searchParams.get('category') || 'All'

  const term = search.trim().toLowerCase()
  const filtered = books.filter((book) =>
    (category === 'All' || book.category === category) && book.name.toLowerCase().includes(term)
  )
  const visibleBooks = sorters[sort] ? filtered.toSorted(sorters[sort]) : filtered

  const selectCategory = (name) => setSearchParams(name === 'All' ? {} : { category: name })

  return (
    <section className='max-padd-container py-12'>
      <h1 className='h2'>Shop</h1>

      <div className='mb-6 flex flex-col gap-4 sm:flex-row'>
        <input
          type='search'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='Search books'
          aria-label='Search books'
          className='regular-14 flex-1 rounded-full bg-white px-6 py-3 outline-secondary'
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label='Sort books'
          className='medium-14 rounded-full bg-white px-6 py-3 outline-secondary'
        >
          <option value='relevant'>Sort: Relevant</option>
          <option value='low'>Price: Low to high</option>
          <option value='high'>Price: High to low</option>
        </select>
      </div>

      <div className='mb-8 flex flex-wrap gap-3'>
        {['All', ...categories.map((c) => c.name)].map((name) => (
          <button
            key={name}
            type='button'
            onClick={() => selectCategory(name)}
            aria-pressed={category === name}
            className={`cursor-pointer ${category === name ? 'btn-secondary' : 'btn-outline'}`}
          >
            {name}
          </button>
        ))}
      </div>

      {visibleBooks.length > 0 ? (
        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {visibleBooks.map((book) => <BookCard key={book._id} book={book} />)}
        </div>
      ) : (
        <p className='py-16 text-center'>No books match your search.</p>
      )}
    </section>
  )
}

export default Shop
