import { useNavigate } from "react-router-dom";
import "./Contato.css";
import { MdWhatsapp } from "react-icons/md";
import { MdOutlineMailOutline } from "react-icons/md";
import { BsLinkedin } from "react-icons/bs";
import { BsGithub } from "react-icons/bs";
import { BsInstagram } from "react-icons/bs";

function Contato() {
  const navigate = useNavigate();
  return (
    <div className="Body-Contato">
      <div className="Tela-Contato">
        <h1>Contato</h1>
        <div className="Dados-Contato">
          <a
            href="https://wa.me/5561998747062"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MdWhatsapp />
            WhatsApp
          </a>
          <a href="mailto:amanda2377ramos@gmail.com">
            <MdOutlineMailOutline />
            E-mail
          </a>
          <a
            href="https://www.linkedin.com/in/amanda-ramos-oliveira-56814322b/"
            target="_blank"
          >
            <BsLinkedin />
            Linkedin
          </a>
          <a href="https://github.com/AmandaRamosOliveira" target="_blank">
            <BsGithub />
            GitHub
          </a>
          <a
            href="https://www.instagram.com/amanda_ramos_oliveira/"
            target="_blank"
          >
            <BsInstagram />
            Instagram
          </a>
        </div>

        <button onClick={() => navigate("/")}>Voltar</button>
      </div>
    </div>
  );
}

export default Contato;
