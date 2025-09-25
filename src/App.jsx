import { useState } from 'react'
import './App.css'
import suedAlien1 from './assets/sage.webp'
import suedAlien2 from './assets/reyna.jpg'
import suedAlien3 from './assets/fogo.jpg'
import LogoPuma from './assets/valorant5.png'
import LogoInsta from './assets/instagram.svg'
import LogoDiscord from './assets/discord.svg'
import LogoWhats from './assets/whatsapp.svg'
import Slider1 from './assets/1.jpg'
import Slider2 from './assets/2.jpg'
import Slider3 from './assets/3.jpg'
import Slider4 from './assets/4.jpg'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import 'swiper/css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          {/* Aqui fica o SLIDER */}  
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={Slider1} alt="" />
            </SwiperSlide>
            
            <SwiperSlide>
              <img src={Slider2} alt="" />
            </SwiperSlide>
            
            <SwiperSlide>
              <img src={Slider3} alt="" />
            </SwiperSlide>
           
            <SwiperSlide>
            <img src={Slider4} alt="" />
            </SwiperSlide>
            ...
          </Swiper>
        </header>
        <section className="produtos">
          
          {/* Card 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={suedAlien1} alt="" className="img-card"/>
              <h2>Sage</h2>
              <p className="desc">Personagem com poderes de cura e de gelo, uma otima combinação com personagens atacantes.</p>
              <p className="preco">R$ 49,99</p>
              <p className="off">- 15%</p>
            </div>
          </a>

          {/* Card 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={suedAlien2} alt="" className="img-card"/>
              <h2>Reyna</h2>
              <p className="desc">Uma personagem atacante com poderes que podem deixa-la invisivel.</p>  
              <p className="preco">R$ 59,99</p>
              <p className="off">- 10%</p>
            </div>
          </a>

          {/* Card 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={suedAlien3} alt="" className="img-card"/>
              <h2>Phoenix</h2>
              <p className="desc">Personagem de fogo muito forte e agil</p>
              <p className="preco">R$ 37,99</p>
              <p className="off">- 7%</p>
            </div>
          </a>

        </section>
        <section className="destaque">

          <iframe src="https://www.youtube.com/embed/e_E9W2vsRbQ?autoplay=1&mute=1&controls=0&loop=1&playlist
          =e_E9W2vsRbQ&modestbranding=1&showinfo=0" frameborder="0" allow="autoplay; fullscreen"></iframe>

        </section>

        <footer>

          <img src={LogoPuma} alt="" className="logo-footer" />

          <div className="social-footer">
            <div className="icon-social">
              <a href="https://www.instagram.com/pumabrasil/" target="_blank">
                <img src={LogoInsta} alt="" className="instagram" />
              </a>
            </div>
            <div className="icon-social">
              <a href="https://discord.com/invite/puma" target="_blank">
                <img src={LogoDiscord} alt="" className="discord" />
              </a>
            </div>
            <div className="icon-social">
              <a href="https://web.whatsapp.com/" target="_blank">
                <img src={LogoWhats} alt="" className="whatsapp" />
              </a>
            </div>
          </div>

          <p className="txt-footer">
            PUMA SPORTS LTDA CNPJ 05.406.034/0023-00 Inscrição Estadual 278.205.224.119 Endereço: Rua Passadena 104 - Parque Industrial, Cotia - SP CEP: 06715864.
          </p>

        </footer>
      </main>
    </>
  )
}

export default App
