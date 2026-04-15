import React, { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { motion } from 'framer-motion'
import '../styles/contact.css'
const Carrito: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    console.log('Mensaje enviado:', formData)
    alert('¡Gracias por tu mensaje! Me contactaré pronto.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <motion.section
      className="contact-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="contact-title">Contacto</h2>

      <p className="contact-info">
        Podés escribirme a <strong>araminger12@gmail.com</strong><br />
        o encontrarme en mis redes sociales.
      </p>

      <div className="contact-wrapper">
        <motion.form 
          className="contact-form"
          onSubmit={handleSubmit}
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <label htmlFor="name">Nombre</label>
          <input 
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email</label>
          <input 
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Mensaje</label>
          <textarea 
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            required
          />

          <button type="submit" className="btn-send">Enviar</button>
        </motion.form>

        <motion.div 
          className="contact-details"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <h3>Mis datos</h3>
          <p><strong>Nombre:</strong> Agustín Raminger</p>
          <p><strong>Email:</strong> araminger12@gmail.com</p>
          <p><strong>Ubicación:</strong> Buenos Aires, Argentina</p>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default Carrito
