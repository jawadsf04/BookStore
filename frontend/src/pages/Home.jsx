import React from 'react'
import { Link } from 'react-router-dom'
import heroImage from '../assets/bg.png'
import { books, categories } from '../assets/data'
import BookCard from '../components/BookCard'

const popularBooks = books.filter((book) => book.popular).slice(0, 8)

const Home = () => {
  return (
    <>
      <section className='max-padd-container grid items-center gap-10 py-12 lg:grid-cols-2'>
        <div>
          <h1 className='h1'>Find your next <span className='text-secondary'>favourite book</span></h1>
          <p className='mb-8 max-w-md'>
            Browse fiction, children's, health, academic, business and religious titles, all in one place.
          </p>
          <Link to='/shop' className='btn-secondary inline-block'>Explore the shop</Link>
        </div>
        <img src={heroImage} alt='Reader holding a stack of books' className='mx-auto w-full max-w-lg' />
      </section>

      <section className='max-padd-container py-12'>
        <h2 className='h2'>Shop by category</h2>
        <div className='grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6'>
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/shop?category=${category.name}`}
              className='flexCenter flex-col gap-3 rounded-2xl bg-white p-6 transition hover:shadow-lg'
            >
              <img src={category.image} alt='' className='h-12' />
              <span className='medium-15'>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className='max-padd-container py-12'>
        <div className='flexBetween'>
          <h2 className='h2'>Popular books</h2>
          <Link to='/shop' className='medium-15 text-secondary underline'>View all</Link>
        </div>
        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {popularBooks.map((book) => <BookCard key={book._id} book={book} />)}
        </div>
      </section>
    </>
  )
}

export default Home
