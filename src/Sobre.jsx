import { useNavigate } from "react-router-dom";
import "./Sobre.css";
import { FaUserGraduate } from "react-icons/fa";
import { FaRegLightbulb } from "react-icons/fa";
import { GoPeople } from "react-icons/go";
import { TbTargetArrow } from "react-icons/tb";
function Sobre() {
  const navigate = useNavigate();
  return (
    <div className="Body-Sobre">
      <div className="Tela-Sobre">
        <div className="Cont-Sobre">
          <h1>Olá, sou Amanda!</h1>
          <h4>Tecnologia, aprendizado e desenvolvimento profissional.</h4>
          <p>
            Conheça um pouco da minha trajetória, dos meus interesses e dos meus
            objetivos.
          </p>
        </div>
        <div className="secao-sobre">
          <div>
            <h4>
              <FaUserGraduate />
              Formação
            </h4>
            <p>Tecnologia em Análise e Desenvolvimento de Sistemas</p>
          </div>
          <div>
            <h4>
              <FaRegLightbulb />
              Interesses
            </h4>
            <p>Tecnologia e inovação</p>
          </div>
          <div>
            <h4>
              <GoPeople />
              Habilidades
            </h4>
            <p>Comunicação e organização</p>
          </div>
          <div>
            <h4>
              <TbTargetArrow />
              Objetivos
            </h4>
            <p>Crescimento profissional</p>
          </div>
        </div>
        <div className="Texto-sobre">
          <h4>Minha trajetória</h4>
          <p>
            Minha jornada na tecnologia começou durante a graduação em
            Tecnologia em Análise e Desenvolvimento de Sistemas, onde tive a
            oportunidade de conhecer diferentes áreas da programação e
            desenvolver projetos práticos. Ao longo dessa trajetória, trabalhei
            com tecnologias como HTML, CSS, JavaScript, React, Python, Java e
            MySQL, além de explorar áreas como análise de dados e inteligência
            artificial.
          </p>
          <h4>Um pouco sobre mim</h4>
          <p>
            Sou uma pessoa curiosa, dedicada e que gosta de descobrir coisas
            novas. Acredito que sempre existe algo a aprender e procuro
            aproveitar cada experiência como uma oportunidade de crescimento.
            <br /> Gosto de organização, de ajudar pessoas e de encontrar
            soluções para situações do dia a dia. Também tenho interesse por
            idiomas, música e tecnologia, áreas que me permitem desenvolver
            diferentes habilidades e conhecer novas possibilidades.
            <br /> Valorizo as pequenas conquistas, os desafios que me ensinam
            algo novo e as oportunidades de sair da minha zona de conforto. Sou
            alguém que está sempre em construção, buscando evoluir não apenas
            profissionalmente, mas também como pessoa.
          </p>
        </div>

        <div className="Botao">
          <button onClick={() => navigate("/")}>Voltar</button>
        </div>
      </div>
    </div>
  );
}

export default Sobre;
