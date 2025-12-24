import Article from "../Article";
import Banner2 from "../Banner2";
import Bannerhead from "../Bannerhead";
import Hero from "../Hero";
import AnimatedArticle from "../Animate";

export default function Public({data, dataBanner}) {
  const judulutama = data[0];
  const judulutamaBanner = dataBanner[1];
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