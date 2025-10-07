import React from 'react'

const ContactForm = () => {
  return (
    <div>
      <input type="text" placeholder='Your Name' />
      <input type="email" placeholder='Your Email' />
      <textarea placeholder='Your Message'></textarea>
      <button>Submit</button>
    </div>
  )
}

export default ContactForm
