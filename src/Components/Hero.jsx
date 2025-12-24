

export default function Hero({data}) {
  return (
    <>
      <section>
        <div className='lg:flex-row flex flex-col lg:justify-evenly gap-10 lg:gap-14 py-12 items-center'>
          <div className='w-full'>
            <img src={data?.imageArticle} className='w-full object-cover aspect-video ' alt={data?.title}/>
          </div>
          <div className=' flex flex-col lg:w-2/3'>
            <div className='flex justify-between'>
              <p className='text-red-400'>Trending</p>
              <div className='flex gap-5'>
              <p><i class="fa-regular fa-heart"></i> {data?.like}</p>
              <p><i class="fa-solid fa-upload"></i> {data?.upload}</p>
              <p><i class="fa-regular fa-bookmark"></i></p>
              </div>
            </div>
            <h1 className='font-ibm space leading-10 mb-7 mt-7'>{data?.title}</h1>
            <h4 className='font-poppins mb-7 line-clamp-6'>{data?.description}</h4>
            <div className='flex gap-5'>
              <p>{data?.tanggal_buat}</p>
              <p>{data?.penulis}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}