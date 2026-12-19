import { useNavigate } from "react-router-dom";
import "./Projeto.css";
import financial from "./assets/Fianancial.png";
import M3d from "./assets/M3d.png";
import PPT from "./assets/PPT.png";
import AdN from "./assets/AdivinheN.png";
import IATexto from "./assets/IATexto.png";
import chatFilme from "./assets/chatFilme.png";
function Projetos() {
  const navigate = useNavigate();
  function abrirProjeto(linkProjeto) {
    if (linkProjeto) {
      window.open(linkProjeto, "_blank");
    } else {
      alert("Este projeto ainda não foi hospedado!");
    }
  }
  const projetos = [
    {
      id: 1,
      imagem: financial,
      nome: "Sistema de Controle Financeiro",
      objetivo:
        "Esse projeto foi desenvolvido com o intuito de ajudar os usuarios a controlar seus gastos financeiro.",
      tecnologias: [
        "Frontend: HTML5, CSS3, Chart.js, JavaScript. Backend: Flask(Python). Banco de Dados: MySQL",
      ],
      linkProjeto: "",
      linkGithub:
        "https://github.com/AmandaRamosOliveira/Sistema_De_Controle_Financeiro",
    },
    {
      id: 2,
      imagem: M3d,
      nome: "Marcela 3d Apparel",
      objetivo:
        "O site Marcela 3d Apparel é uma landingpage que tem o objetivo de aprensentar a loja ao cliente.",
      tecnologias: ["React, JavaScrip, Vite, Bootstrap, CSS3, React Icons."],
      linkProjeto: "https://marcela3dapparel.netlify.app/",
      linkGithub: "https://github.com/AmandaRamosOliveira/Marcela3dApparel",
    },
    {
      id: 3,
      imagem: chatFilme,
      nome: "ChatBot-Filmes",
      objetivo: "O ChatBot dá descrição de filmes.",
      tecnologias: ["HTML, Python, CSS"],
      linkProjeto: "",
      linkGithub: "https://github.com/AmandaRamosOliveira/ChatBot-Filmes",
    },
    {
      id: 4,
      imagem: IATexto,
      nome: "Analise de Sentimento",
      objetivo:
        "Este projeto utiliza Inteligência Artificial (IA) para analisar textos, interpretar seu conteúdo e fornecer resultados com base nas informações identificadas.",
      tecnologias: ["HTML, Python, CSS"],
      linkProjeto: "",
      linkGithub:
        "https://github.com/AmandaRamosOliveira/Analise_de_Sentimento_do_Texto_Usando_AI",
    },
    {
      id: 5,
      imagem: AdN,
      nome: "Jogo de Adivinhar-Numero",
      objetivo:
        "O jogador deve descobrir qual foi o número sorteado, utilizando as dicas fornecidas pelo sistema para chegar à resposta correta.",
      tecnologias: ["HTML, CSS, JavaScrip, Bootstrap"],
      linkProjeto: "https://joguinhoadivinhenumero.netlify.app/",
      linkGithub:
        "https://github.com/AmandaRamosOliveira/Jogo-Adivinhar-Numero",
    },
    {
      id: 6,
      imagem: PPT,
      nome: "Jogo Pedra, Papel, Tesoura",
      objetivo:
        "O jogador interage com a máquina em uma partida de Pedra, Papel e Tesoura, escolhendo uma das opções para competir e tentar vencer o computador.",
      tecnologias: ["HTML, CSS, JavaScript, Bootstrap"],
      linkProjeto: "https://jogopedrapapel.netlify.app/",
      linkGithub:
        "https://github.com/AmandaRamosOliveira/Jogo-Pedra-Papel-Tesoura",
    },
  ];
  return (
    <div className="Body-Projeto">
      <section className="Tela-Projeto">
        <h1>Projetos</h1>

        <div className="lista-projetos">
          {projetos.map((projeto) => (
            <div className="card-projeto" key={projeto.id}>
              <img src={projeto.imagem} alt={projeto.nome} />

              <h2>{projeto.nome}</h2>
              <p>{projeto.objetivo}</p>
              <h3>Tecnologias utilizadas:</h3>
              <ul>
                {projeto.tecnologias.map((tecnologia) => (
                  <li key={tecnologia}>{tecnologia}</li>
                ))}
              </ul>
              <div className="links-projeto">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    abrirProjeto(projeto.linkProjeto);
                  }}
                >
                  Ver projeto
                </a>
                <a href={projeto.linkGithub} target="_blank">
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => navigate("/")}>Voltar</button>
      </section>
    </div>
  );
}

export default Projetos;
