import React from 'react'
import './Home.css'
import carimage1 from '../../assets/black.png'
import carimage2 from '../../assets/image.png'
import carimage3 from '../../assets/image2.png'
import carimage4 from '../../assets/redcar.png'
import carimage5 from '../../assets/turbo.png'
import carimage6 from '../../assets/bodykit.png'
import carimage7 from '../../assets/exhautsystem.png'
import carimage8 from '../../assets/suspension.png'
import carimage9 from '../../assets/ecu.png'
import carimage10 from '../../assets/custom.png'
import { Link } from 'react-router-dom'
import { motion } from "framer-motion"
// import { Swiper, SwiperSlide } from 'swiper/react';

// import 'swiper/css';
// import 'swiper/css/free-mode';
// import 'swiper/css/pagination';
// import 'swiper/css/autoplay';

// import { Pagination, Autoplay } from 'swiper/modules';

const Home = () => {

  const gallerydata = [
    { id: 1, image: carimage1, name: "Lamborghini", stage: "1", hp: "700" },
    { id: 2, image: carimage2, name: "Porsche 911", stage: "2", hp: "600" },
    { id: 3, image: carimage3, name: "Mustang", stage: "3", hp: "800" },
    { id: 4, image: carimage4, name: "Dodge Challenger", stage: "3", hp: "600" },
  ]

  const modificationsdata = [
    { id: 1, image: carimage5, title: "Turbo Upgrade" },
    { id: 2, image: carimage6, title: "Body Kit" },
    { id: 3, image: carimage7, title: "Exhaust System" },
    { id: 4, image: carimage8, title: "Suspentions" },
    { id: 5, image: carimage9, title: "ECU Tuning" },
    { id: 6, image: carimage10, title: "Custom Tuning" },
  ]

  const fadeInAnimation = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className='home'>
      <motion.div {...fadeInAnimation} className="hero-section">
        <div className='container'>
          <motion.span {...fadeInAnimation} className='hometextp'>
            <h1 className='hometext hometextp'>Unleash the Beast</h1>
            <button className='homectabnt'>Explore Cars</button>
          </motion.span>
        </div>
      </motion.div>
      <motion.div {...fadeInAnimation} className="gallery">
        <div className="container">
          <motion.h1 {...fadeInAnimation} className='white tun'>Tuning Cars</motion.h1>
          <motion.div {...fadeInAnimation} className="galleryin">
            {gallerydata.map((gallery) => (
              <motion.div {...fadeInAnimation} className='gcards' key={gallery.id}>
                <motion.img {...fadeInAnimation} className='gimage' src={gallery.image} alt="" />
                <motion.span {...fadeInAnimation} className='gtexts'>
                  <motion.p {...fadeInAnimation} className='gname'>{gallery.name}</motion.p>
                  <p {...fadeInAnimation} className='gp'>stage {gallery.stage} | {gallery.hp} HP</p>
                </motion.span>
                <button {...fadeInAnimation} className='details'>Details</button>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <Link className='tnone' to='/Gallery'><button className="homectabnt seemore">See More</button></Link>
      </motion.div>
      <div className="modifications">
        <div className="container">
          <motion.h1 {...fadeInAnimation} className='white tun'>Modifications</motion.h1>
          <motion.div {...fadeInAnimation} className="modin">
            {modificationsdata.map((modifications) => (
              <motion.div {...fadeInAnimation} className='mods' key={modifications.id}>
                <motion.img {...fadeInAnimation} className='modimage' src={modifications.image} alt="" />
                <motion.p {...fadeInAnimation} className='modtext white'>{modifications.title}</motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div {...fadeInAnimation} className='stats'>
        <div className="container">
          <motion.div {...fadeInAnimation} class="performance">
            <motion.div {...fadeInAnimation} class="stat">
              <motion.span {...fadeInAnimation} class="label">Max Speed</motion.span>
              <motion.span {...fadeInAnimation} class="value neon">330 KM/H</motion.span>
            </motion.div>

            <motion.div {...fadeInAnimation} class="stat">
              <motion.span {...fadeInAnimation} class="label">0–100 km/h</motion.span>
              <motion.span {...fadeInAnimation} class=" value">2.8 SEC</motion.span>
            </motion.div>

            <motion.div {...fadeInAnimation} class="stat">
              <motion.span {...fadeInAnimation} class="label">Horsepower</motion.span>
              <motion.span {...fadeInAnimation} class="value neon">800 HP</motion.span>
            </motion.div>

            <motion.div {...fadeInAnimation} class="stat">
              <motion.span {...fadeInAnimation} class="label">Torque</motion.span>
              <motion.span {...fadeInAnimation} class="value">950 NM</motion.span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>


    </div>
  )
}

export default Home