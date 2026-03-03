import Header from "./components/header/Header"
import Main from "./components/main/Main"
import Projetos from "./components/projetos/Projetos"
import "./components/App.css";
import { useState } from "react"

function App(){
  const [projetos, setProjetos] = useState([
    {url: "https://github.com", caminhoDaImagem: "src/assets/facebook.png"},
    {url: "https://github.com", caminhoDaImagem: "src/assets/tesla.png"},
    {url: "https://github.com", caminhoDaImagem: "src/assets/vite.png"}
  ])

  return (
    <div className="conteudo_principal">
      <Header />
      <Main />
      <Projetos projetos={projetos} />
      <footer className="rodape">
        <p>Desenvolvido por @pedr_v1tr</p>
      </footer>
    </div>
  )
}

export default App