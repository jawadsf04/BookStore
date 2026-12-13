import React from 'react'
import { FOOTER_CONTACT_INFO, FOOTER_LINKS, SOCIALS } from '../assets/data'

const Footer = () => {
  return (
    <footer className='bg-white'>
      <div className='max-padd-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4'>
        {FOOTER_LINKS.map((column) => (
          <div key={column.title}>
            <h4 className='h4'>{column.title}</h4>
            <ul className='regular-14 flex flex-col gap-2 text-gray-30'>
              {column.links.map((link) => <li key={link}>{link}</li>)}
            </ul>
          </div>
        ))}
        <div>
          <h4 className='h4'>{FOOTER_CONTACT_INFO.title}</h4>
          <ul className='regular-14 flex flex-col gap-2 text-gray-30'>
            {FOOTER_CONTACT_INFO.links.map((item) => (
              <li key={item.label}>{item.label}: {item.value}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className='h4'>{SOCIALS.title}</h4>
          <ul className='flex gap-4 text-xl text-secondary'>
            {SOCIALS.links.map((social) => <li key={social.id} title={social.id}>{social.icon}</li>)}
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
