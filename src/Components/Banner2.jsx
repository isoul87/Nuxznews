import banner2 from '../assets/banner2.png'

function Banner() {
  return (
    <>
    <div>
      <div className='flex flex-col lg:flex-row gap-2 w-full'>
        <img src={banner2} alt="Banner" className='' />
        <div>
          <h4 className='font-bold mb-4'>Survei serologi sedang dilakukan untuk menguji antibodi virus corona. Seberapa bergunakah hal tersebut?</h4>
          <h5>Pihak berwenang berharap dapat menemukan bahwa sebagian besar populasi telah terinfeksi virus ini – sehingga memiliki kekebalan tubuh.</h5>
        </div>
      </div>
    </div>
    </>
  )
}

function Banner2() {
  return (
    <>
    <section className=''>
      <h1>Pilihan Editor</h1>
      <div className='flex flex-col lg:flex-row gap-14'>
        <Banner/>
        <Banner/>
      </div>
    </section>
    </>
  )
}

export default Banner2