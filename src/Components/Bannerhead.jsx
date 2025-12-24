export default function Bannerhead({data}) {
  return (
    <>
    <section>
    <div className="bg-red-700 flex flex-col lg:flex-row px-2 py-8 items-center justify-center gap-12">
      <button className="bg-white text-red-400 py-2 px-4">Breaking News</button>
      <p className="text-white lg:text-left text-center">{data?.title}</p>
    </div>
    </section>
    </>
  )
}