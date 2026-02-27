import React from 'react'
import './Navbar.css'
import logo from "../../assets/logo.png"
import { motion } from "framer-motion"
import { Link } from 'react-router-dom'

const Navbar = () => {

  const fadeInAnimation = {
    initial: { opacity: 0, y: 100 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div {...fadeInAnimation} className='navbar'>
      <motion.div {...fadeInAnimation} className='navbarin'>
        <Link to='/'><motion.img {...fadeInAnimation} className='logo' src={logo} alt="" /></Link>

        <motion.div {...fadeInAnimation} className="links">
          <Link className='link' to='/'>Home</Link>
          <Link className='link' to='/Gallery'>Gallery</Link>
          <Link className='link' to='/Modifications'>Modifications</Link>
          <Link className='link' to='/Stats'>Stats</Link>
        </motion.div>

         <select className='select'>
          <motion.option {...fadeInAnimation} value="uzb">uzb</motion.option>
          <motion.option {...fadeInAnimation} value="rus">rus</motion.option>
          <motion.option {...fadeInAnimation} value="eng">eng</motion.option>
        </select>
      </motion.div>
    </div>
  )
}

export default Navbar