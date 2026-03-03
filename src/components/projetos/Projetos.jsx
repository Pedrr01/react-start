import "./Projetos.css"

function Projetos(props){
    return(
        <section className="secao-de-projetos">
            <h1>Projetos</h1>
            <ul className="lista-de-projetos">

                {props.projetos.map((projeto) => {
                    return (
                        <li className="projetos">
                            <a href={projeto.url}>Link para o Github</a>
                            <img src={projeto.caminhoDaImagem} alt="Logo do projeto" />
                        </li>
                    )
                })}

            </ul>
        </section>
    )
}

export default Projetos