type Props = {
  a: number;
  b: number;
};

function desenharLado(valor: number) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "2px",
        width: "24px",
        height: "24px",
      }}
    >
      {Array.from({ length: 9 }).map((_, i) => {
        const posicoes: Record<number, number[]> = {
          0: [],
          1: [4],
          2: [0, 8],
          3: [0, 4, 8],
          4: [0, 2, 6, 8],
          5: [0, 2, 4, 6, 8],
          6: [0, 2, 3, 5, 6, 8],
        };

        const mostrar = posicoes[valor]?.includes(i);

        return (
          <div
            key={i}
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: mostrar ? "black" : "transparent",
              margin: "auto",
            }}
          />
        );
      })}
    </div>
  );
}

export default function Peca({ a, b }: Props) {
  return (
    <div
      style={{
        width: "60px",
        height: "100px",
        background: "white",
        border: "2px solid black",
        borderRadius: "8px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-evenly",
      }}
    >
      {desenharLado(a)}

      <div
        style={{
          width: "80%",
          borderTop: "2px solid black",
        }}
      />

      {desenharLado(b)}
    </div>
  );
}