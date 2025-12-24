import Article from "../Article";
import Banner2 from "../Banner2";
import Bannerhead from "../Bannerhead";
import Hero from "../Hero";
import AnimatedArticle from "../Animate";

export default function Bisnis({data, dataBanner}) {
  const judulutama = data[0];
  const judulutamaBanner = dataBanner[2];
  return (
    <>
    <AnimatedArticle>
        <Hero data={judulutama}/>
        <Bannerhead data={judulutamaBanner}/>
        <Article data={data}/>
        <Banner2/>
    </AnimatedArticle>
    </>
  )
}