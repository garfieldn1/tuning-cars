import React from 'react'
import './Stats.css'
import { motion } from "framer-motion"

const Stats = () => {

  const fadeInAnimation = {
    initial: { opacity: 0, y: 100 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className='realstats'>
      <div className="container">
        <div className="realstatsin">
          <motion.div {...fadeInAnimation} className="leftimg">
            <motion.div {...fadeInAnimation} class="realstat stat">
              <motion.span {...fadeInAnimation}>
                <motion.span {...fadeInAnimation} class="reallabel label">Max Speed</motion.span>
                <motion.span {...fadeInAnimation} class="value neon realvalue">330 KM/H</motion.span>
              </motion.span>
            </motion.div>

            <motion.span {...fadeInAnimation} className='raelmodtexts'>
              <motion.p {...fadeInAnimation} className='realmodtext'>Max Speed</motion.p>

              <motion.p {...fadeInAnimation} className='realmodtextp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum cumque non velit odio fuga libero, aut nesciunt distinctio repellat alias enim molestiae aliquam! Voluptas, asperiores nulla! Vel laudantium voluptatibus est voluptas nesciunt. Quia laudantium corporis nisi deserunt a voluptate ullam molestias laboriosam illum! Error, nemo optio vitae laborum nam asperiores.</motion.p>
            </motion.span>
          </motion.div>

          <motion.div {...fadeInAnimation} className="leftimg">
            <motion.span {...fadeInAnimation} className='raelmodtexts'>
              <motion.p {...fadeInAnimation} className='realmodtext'>0–100 km/h</motion.p>

              <motion.p {...fadeInAnimation} className='realmodtextp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum cumque non velit odio fuga libero, aut nesciunt distinctio repellat alias enim molestiae aliquam! Voluptas, asperiores nulla! Vel laudantium voluptatibus est voluptas nesciunt. Quia laudantium corporis nisi deserunt a voluptate ullam molestias laboriosam illum! Error, nemo optio vitae laborum nam asperiores.</motion.p>
            </motion.span>

            <motion.div {...fadeInAnimation} class="realstat stat">
              <motion.span {...fadeInAnimation}>
                <motion.span {...fadeInAnimation} class="reallabel label">0–100 km/h</motion.span>
                <motion.span {...fadeInAnimation} class="value neon realvalue">2.8 SEC</motion.span>
              </motion.span>
            </motion.div>
          </motion.div>

          <motion.div {...fadeInAnimation} className="leftimg">
            <motion.div {...fadeInAnimation} class="realstat stat">
              <motion.span {...fadeInAnimation}>
                <motion.span {...fadeInAnimation} class="reallabel label">HORSEPOWER</motion.span>
                <motion.span {...fadeInAnimation} class="value neon realvalue">800 HP</motion.span>
              </motion.span>
            </motion.div>

            <motion.span {...fadeInAnimation} className='raelmodtexts'>
              <motion.p {...fadeInAnimation} className='realmodtext'>HORSEPOWER</motion.p>

              <motion.p {...fadeInAnimation} className='realmodtextp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum cumque non velit odio fuga libero, aut nesciunt distinctio repellat alias enim molestiae aliquam! Voluptas, asperiores nulla! Vel laudantium voluptatibus est voluptas nesciunt. Quia laudantium corporis nisi deserunt a voluptate ullam molestias laboriosam illum! Error, nemo optio vitae laborum nam asperiores.</motion.p>
            </motion.span>
          </motion.div>

          <motion.div {...fadeInAnimation} className="leftimg">
            <motion.span {...fadeInAnimation} className='raelmodtexts'>
              <motion.p {...fadeInAnimation} className='realmodtext'>TORQUE</motion.p>

              <motion.p {...fadeInAnimation} className='realmodtextp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum cumque non velit odio fuga libero, aut nesciunt distinctio repellat alias enim molestiae aliquam! Voluptas, asperiores nulla! Vel laudantium voluptatibus est voluptas nesciunt. Quia laudantium corporis nisi deserunt a voluptate ullam molestias laboriosam illum! Error, nemo optio vitae laborum nam asperiores.</motion.p>
            </motion.span>

            <motion.div {...fadeInAnimation} class="realstat stat">
              <motion.span {...fadeInAnimation}>
                <motion.span {...fadeInAnimation} class="reallabel label">TORQUE</motion.span>
                <motion.span {...fadeInAnimation} class="value neon realvalue">950 NM</motion.span>
              </motion.span>
            </motion.div>
        </motion.div>
      </div>
    </div>
    </div >
  )
}

export default Stats