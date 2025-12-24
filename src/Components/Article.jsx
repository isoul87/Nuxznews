import { Link } from 'react-router-dom'
import AnimatedArticle from './Animate'

function Routearticle() {
  return (
    <>
      <nav className='my-8 bg-white py-2 px-4'>
        <ul className='flex gap-5 font-bold'>
          <li className='border-b-3 border-red-700'>Terbaru</li>
          <li>Hot</li>
          <li>Fresh</li>
        </ul>
      </nav>
    </>
  )
}

function Article({data}) {
  return (
    <section className='mt-12'>
      <Routearticle/>
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-5'>
        {data.map((berita, index) => (
          // Kita titipkan objek 'berita' ke dalam state Link
          <AnimatedArticle>
          <Link to={`/article/${index}`} state={{ isiBerita: berita }} key={index}>
          <div className='shadow-xl rounded-md'>
          <img src={berita.imageArticle} alt={`Gambar ${berita.title}`} className='w-full object-cover aspect-video' />
          <div className='px-7 mt-7'>
            <div className='h-1/2 mb-5'>
              <h3 className='leading-6 mb-5 line-clamp-2'>{berita.title}</h3>
              <h4 className='h-1/4 line-clamp-3'>{berita.description}</h4>
            </div>
            <div className='flex gap-3 text-[11px]'>
              <p>{berita.tanggal_buat}</p>
              <p>{berita.penulis}</p>
            </div>
          </div>
          <div className='flex gap-6 justify-center py-4 border-t border-slate-300'>
            <p><i class="fa-regular fa-heart"></i> {berita.like}</p>
            <p><i class="fa-solid fa-upload"></i> {berita.upload}</p>
            <p><i class="fa-regular fa-bookmark"></i></p>
          </div>
        </div>
          </Link>
          </AnimatedArticle>
        ))}
       </div>
        <div className='flex justify-center'>
          <button className='bg-transparent text-red-500 border-red-500 border py-3 px-9 mt-7 justify-center cursor-pointer'>VIEW MORE</button>
        </div>
      </section>
  )
}


export default Article