import React from 'react'
import './Footer.css'
import logo from '../../assets/logo.png'
import { motion } from "framer-motion"
import { Link } from 'react-router-dom'

const Footer = () => {

  const fadeInAnimation = {
    initial: { opacity: 0, y: 100 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div {...fadeInAnimation} className='footer'>
      <div className="container">
        <motion.div {...fadeInAnimation} className="line"></motion.div>
        <motion.div {...fadeInAnimation} className="footerin">
          <Link to='/'><motion.img {...fadeInAnimation} className='flogo' src={logo} alt="" /></Link>

          <motion.span {...fadeInAnimation} className='flinks'>
            <motion.p {...fadeInAnimation} className='white ftext'>LINKS</motion.p>
            <Link className='link' to='/'>Home</Link>
            <Link className='link' to='/Gallery'>Gallery</Link>
            <Link className='link' to='/Modifications'>Modifications</Link>
            <Link className='link' to='/Stats'>Stats</Link>
          </motion.span>
          <motion.span {...fadeInAnimation} className='fab'>
            <motion.p {...fadeInAnimation} className='white fabout'>About</motion.p>
            <motion.p {...fadeInAnimation} className='lorem white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi ab in obcaecati natus nihil quasi dolores sequi vel repellendus sit distinctio, non neque maiores corporis atque illum tenetur placeat sed.</motion.p>
          </motion.span>
      </motion.div>
    </div>
    </div>
  )
}

export default Footer