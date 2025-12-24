import { useState, useEffect } from 'react';
import Article from '../Components/Article';
import dataRaw from '../json/article.json'


export default function Home() {
  const [listBerita, setListBerita] = useState([]);

  useEffect(() => {
    // Anggap saja kita ambil dari file lokal yang sudah di-import
    setListBerita(dataRaw);
  }, []);

  return (
    <div>
      {/* Lempar datanya ke komponen Article */}
      <Article data={listBerita} />
    </div>
  );
}