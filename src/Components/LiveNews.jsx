export default function LiveNews() {
  return (
    <section className="">
      <h3>Lokasi berita</h3>
        <form action="" className="px-3 py-6 shadow">
          <div className="flex flex-col gap-2">
              <h4>Dapatkan berita sesuai dengan lokasi</h4>
              <input className="px-1 py-2 border" type="text" name="inputLocation" id="inputLocation" placeholder="Masukkan lokasi..."/>
              <button className="bg-red-600 text-white">Submit</button>
          </div>
        </form>
    </section>
  )
}