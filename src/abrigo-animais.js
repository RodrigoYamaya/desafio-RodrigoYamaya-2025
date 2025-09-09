const animais = {
    Rex: { tipo: "cão", favoritos: ["RATO", "BOLA"] },
    Mimi: { tipo: "gato", favoritos: ["BOLA", "LASER"] },
    Fofo: { tipo: "gato", favoritos: ["BOLA", "RATO", "LASER"] },
    Zero: { tipo: "gato", favoritos: ["RATO", "BOLA"] },
    Bola: { tipo: "cão", favoritos: ["CAIXA", "NOVELO"] },
    Bebe: { tipo: "cão", favoritos: ["LASER", "RATO", "BOLA"] },
    Loco: { tipo: "jabuti", favoritos: ["SKATE", "RATO"] },
};

function validarEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const nomesValidos = Object.keys(animais);

    const listaAnimais = ordemAnimais.split(",").map((a) => a.trim());
    const duplicados = new Set();

    for (let nome of listaAnimais) {
        if (!nomesValidos.includes(nome)) return { erro: "Animal inválido" };
        if (duplicados.has(nome))
            return { erro: "Animal selecionado mais de uma vez" };
        duplicados.add(nome);
    }

    const todosBrinquedos = new Set(
        Object.values(animais).flatMap((a) =>
            a.favoritos.map((b) => b.trim().toUpperCase())
        )
    );

    const validarLista = (lista) => {
        const vistos = new Set();
        for (let b of lista.map((a) => a.trim().toUpperCase())) {
            if (!todosBrinquedos.has(b)) {
                return { erro: "Brinquedo inválido" };
            }
            if (vistos.has(b)) {
                return { erro: "Brinquedo selecionado mais de uma vez" };
            }
            vistos.add(b);
        }
        return null;
    };

    const listaBrinquedos1 = brinquedosPessoa1
        .split(",")
        .map((a) => a.trim().toUpperCase())
        .filter((b) => b.length > 0);
    const listaBrinquedos2 = brinquedosPessoa2
        .split(",")
        .map((a) => a.trim().toUpperCase())
        .filter((b) => b.length > 0);

    let check1 = validarLista(listaBrinquedos1);
    let check2 = validarLista(listaBrinquedos2);
    if (check1) return check1;
    if (check2) return check2;

    return null;
}

function podeAdotar(possuiBrinquedos, animal, adotadosDaPessoa) {
    const brinquedosPreferidosAnimal  = animais[animal].favoritos.map((f) => f.trim().toUpperCase());
    const lista = possuiBrinquedos
        .split(",")
        .map((b) => b.trim().toUpperCase())
        .filter((b) => b.length > 0);

    if (animal === "Loco") {
        return (
            brinquedosPreferidosAnimal.some((f) => lista.includes(f)) && adotadosDaPessoa.length > 0
        );
    }

    let indiceFavorito = 0;

    for (let brinquedo of lista) {
        if (
            indiceFavorito < brinquedosPreferidosAnimal.length &&
            brinquedo === brinquedosPreferidosAnimal[indiceFavorito]
        ) {
            indiceFavorito++;
        }
    }

    return indiceFavorito === brinquedosPreferidosAnimal.length;
}

class AbrigoAnimais {
    encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
        const erroValidacao = validarEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);
        if (erroValidacao) return erroValidacao; 

        const listaAnimais = ordemAnimais.split(",").map((nomeAnimal) => nomeAnimal.trim());
        const animaisAdotadosPessoa1 = [];
        const animaisAdotadosPessoa2 = [];
        const resultado = [];

        for (let animal of listaAnimais) {
            let destinatario = "abrigo";
            const tipoAnimal = animais[animal].tipo;

            const pessoa1PodeAdotar =
                animaisAdotadosPessoa1.length < 3 &&
                podeAdotar(brinquedosPessoa1, animal, animaisAdotadosPessoa1);
                
            const pessoa2PodeAdotar =
                animaisAdotadosPessoa2.length < 3 &&
                podeAdotar(brinquedosPessoa2, animal, animaisAdotadosPessoa2);

            if (tipoAnimal === "gato") {
                if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
                    destinatario = "abrigo";
                } else if (pessoa1PodeAdotar) {
                    destinatario = "pessoa 1";
                    animaisAdotadosPessoa1.push(animal);
                } else if (pessoa2PodeAdotar) {
                    destinatario = "pessoa 2";
                    animaisAdotadosPessoa2.push(animal);
                }
            } else {
                if (pessoa1PodeAdotar) {
                    destinatario = "pessoa 1";
                    animaisAdotadosPessoa1.push(animal);
                } else if (pessoa2PodeAdotar) {
                    destinatario = "pessoa 2";
                    animaisAdotadosPessoa2.push(animal);
                }
            }

            resultado.push(`${animal} - ${destinatario}`);
        }

        return {
            lista: resultado,
            erro: false,
        };
    }
}

export { AbrigoAnimais as AbrigoAnimais };
