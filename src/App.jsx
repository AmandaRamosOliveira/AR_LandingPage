import "./App.css";
import { useNavigate, Routes, Route } from "react-router-dom";
import Curriculo from "./assets/Resume.pdf";
import Foto from "./assets/Amanda.png";
import Contato from "./Contato";
import Sobre from "./Sobre";
import Competencias from "./Competencias";
import Projetos from "./Projetos";
import Formacao from "./Formacao";
import Cursos from "./Cursos";
import {
  IoPersonCircleOutline,
  IoCodeSlash,
  IoBookOutline,
} from "react-icons/io5";

import { LuBrain } from "react-icons/lu";
import { FaGraduationCap } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";

function Home() {
  console.log(
    "Largura do cartão:",
    document.querySelector(".info-App")?.getBoundingClientRect().width,
  );

  console.log(
    "Flex direction:",
    getComputedStyle(document.querySelector(".home-layout")).flexDirection,
  );
  setTimeout(() => {
    const layout = document.querySelector(".home-layout");
    const card = document.querySelector(".info-App");

    alert(
      "Flex: " +
        getComputedStyle(layout).flexDirection +
        "\nLargura do cartão: " +
        card.getBoundingClientRect().width,
    );
  }, 1000);
  const navigate = useNavigate();
  return (
    <div id="App-body">
      <div
        style={{
          position: "fixed",
          top: 10,
          left: 10,
          zIndex: 999999,
          background: "red",
          color: "white",
          padding: 10,
        }}
      >
        TESTE MOBILE
      </div>
      <main className="home-layout">
        <section className="apresentacao">
          <span className="subtitulo">PORTFÓLIO PROFISSIONAL</span>

          <h1>
            Olá, eu sou <span>Amanda!</span>
          </h1>

          <h2>Bem-vindo ao meu portfólio.</h2>

          <p>
            Este espaço reúne minha trajetória acadêmica, competências, projetos
            e conhecimentos. Explore as seções e conheça um pouco mais sobre meu
            desenvolvimento profissional.
          </p>

          <div className="texto-destaque">
            <span>↓</span> Explore meu portfólio
          </div>
        </section>

        <section className="info-App">
          <img src={Foto} alt="Foto da Amanda Ramos" className="foto-perfil" />

          <h1>Amanda Ramos</h1>

          <div className="App-botoes">
            <button onClick={() => navigate("/sobre")}>
              <IoPersonCircleOutline />
              Sobre mim
            </button>

            <button onClick={() => navigate("/competencia")}>
              <LuBrain />
              Competências
            </button>

            <button onClick={() => navigate("/projetos")}>
              <IoCodeSlash />
              Projetos
            </button>

            <button onClick={() => navigate("/Formacao")}>
              <FaGraduationCap />
              Formação
            </button>

            <button onClick={() => navigate("/Cursos")}>
              <IoBookOutline />
              Cursos
            </button>

            <button onClick={() => navigate("/contato")}>
              <HiOutlineMail />
              Contato
            </button>
          </div>

          <div className="curriculo">
            <a href={Curriculo} target="_blank" rel="noreferrer">
              Ver currículo
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/competencia" element={<Competencias />} />
      <Route path="/projetos" element={<Projetos />} />
      <Route path="Formacao" element={<Formacao />} />
      <Route path="Cursos" element={<Cursos />} />
    </Routes>
  );
}

export default App;
