import { useNavigate } from "react-router-dom";
import "./Formacao.css";
import { PiGraduationCapBold } from "react-icons/pi";
import { FaCheckCircle } from "react-icons/fa";
import { MdOutlineDateRange } from "react-icons/md";
function Formacao() {
  const navigate = useNavigate();
  return (
    <div className="Body-Formacao">
      <div className="Tela-Formacao">
        <h1>Formação</h1>
        <div className="Formacao-info">
          <div className="info-partP">
            <div className="info-header">
              <h3>
                <PiGraduationCapBold />
                Ensino Superior
              </h3>

              <h6>
                Concluído <FaCheckCircle />
              </h6>
            </div>

            <p>Formação Acadêmica</p>
          </div>
          <div className="info-partS">
            <h3>Tecnologia em Análise e Desenvolvimento de Sistemas</h3>
            <p>UniProjeção</p>
            <h6>
              {" "}
              <MdOutlineDateRange />
              Graduação concluída em 2026
            </h6>
          </div>
          <h3>Principais conhecimentos</h3>
          <div className="info-partT">
            <p>Desenvolvimento Web</p>
            <p>Banco de dados</p>
            <p>Lógica de Programação</p>
            <p>Análise e Modelagem de Sistemas</p>
          </div>
        </div>
        <div className="formacao-But">
          <button onClick={() => navigate("/")}>Voltar</button>
        </div>
      </div>
    </div>
  );
}

export default Formacao;
