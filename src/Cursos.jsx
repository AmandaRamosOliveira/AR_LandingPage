import { useNavigate } from "react-router-dom";
import "./Curso.css";
import ML from "./assets/Amanda Ramos - Intro to Machine Learning.pdf";
import Ingles from "./assets/certificado - Inglês.pdf";
import BI from "./assets/Certificado de Conclusão - PowerBI.pdf";
import CD from "./assets/Certificado de Conclusão -Cultura Digital.pdf";
import ME from "./assets/Certificado de Conclusão -Microsoft Excel -Básico.pdf";
import InglesI from "./assets/Ingles.png";
import BII from "./assets/BI.png";
import MEI from "./assets/ME.png";
import MLI from "./assets/ML.png";
import CDI from "./assets/CD.png";
import wordC from "./assets/CertificadoWord.pdf"
import wordI from "./assets/word.png"
function Cursos() {
  const navigate = useNavigate();
  const cursos = [
    {
      id: 1,
      instituicao: "Wizard by Pearson",
      nome: "English language / Inglês",
      data: "jan. de 2019 - dez. de 2024",
      imagem: InglesI,
      certificado: Ingles,
    },
    {
      id: 2,
      instituicao: "Kaggle",
      nome: "Machine Learning - Curso Básico",
      data: "mai. de 2026 - mai. de 2026",
      imagem: MLI,
      certificado: ML,
    },
    {
      id: 3,
      instituicao: "Fundação Bradesco",
      nome: "Análise de Dados no Power BI",
      data: "jan. de 2026 - jan. de 2026",
      imagem: BII,
      certificado: BI,
    },
    {
      id: 4,
      instituicao: "Fundação Bradesco",
      nome: "Cultura Digital",
      data: "jan. de 2026 - jan. de 2026",
      imagem: CDI,
      certificado: CD,
    },
    {
      id: 5,
      instituicao: "Fundação Bradesco",
      nome: "Microsoft Excel - Básico",
      data: "jul. de 2026 - set. de 2026",
      imagem: MEI,
      certificado: ME,
    },
    {
      id: 6,
      instituicao: "Fundação Bradesco",
      nome: "Microsoft Word - Básico",
      data: "fev. de 2026 - mar. de 2026",
      imagem: wordI,
      certificado: wordC,
    },
  ];
  return (
    <div className="Body-Cursos">
      <div className="Tela-Cursos">
        <h1>Cursos e Qualificações</h1>
        <div className="Cursos">
          {cursos.map((curso) => (
            <div className="card-curso" key={curso.id}>
              <h2>{curso.instituicao}</h2>
              <h4>{curso.nome}</h4>
              <p>{curso.data}</p>
              <a
                href={curso.certificado}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={curso.imagem}
                  alt={`Certificado de ${curso.nome}`}
                  className="imagem-certificado"
                  loading="lazy"
                />
                <p className="texto-certificado">
                  Clique para visualizar o certificado
                </p>
              </a>
            </div>
          ))}
        </div>
        <div className="curso-but">
          <button onClick={() => navigate("/")}>Voltar</button>
        </div>
      </div>
    </div>
  );
}

export default Cursos;
