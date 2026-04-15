import React, { useState } from "react"
import { motion } from "framer-motion"
import "../styles/custom.css"
// Note: Move font imports (e.g. Google Fonts) into your CSS file (../styles/custom.css) or index.html


const Custom: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [text, setText] = useState("")
  const [textColor, setTextColor] = useState("#000000")

  // Manejar carga de imagen
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => setUploadedImage(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  return (
    <motion.section
      className="custom-page"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="custom-title">Personalizá tu remera</h2>
      <p className="custom-subtitle">Subí tu logo o escribí algo original</p>

      <div className="custom-content">
        {/* 🧥 Vista previa de la remera */}
        <div className="shirt-preview">
          <img src="/images/tshirt3.png" alt="Remera base" className="shirt-base" />

          {/* Imagen personalizada */}
          {uploadedImage ? (
            <img src={uploadedImage} alt="Diseño cargado" className="shirt-overlay" />
          ) : null}

          {/* Texto personalizado */}
          {text && (
            <span
              className="shirt-text"
              style={{ color: textColor }}
            >
              {text}
            </span>
          )}
        </div>

        {/* ⚙️ Controles */}
        <div className="custom-controls">
          <div className="control-group">
            <label>Subir imagen:</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} />
          </div>

          <div className="control-group">
            <label>Texto personalizado:</label>
            <input
              type="text"
              placeholder="Escribí algo..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          <div className="control-group">
            <label>Color del texto:</label>
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
            />
          </div>

          <button className="save-btn">Guardar diseño</button>
        </div>
      </div>
    </motion.section>
  )
}

export default Custom