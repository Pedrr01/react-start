import './Header.css'

function Header(){
    let links = [
        {nome: "Instagram", url: "https://www.instagram.com/pedr_v1tr/"},
        {nome: "Youtube", url: "https://www.youtube.com/@andrenomaderaiz"},
        {nome: "Linkedin", url: "https://www.linkedin.com/in/pedro-alves-272416282/"}
    ]
    return (
        <header className="header">
                <h1>ReactPro</h1>
                <ul className='links'>
                    {links.map((link) => {
                        return <li><a href={link.url}>{link.nome}</a></li>
                    })}
                </ul>
        </header>
    )
}

export default Header