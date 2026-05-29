import axios from "axios";
import { useState } from "react";

function BuscarCEP() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);
  const [erro, setErro] = useState(false);
  const [carregando, setCarregando] = useState(false);

  function buscarEndereco(evento) {
    evento.preventDefault();

    setErro(false);
    setEndereco(null);
    setCarregando(true);

    axios
      .get(`https://viacep.com.br/ws/${cep}/json/`)

      .then((resposta) => {
        if (resposta.data.erro) {
          setErro(true);
          return;
        }

        setEndereco(resposta.data);
      })

      .catch(() => {
        setErro(true);
      })

      .finally(() => {
        setCarregando(false);
      });
  }

  return (
    <div className="max-w-xl mx-auto bg-zinc-800 p-6 rounded-2xl border border-zinc-700">
      <h1 className="text-3xl font-bold mb-6 text-white">Buscar CEP</h1>

      <form onSubmit={buscarEndereco} className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Digitar CEP"
          value={cep}
          onChange={(evento) => setCep(evento.target.value)}
          className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="bg-cyan-500 hover:bg-cyan-400 transition px-5 py-3 rounded-lg font-semibold text-black"
        >
          Buscar
        </button>
      </form>

      {carregando && (
        <p className="text-center text-yellow-400">Carregando...</p>
      )}

      {erro && <p className="text-red-500">CEP não encontrado.</p>}

      {endereco && (
        <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-700 space-y-2 text-white">
          <p>
            <span className="font-semibold">Logradouro:</span>{" "}
            {endereco.logradouro}
          </p>

          <p>
            <span className="font-semibold">Bairro:</span> {endereco.bairro}
          </p>

          <p>
            <span className="font-semibold">Localidade:</span>{" "}
            {endereco.localidade}
          </p>
        </div>
      )}
    </div>
  );
}

export default BuscarCEP;
