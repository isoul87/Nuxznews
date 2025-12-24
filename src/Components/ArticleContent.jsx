import { useLocation } from 'react-router-dom';
import AnimatedArticle from './Animate';


export default function ArticleIsinya() {
  const location = useLocation();
  
  // Ambil data yang dititipkan tadi
  const berita = location.state?.isiBerita;

  if (!berita) return <p>Berita tidak ditemukan...</p>;

  return (
  <AnimatedArticle>

    <div className="p-10 max-w-2xl mx-auto">
      <div className='flex justify-center'>
        <img src={berita.imageArticle} className='flex w-3/2 mb-12 object-fill'/>
      </div>
      <h1 className="text-3xl font-bold">{berita.title}</h1>
      <p className="text-gray-400 mt-2">Penulis: {berita.penulis} | {berita.tanggal_buat}</p>
      
      <hr className="my-5" />
      
      <p className="leading-relaxed text-lg">
        {berita.isi_berita}
      </p>
    </div>   
  </AnimatedArticle>
  );
}