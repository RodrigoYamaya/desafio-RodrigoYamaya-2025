import { AbrigoAnimais } from "./abrigo-animais";

describe("Abrigo de Animais - Regras Gerais", () => {
  test("Deve rejeitar animal inválido", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "CAIXA,RATO",
      "RATO,BOLA",
      "Lulu"
    );
    expect(resultado.erro).toBe("Animal inválido");
    expect(resultado.lista).toBeFalsy();
  });

  test("Deve encontrar pessoa para um animal", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA",
      "RATO,NOVELO",
      "Rex,Fofo"
    );
    expect(resultado.lista[0]).toBe("Rex - pessoa 1");
    expect(resultado.lista[1]).toBe("Fofo - abrigo");
  });

  test("Deve encontrar pessoa para um animal intercalando brinquedos", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "BOLA,LASER",
      "BOLA,NOVELO,RATO,LASER",
      "Mimi,Fofo,Rex,Bola"
    );

    expect(resultado.lista[0]).toBe("Mimi - abrigo");
    expect(resultado.lista[1]).toBe("Fofo - pessoa 2");
    expect(resultado.lista[2]).toBe("Rex - abrigo");
    expect(resultado.lista[3]).toBe("Bola - abrigo");
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test("Pessoa não pode adotar mais de 3 animais", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA,CAIXA,NOVELO,LASER,SKATE",
      "LASER",
      "Rex,Mimi,Fofo,Zero,Bola,Bebe,Loco"
    );

    const adotadosP1 = resultado.lista.filter((l) => l.includes("pessoa 1"));
    expect(adotadosP1.length).toBeLessThanOrEqual(3);
  });
});


describe("Abrigo de Animais - Casos Especiais", () => {
  test("Se ambas as pessoas podem adotar um gato, ele fica no abrigo", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "BOLA,RATO,LASER",
      "BOLA,RATO,LASER",
      "Fofo"
    );

    expect(resultado.lista[0]).toBe("Fofo - abrigo");
  });
  

  test("Loco só pode ser adotado se pessoa já tiver outro animal", () => {
    const resultado1 = new AbrigoAnimais().encontraPessoas("SKATE", "", "Loco");
    expect(resultado1.lista[0]).toBe("Loco - abrigo");

    const resultado2 = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA,SKATE",
      "",
      "Rex,Loco"
    );
    expect(resultado2.lista).toContain("Rex - pessoa 1");
    expect(resultado2.lista).toContain("Loco - pessoa 1");
  });
});
