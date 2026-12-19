import { useNavigate } from "react-router-dom";
import "./Competencia.css"

function Competencias() {
  const navigate = useNavigate();

  return (
    <div className="Pagina-Comp">
      <div className="Tela-Comp">
        <h1>Competências</h1>
        <h3>Técnicas</h3>
        <p>React, JavaScript, HTML, CSS, Python, Java, Flask, MySQL, Git, GitHub, Bootstrap</p>
        <h3>Interpessoais</h3>
        <p>Organizada, Dedicada, trabalho em equipe, empatia, comunicação e resolução de problemas.</p>
        <h3>Idiomas</h3>
        <p>Português</p>
        <p>Inglês</p>
        <div className="Competencia-But">
          <button onClick={() => navigate("/")}>Voltar</button>
        </div>

      </div>
    </div>
  );
}

export default Competencias;
