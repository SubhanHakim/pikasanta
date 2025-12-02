import '../../styles/Home.css'
import AstroImg from '../../assets/Hero_section/hero_pikachu.png'
// import AstroImg from '../../assets/Hero_section/hero_astranaut_.png'
// import Elipse from '../../assets/Hero_section/orbit_elipse.png'
function Home() {
  // {{height:"100vh",background:"blue", backgroundImage:`url(${uranusPath})`, backgroundRepeat:"no-repeat", backgroundSize:"cover"}}
  return (
    <section className='hero_section' id='home' >
        <div className="heading">
          <h1 className='goldman_regular'>
          $PIKASANTA is here to deliver gifts… and moon dreams
          </h1>
          <p>Powered by memes, wrapped in holiday magic, and delivered straight to the moon.
          </p>
          <div className='btn'><span>Buy Now</span></div>
        </div>
        <div className="astro">
          <img src={AstroImg} loading='lazy' className="rocket" alt="AstroImg"/>
        </div>
    </section>
  )
}

export default Home