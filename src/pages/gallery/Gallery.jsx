import React from 'react'
import './Gallery.css'
import carimage1 from '../../assets/black.png'
import carimage2 from '../../assets/image.png'
import carimage3 from '../../assets/image2.png'
import carimage4 from '../../assets/redcar.png'
import { motion } from "framer-motion"

const Gallery = () => {

  const gallerydata = [
    { id: 1, image: carimage1, name: "Lamborghini", stage: "1", hp: "700" },
    { id: 2, image: carimage2, name: "Porsche 911", stage: "2", hp: "600" },
    { id: 3, image: carimage3, name: "Mustang", stage: "3", hp: "800" },
    { id: 4, image: carimage4, name: "Dodge Challenger", stage: "3", hp: "600" },
    { id: 5, image: carimage1, name: "Lamborghini", stage: "1", hp: "700" },
    { id: 6, image: carimage2, name: "Porsche 911", stage: "2", hp: "600" },
    { id: 7, image: carimage3, name: "Mustang", stage: "3", hp: "800" },
    { id: 8, image: carimage4, name: "Dodge Challenger", stage: "3", hp: "600" },
    { id: 9, image: carimage1, name: "Lamborghini", stage: "1", hp: "700" },
    { id: 10, image: carimage2, name: "Porsche 911", stage: "2", hp: "600" },
    { id: 11, image: carimage3, name: "Mustang", stage: "3", hp: "800" },
    { id: 12, image: carimage4, name: "Dodge Challenger", stage: "3", hp: "600" },
    { id: 13, image: carimage1, name: "Lamborghini", stage: "1", hp: "700" },
    { id: 14, image: carimage2, name: "Porsche 911", stage: "2", hp: "600" },
    { id: 15, image: carimage3, name: "Mustang", stage: "3", hp: "800" },
    { id: 16, image: carimage4, name: "Dodge Challenger", stage: "3", hp: "600" },
  ]

  const fadeInAnimation = {
    initial: { opacity: 0, y: 100 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className='gallery anyg'>
      <div className="container">
        <motion.p {...fadeInAnimation} className='rgt white'>Gallery</motion.p>
        <motion.div {...fadeInAnimation} className="realgalleryin">

          <motion.div {...fadeInAnimation} className="realgallery">
            {gallerydata.map((gallery) => (
              <motion.div {...fadeInAnimation} className='gcards gcardsa' key={gallery.id}>
                <motion.img {...fadeInAnimation} className='gimage' src={gallery.image} alt="" />
                <motion.span {...fadeInAnimation} className='gtexts'>
                  <motion.p {...fadeInAnimation} className='gname'>{gallery.name}</motion.p>
                  <p className='gp'>stage {gallery.stage} | {gallery.hp} HP</p>
                </motion.span>
                <button className='details'>Details</button>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Gallery