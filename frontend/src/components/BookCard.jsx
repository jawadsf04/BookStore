import React from 'react'

const BookCard = ({ book }) => {
  return (
    <article className='rounded-2xl bg-white p-4'>
      <div className='flexCenter rounded-xl bg-primary p-6'>
        <img src={book.image} alt={book.name} loading='lazy' className='h-44 object-contain shadow-xl' />
      </div>
      <div className='flexBetween mt-4 gap-3'>
        <h4 className='h4 line-clamp-1'>{book.name}</h4>
        <span className='bold-16 text-secondary'>${book.price}</span>
      </div>
      <p className='bold-14 mb-1'>{book.category}</p>
      <p className='line-clamp-2'>{book.description}</p>
    </article>
  )
}

export default BookCard
