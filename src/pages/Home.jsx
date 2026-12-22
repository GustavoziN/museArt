import Menu from "../components/Menu";
import Footer from "../components/Footer";
import Card from "../components/Card"
import styles from "../styles/Home.module.css";
import {Link} from 'react-router-dom';

function Home() {
  const cardImages = [
    {
      urlImage: "https://i.imgur.com/mK7tFPf.jpeg",
    },

    {
      urlImage: "https://i.imgur.com/WcBlOzV.png",
    },

    {
      urlImage:
        "https://i.imgur.com/hlbSjTL_d.webp?maxwidth=520&shape=thumb&fidelity=high",
    },

    {
      urlImage:
        "https://i.imgur.com/hFFs7qX_d.webp?maxwidth=520&shape=thumb&fidelity=high",
    },

    {
      urlImage:
        "https://i.imgur.com/bFqHajU_d.webp?maxwidth=520&shape=thumb&fidelity=high",
    },

    {
      urlImage:
        "https://i.imgur.com/P0jz0gs_d.webp?maxwidth=520&shape=thumb&fidelity=high",
    },

    {
      urlImage:
        "https://i.imgur.com/b1CntEC_d.webp?maxwidth=520&shape=thumb&fidelity=high",
    },

    {
      urlImage:
        "https://i.imgur.com/0W80ka2_d.webp?maxwidth=520&shape=thumb&fidelity=high",
    },
  ];

  const imagesCategory = [
    {
      name: "Fantasia",
      urlImage: "https://i.imgur.com/c8jLXkK.jpeg",
    },

    {
      name: "Fan art",
      urlImage: "https://i.imgur.com/hmbYvDH.jpeg",
    },

    {
      name: "Anime/Manga",
      urlImage: "https://i.imgur.com/gtO1o2E.jpeg",
    },

    {
      name: "Game art",
      urlImage: "https://i.imgur.com/As7q2Um.jpeg",
    },
  ];

  const imagesShop = [
    {
      urlImage:
        "https://i.imgur.com/xTPVTch_d.webp?maxwidth=520&shape=thumb&fidelity=high",
    },

    {
      urlImage:
        "https://i.imgur.com/rdHK81J_d.webp?maxwidth=520&shape=thumb&fidelity=high",
    },

    {
      urlImage:
        "https://i.imgur.com/jY0tJn6_d.webp?maxwidth=520&shape=thumb&fidelity=high",
    },
  ];

  return (
    <>
      <Menu />
      {/*inicio Categoria */}
      <div class="flex gap-x-2 justify-around pl-7 pr-7">
        <div class="w-40 center relative inline-block select-none whitespace-nowrap rounded-md bg-corPadrao py-2 px-1 align-baseline font-sans text-xs font-bold uppercase leading-none text-white">
          <div class="mt-px text-center">blue</div>
        </div>
        <div class="w-32 center relative inline-block select-none whitespace-nowrap rounded-md bg-corPadrao py-2 px-1 align-baseline font-sans text-xs font-bold uppercase leading-none text-white">
          <div class="mt-px text-center">red</div>
        </div>
        <div class="w-32 center relative inline-block select-none whitespace-nowrap rounded-md bg-corPadrao  py-2 px-1 align-baseline font-sans text-xs font-bold uppercase leading-none text-white">
          <div class="mt-px text-center">green</div>
        </div>
        <div class="w-32 center relative inline-block select-none whitespace-nowrap rounded-md bg-corPadrao  py-2 px-1 align-baseline font-sans text-xs font-bold uppercase leading-none text-white">
          <div class="mt-px text-center">amber</div>
        </div>
        <div class="w-32 center relative inline-block select-none whitespace-nowrap rounded-md bg-corPadrao  py-2 px-1 align-baseline font-sans text-xs font-bold uppercase leading-none text-white">
          <div class="mt-px text-center">pink</div>
        </div>
        <div class="w-32 center relative inline-block select-none whitespace-nowrap rounded-md bg-corPadrao  py-2 px-1 align-baseline font-sans text-xs font-bold uppercase leading-none text-white">
          <div class="mt-px text-center">indigo</div>
        </div>
        <div class="w-32 center relative inline-block select-none whitespace-nowrap rounded-md bg-corPadrao  py-2 px-1 align-baseline font-sans text-xs font-bold uppercase leading-none text-white">
          <div class="mt-px text-center">purple</div>
        </div>
        <div class="w-32 center relative inline-block select-none whitespace-nowrap rounded-md bg-corPadrao  py-2 px-1 align-baseline font-sans text-xs font-bold uppercase leading-none text-white">
          <div class="mt-px text-center">teal</div>
        </div>
      </div>
      {/* Fim categoria */}

      {/*inicio galeria  */}
      <section class="relative py-10 md:py-15 overflow-hidden">
        <div className="container">
            <h1 className="text-white font-bold text-4xl ml-12 mb-7">Explorar</h1>
        </div>
        <div className="relative container px-4 mx-auto">
          <div className="relative max-w-7xl mx-auto">
            <div className="flex flex-wrap -mx-4 -mb-8">
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-center items-center">
        <div className="cursor-pointer">
            <button>
                <img className="w-14 h-14" src="./src/assets/seta-baixoWhite.png" />
            </button>
        </div>
      </div>
      {/* fim galeria */}
       <Footer />  
    </>
  );
}

export default Home;
