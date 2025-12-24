import logo from '../assets/Logo.png'
import {Link} from 'react-router-dom'
export default function Footer() {
  return (
    <>
    <footer>
      <div className='flex flex-col lg:flex-row items-center justify-evenly bg-[#0E1E32] text-slate-200 font-poppins py-12'>
        <div className='grid gap-5 text-center items-center place-items-center'>
          <img src={logo} alt="" />
          <p className='text-slate-400'>copyright 2025 | NUXZ NEWS</p>
        </div>
        <div>
          <ul className='flex flex-col gap-2'>
            <li>Privacy Policy</li>
            <li>Do not sell my personal info</li>
            <li>Terms of Service</li>
            <li>nbcnews.com Site Map</li>
          </ul>
        </div>
        <div>
          <div>
            <ul className='flex gap-3'>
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
            </ul>
          </div>
          <div className="logo"></div>
        </div>
      </div>
    </footer>
    </>
  )
}