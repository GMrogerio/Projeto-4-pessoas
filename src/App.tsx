import { useState } from "react";
import Peca from "./Peca";

function App() {
  function gerarDomino() {
    const pecas: string[] = [];
  
    for (let a = 0; a <= 6; a++) {
      for (let b = a; b <= 6; b++) {
        pecas.push(`${a}|${b}`);
      }
    }
  
    return pecas;
  }
  
  function embaralhar(lista: string[]) {
    return [...lista].sort(() => Math.random() - 0.5);
  }
  
  const dominoCompleto = embaralhar(gerarDomino());
  
  const [jogadores, setJogadores] = useState([
    {
      nome: "Jogador 1",
      mao: dominoCompleto.slice(0, 7),
    },
    {
      nome: "Jogador 2",
      mao: dominoCompleto.slice(7, 14),
    },
    {
      nome: "Jogador 3",
      mao: dominoCompleto.slice(14, 21),
    },
    {
      nome: "Jogador 4",
      mao: dominoCompleto.slice(21, 28),
    },
  ]);

  const [mesa, setMesa] = useState<string[]>([]);

  const [jogadorAtual, setJogadorAtual] = useState(1);

  const jogador = jogadores[jogadorAtual - 1];

function jogarPeca(peca: string) {
  if (!podeJogar(peca)) {
    alert("Jogada inválida!");
    return;
  }

  setMesa([...mesa, peca]);

  const novosJogadores = [...jogadores];

  novosJogadores[jogadorAtual - 1].mao =
    novosJogadores[jogadorAtual - 1].mao.filter(
      (p) => p !== peca
    );

  setJogadores(novosJogadores);
  if (novosJogadores[jogadorAtual - 1].mao.length === 0) {
    alert(
      `${novosJogadores[jogadorAtual - 1].nome} venceu!`
    );
    return;
  }
  setJogadorAtual(
    jogadorAtual === 4 ? 1 : jogadorAtual + 1
  );
}

  function podeJogar(peca: string) {
    if (mesa.length === 0) {
      return true;
    }
  
    const [a, b] = peca.split("|").map(Number);
  
    const primeiraPeca = mesa[0];
    const ultimaPeca = mesa[mesa.length - 1];
  
    const esquerda = Number(primeiraPeca.split("|")[0]);
    const direita = Number(ultimaPeca.split("|")[1]);
  
    return (
      a === esquerda ||
      b === esquerda ||
      a === direita ||
      b === direita
    );
  }
  const pontaEsquerda =
  mesa.length > 0
    ? mesa[0].split("|")[0]
    : "-";

const pontaDireita =
  mesa.length > 0
    ? mesa[mesa.length - 1].split("|")[1]
    : "-";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f6b2f",
        padding: "20px",
      }}
    >
      <h1 style={{ color: "white" }}>🎲 Dominó Online</h1>
      
      <div
  style={{
    color: "white",
    marginBottom: "20px",
  }}
>
  {jogadores.map((j, index) => (
    <div key={index}>
      {j.nome}: {j.mao.length} peças
    </div>
  ))}
</div>
      <h2 style={{ color: "white" }}>
  Vez do Jogador {jogadorAtual}
</h2>

      <p style={{ color: "white" }}>
  Ponta esquerda: {pontaEsquerda}
</p>

<p style={{ color: "white" }}>
  Ponta direita: {pontaDireita}
</p>

      <div
        style={{
          background: "#157a38",
          minHeight: "300px",
          borderRadius: "12px",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ color: "white" }}>Mesa</h2>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {mesa.map((peca) => {
  const [a, b] = peca.split("|").map(Number);

  return (
    <Peca
      key={peca}
      a={a}
      b={b}
    />
  );
})}
        </div>
      </div>

      <h2 style={{ color: "white" }}>
  Peças de {jogador.nome}
</h2>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
      {jogador.mao.map((peca) => (
          <button
          key={peca}
          onClick={() => jogarPeca(peca)}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          {(() => {
            const [a, b] = peca.split("|").map(Number);
        
            return <Peca a={a} b={b} />;
          })()}
        </button>
        ))}
      </div>
    </div>
  );
}

export default App;