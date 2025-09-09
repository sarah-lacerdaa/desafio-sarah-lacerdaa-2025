class AbrigoAnimais {
  constructor() {
    this.animais = [
      {
        nome: "Rex",
        especie: "cão",
        brinquedos: ["RATO", "BOLA"]
      },
      {
        nome: "Mimi",
        especie: "gato",
        brinquedos: ["BOLA", "LASER"]
      },
      {
        nome: "Fofo",
        especie: "gato",
        brinquedos: ["BOLA", "RATO", "LASER"]
      },
      {
        nome: "Zero",
        especie: "gato",
        brinquedos: ["RATO", "BOLA"]
      },
      {
        nome: "Bola",
        especie: "cão",
        brinquedos: ["CAIXA", "NOVELO"]
      },
      {
        nome: "Bebe",
        especie: "cão",
        brinquedos: ["LASER", "RATO", "BOLA"]
      },
      {
        nome: "Loco",
        especie: "jabuti",
        brinquedos: ["SKATE", "RATO"]
      }
    ]
  
    this.nomesAnimalIgnoraOrdem = ["Loco"]
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const listaBrinquedosPessoa1 = brinquedosPessoa1.split(",")
    const listaBrinquedosPessoa2 = brinquedosPessoa2.split(",")
    const animaisConsiderados = ordemAnimais.split(",")

    let quantidadeAdotadoPessoa1 = 0
    let quantidadeAdotadoPessoa2 = 0
    const destinos = []
    let erro

    for (const nomeAnimalConsiderado of animaisConsiderados) {
      const animalAbrigo = this.animais.find(animal => animal.nome === nomeAnimalConsiderado)

      if (!animalAbrigo?.nome) {
        erro = "Animal inválido"
        break
      }

      let pessoa1Consegue = true

      // pessoa 1 encontrou?
      if (this.nomesAnimalIgnoraOrdem.includes(animalAbrigo.nome)) {
        for (const favorito of animalAbrigo.brinquedos) {
          const encontrouFavorito = listaBrinquedosPessoa1.some(brinquedoPessoa => brinquedoPessoa === favorito)
          if (!encontrouFavorito) {
            pessoa1Consegue = false
          }
        }
      } else {
        let indiceVerificacao = 0

        for (const favorito of animalAbrigo.brinquedos) {
          let encontrou = false

          while (indiceVerificacao < listaBrinquedosPessoa1.length) {
            if (listaBrinquedosPessoa1[indiceVerificacao] === favorito) {
              encontrou = true
              indiceVerificacao++
              break
            }

            indiceVerificacao++
          }

          if (!encontrou) {
            pessoa1Consegue = false
            break
          }
        }
      }

      let pessoa2Consegue = true

      // pessoa 2 encontrou?
      if (this.nomesAnimalIgnoraOrdem.includes(animalAbrigo.nome)) {
        for (const favorito of animalAbrigo.brinquedos) {
          const encontrouFavorito = listaBrinquedosPessoa2.some(brinquedoPessoa => brinquedoPessoa === favorito)
          if (!encontrouFavorito) {
            pessoa2Consegue = false
          }
        }
      } else {
        let indiceVerificacao = 0

        for (const favorito of animalAbrigo.brinquedos) {
          let encontrou = false

          while (indiceVerificacao < listaBrinquedosPessoa2.length) {
            if (listaBrinquedosPessoa2[indiceVerificacao] === favorito) {
              encontrou = true
              indiceVerificacao++
              break
            }

            indiceVerificacao++
          }

          if (!encontrou) {
            pessoa2Consegue = false
            break
          }
        }
      }

      let destino = "abrigo"

      if (pessoa1Consegue && pessoa2Consegue) {
        destino = "abrigo"
      } else if (pessoa1Consegue && quantidadeAdotadoPessoa1 < 3) {
        destino = 1
        quantidadeAdotadoPessoa1++
      } else if (pessoa2Consegue && quantidadeAdotadoPessoa2 < 3) {
        destino = 2
        quantidadeAdotadoPessoa2++
      } else {
        destino = "abrigo"
      }

      let identificacaoDestino = destino === "abrigo" ? destino : "pessoa " + destino
      destinos.push({ nome: animalAbrigo.nome, destino: identificacaoDestino })
    }

    if (erro) {
      return { erro }
    }

    const listaOrdenada = destinos.sort((a, b) => a.nome.localeCompare(b.nome))
    const lista = listaOrdenada.map(destino => destino.nome + " - " + destino.destino)

    return { lista }
  }
}

export { AbrigoAnimais as AbrigoAnimais };