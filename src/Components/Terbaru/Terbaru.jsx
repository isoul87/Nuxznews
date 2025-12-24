import Article from "../Article";
import Banner2 from "../Banner2";
import Bannerhead from "../Bannerhead";
import Hero from "../Hero";
import LiveNews from "../LiveNews";

export default function Terbaru({data, dataBanner}) {
  const judulutama = data[0];
  const judulutamaBanner = dataBanner[0];
  return (
    <>
      <Hero data={judulutama}/>
      <Bannerhead data={judulutamaBanner}/>
      <Article data={data}/>
      <Banner2/>
      <LiveNews/>
    </>
  )
}