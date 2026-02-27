import React from 'react'
import './Modifications.css'
import modimage1 from '../../assets/turbo.png'
import modimage2 from '../../assets/bodykit.png'
import modimage3 from '../../assets/exhautsystem.png'
import modimage4 from '../../assets/suspension.png'
import modimage5 from '../../assets/ecu.png'
import modimage6 from '../../assets/custom.png'
import { motion } from "framer-motion"

const Modifications = () => {

  const fadeInAnimation = {
    initial: { opacity: 0, y: 100 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className='realmodifications'>
      <div className="container">
        <motion.p {...fadeInAnimation} className='mbigtext white'>Modifications</motion.p>
        <div className="realmodin">
          <motion.div {...fadeInAnimation} className="leftimg">
            <motion.img {...fadeInAnimation} className='realmodimg' src={modimage1} alt="" />

            <motion.span {...fadeInAnimation} className='raelmodtexts'>
              <motion.p {...fadeInAnimation} className='realmodtext'>Turbo Upgrade</motion.p>

              <motion.p {...fadeInAnimation} className='realmodtextp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum cumque non velit odio fuga libero, aut nesciunt distinctio repellat alias enim molestiae aliquam! Voluptas, asperiores nulla! Vel laudantium voluptatibus est voluptas nesciunt. Quia laudantium corporis nisi deserunt a voluptate ullam molestias laboriosam illum! Error, nemo optio vitae laborum nam asperiores.</motion.p>
            </motion.span>
          </motion.div>
          <motion.div {...fadeInAnimation} className="leftimg">
            <motion.span {...fadeInAnimation} className='raelmodtexts'>
              <motion.p {...fadeInAnimation} className='realmodtext'>Body Kit</motion.p>

              <motion.p {...fadeInAnimation} className='realmodtextp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum cumque non velit odio fuga libero, aut nesciunt distinctio repellat alias enim molestiae aliquam! Voluptas, asperiores nulla! Vel laudantium voluptatibus est voluptas nesciunt. Quia laudantium corporis nisi deserunt a voluptate ullam molestias laboriosam illum! Error, nemo optio vitae laborum nam asperiores.</motion.p>
            </motion.span>

            <motion.img {...fadeInAnimation} className='realmodimg' src={modimage2} alt="" />
          </motion.div>

          <motion.div {...fadeInAnimation} className="leftimg">
            <motion.img {...fadeInAnimation} className='realmodimg' src={modimage3} alt="" />

            <motion.span {...fadeInAnimation} className='raelmodtexts'>
              <motion.p {...fadeInAnimation} className='realmodtext'>Exhaust System</motion.p>

              <motion.p {...fadeInAnimation} className='realmodtextp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum cumque non velit odio fuga libero, aut nesciunt distinctio repellat alias enim molestiae aliquam! Voluptas, asperiores nulla! Vel laudantium voluptatibus est voluptas nesciunt. Quia laudantium corporis nisi deserunt a voluptate ullam molestias laboriosam illum! Error, nemo optio vitae laborum nam asperiores.</motion.p>
            </motion.span>
          </motion.div>

          <motion.div {...fadeInAnimation} className="leftimg">
            <motion.span {...fadeInAnimation} className='raelmodtexts'>
              <motion.p {...fadeInAnimation} className='realmodtext'>Suspentions</motion.p>

              <motion.p {...fadeInAnimation} className='realmodtextp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum cumque non velit odio fuga libero, aut nesciunt distinctio repellat alias enim molestiae aliquam! Voluptas, asperiores nulla! Vel laudantium voluptatibus est voluptas nesciunt. Quia laudantium corporis nisi deserunt a voluptate ullam molestias laboriosam illum! Error, nemo optio vitae laborum nam asperiores.</motion.p>
            </motion.span>

            <motion.img {...fadeInAnimation} className='realmodimg' src={modimage4} alt="" />
          </motion.div>

          <motion.div {...fadeInAnimation} className="leftimg">
            <motion.img {...fadeInAnimation} className='realmodimg' src={modimage5} alt="" />

            <motion.span {...fadeInAnimation} className='raelmodtexts'>
              <motion.p {...fadeInAnimation} className='realmodtext'>ECU Tuning</motion.p>

              <motion.p {...fadeInAnimation} className='realmodtextp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum cumque non velit odio fuga libero, aut nesciunt distinctio repellat alias enim molestiae aliquam! Voluptas, asperiores nulla! Vel laudantium voluptatibus est voluptas nesciunt. Quia laudantium corporis nisi deserunt a voluptate ullam molestias laboriosam illum! Error, nemo optio vitae laborum nam asperiores.</motion.p>
            </motion.span>
          </motion.div>

          <motion.div {...fadeInAnimation} className="leftimg">
            <motion.span {...fadeInAnimation} className='raelmodtexts'>
              <motion.p {...fadeInAnimation} className='realmodtext'>Custom Tuning</motion.p>

              <motion.p {...fadeInAnimation} className='realmodtextp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum cumque non velit odio fuga libero, aut nesciunt distinctio repellat alias enim molestiae aliquam! Voluptas, asperiores nulla! Vel laudantium voluptatibus est voluptas nesciunt. Quia laudantium corporis nisi deserunt a voluptate ullam molestias laboriosam illum! Error, nemo optio vitae laborum nam asperiores.</motion.p>
            </motion.span>

            <motion.img {...fadeInAnimation} className='realmodimg' src={modimage6} alt="" />
          </motion.div>
      </div>
    </div>
    </div>
  )
}

export default Modifications