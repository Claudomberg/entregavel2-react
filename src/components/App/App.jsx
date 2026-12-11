import Button from "../Button/Button";
import Badge from "../Badge/Badge";
import Input from "../Input/Input";
import Card from "../Card/Card";
import Alert from "../Alert/Alert";

function App() {
  return (
    <main className="p-5">

      <h1 className="text-2xl font-bold mb-5">
        Biblioteca de Componentes
      </h1>

      <section className="mb-5">
        <h2 className="font-bold mb-2">Botões</h2>

        <div className="flex gap-2">
          <Button variant="primary">Salvar</Button>
          <Button variant="danger">Excluir</Button>
        </div>
      </section>

      <section className="mb-5">
        <h2 className="font-bold mb-2">Badges</h2>

        <div className="flex gap-2">
          <Badge variant="success">Ativo</Badge>
          <Badge variant="error">Inativo</Badge>
        </div>
      </section>

      <section className="mb-5">
        <h2 className="font-bold mb-2">Inputs</h2>

        <div className="flex flex-col gap-2">
          <Input placeholder="Digite seu nome" />
          <Input type="email" placeholder="Digite seu e-mail" />
        </div>
      </section>

      <section className="mb-5">
        <h2 className="font-bold mb-2">Cards</h2>

        <Card
          titulo="React"
          descricao="Biblioteca para criação de interfaces."
        />
      </section>

      <section className="mb-5">
        <h2 className="font-bold mb-2">Alertas</h2>

        <div className="flex flex-col gap-2">
          <Alert variant="success">
            Operação realizada com sucesso!
          </Alert>

          <Alert variant="error">
            Ocorreu um erro.
          </Alert>

          <Alert variant="warning">
            Verifique as informações.
          </Alert>
        </div>
      </section>

    </main>
  );
}

export default App;