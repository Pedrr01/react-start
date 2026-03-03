import "./Main.css"
import { useState } from "react"

function Main() {

    let palavras = ["Persistência -", "Evolução -", "Aprendizado -", "Determinação -", "Confiança"]

    const [mensagem, setMensagem] = useState(false)

    function exibir(){
        setMensagem(!mensagem)
    }
    
    return (
        <main className="main">

            <div className="palavras">
                {
                palavras.map((palavra) => {
                    return <p > {palavra} </p>
                })
            }
            </div>
            
            {mensagem && (
                <p className="mensagem">“Cada linha de código que você aprende hoje é um passo mais perto de transformar suas ideias em realidade!”</p>
            )}
            <button onClick={exibir}>{mensagem ? "ESCONDER" : "REVELAR"}</button>

        </main>
    )
}

export default Main