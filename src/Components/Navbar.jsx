import { Link } from 'react-router-dom'; // Ini kabelnya!
import { useState, useEffect } from 'react';
import logo from "../assets/Logo.png"

export default function Navbar() {
  const [isScrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const toggleMenu = () => {
    setIsOpen(!isOpen)
  };
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 ) {
        setIsOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  })

  useEffect(() => {
    if(isOpen) {
      document.body.classList.add('no-scroll')
    }else{
      document.body.classList.remove('no-scroll')
    }
    }, [isOpen])

  useEffect(() => {
    const handleScroll = () => {
      if(window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  
  return (
    <>
      <nav className={`font-poppins sticky top-0 ${isScrolled ? 'shadow-md bg-white backdrop-blur-xs ' : 'bg-white text-black' }`}>
        <div className='flex items-center justify-between py-2 px-10 md:px-30'>
        <div>
          <img src={logo} alt="Logo" />
        </div>
        {!isOpen && (
          <div onClick={toggleMenu} className='cursor-pointer md:hidden flex justify-center h-full items-center z-20'>
            <button className='cursor-pointer' id='nav-toggle' type='button'><i class="fa-solid fa-bars text-2xl h-full"></i></button>
          </div>
        )}
        {isOpen && (
          <div onClick={toggleMenu} className='cursor-pointer md:hidden flex justify-center h-full items-center z-20'>
            <button className='cursor-pointer' id='nav-toggle' type='button'><i class="fa-solid fa-xmark text-2xl text-white"></i></button>
          </div>
        )}
        {isOpen ? (
          <div className='bg-gray-800 overflow-y-hidden fixed z-10 text-white  top-0 left-0 w-screen min-h-screen flex justify-center items-center flex-col gap-10 duration-200 ease-in'>
          <ul className="flex flex-col items-center gap-14 lg:mx-20 text-[14px]">
            {/* Bungkus tiap teks pakai <Link> */}
            <li>
              <Link onClick={toggleMenu} to="/" className="hover:text-blue-500">Terbaru</Link>
            </li>
            <li>
              <Link onClick={toggleMenu} to="/politics" className="hover:text-blue-500">Politik</Link>
            </li>
            <li>
              <Link onClick={toggleMenu} to="/business" className="hover:text-blue-500">Bisnis</Link>
            </li>
            <li>
              <Link onClick={toggleMenu} to="/sports" className="hover:text-blue-500">Olahraga</Link>
            </li>
            {/* ...dan seterusnya */}
          </ul> 
          <i className="fa-regular fa-user"></i>
          <i className="fa-solid fa-magnifying-glass"></i>
          <i className="fa-solid fa-bars"></i>    </div>
          ) : (
            <div className='bg-gray-800 overflow-y-hidden fixed z-10 top-0 left-[-150%] w-screen min-h-screen flex justify-center items-center flex-col gap-10 duration-200 ease-in'></div>
          ) }
        <div className='hidden md:flex'>
          <ul className="flex gap-14 lg:mx-20 text-[14px]">
          {/* Bungkus tiap teks pakai <Link> */}
          <li>
            <Link to="/" className="hover:text-blue-500">Terbaru</Link>
          </li>
          <li>
            <Link to="/politics" className="hover:text-blue-500">Politik</Link>
          </li>
          <li>
            <Link to="/business" className="hover:text-blue-500">Bisnis</Link>
          </li>
          <li>
            <Link to="/sports" className="hover:text-blue-500">Olahraga</Link>
          </li>
          {/* ...dan seterusnya */}
        </ul>
        </div>
        <div className="gap-4 hidden md:flex">
          <i className="fa-regular fa-user"></i>
          <i className="fa-solid fa-magnifying-glass"></i>
          <i className="fa-solid fa-bars"></i>     
        </div>
        </div>
      </nav>
    </>
  )
}