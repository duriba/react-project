import "./style.css";
// import Lixeira from './Assents/lixeira.png';

function Home() {
  return (
    <div className="container">
      <form>
        <h1>CADASTRO DE USUARIO</h1>
        <input placeholder="NOME" name="nome" type="text" />
        <input placeholder="SENHA" name="senha" type="password" />
        <input placeholder="EMAIL" name="email" type="email" />
        <a>
          <button className="botao1" type="button">
            entrar
          </button>
        </a>
        {/* (o A e para linkar sites ao clicar diferntes botoes uma porta.) */}
        <a>
          <button className="botao2" type="button">
            cadastrar
          </button>
        </a>
      </form>
    </div>
  );
}

export default Home;
