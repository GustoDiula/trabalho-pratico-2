const carros = [
    {
        nome: "Silverado",
        valor: "469.999,00",
        quantidade: 2,
        peso: 2.505,
        marca: "Chevrolet",
        ano: 2025,
        cor: "Preto",
        placa: 1080
    },
    {
        nome: "2500",
        valor: "569.990,00",
        quantidade: 3,
        peso: 3.448,
        marca: "Ram",
        ano: 2025,
        cor: "Prata",
        placa: 3979
    },
    {
        nome: "S10",
        valor: "240.113,00",
        quantidade: 5,
        peso: 2.000,
        marca: "Chevrolet",
        ano: 2024,
        cor: "Branco",
        placa: 2354
    },
    {
        nome: "Frontier",
        valor: "274.990,00",
        quantidade: 2,
        peso: 2.220,
        marca: "Nissan",
        ano: 2019,
        cor: "Prata",
        placa: 4577
    },
    {
        nome: "L200",
        valor: "300.000,00",
        quantidade: 3,
        peso: 2.042,
        marca: "Mitsubishi",
        ano: 2026,
        cor: "Preto",
        placa: 7965
    },
    {
        nome: "Titano",
        valor: "219.990,00",
        quantidade: 2,
        peso: 2.039,
        marca: "Fiat",
        ano: 2024,
        cor: "Vermelha",
        placa: 8764
    },
    {
        nome: "Hilux",
        valor: "282.390,00",
        quantidade: 1,
        peso: 1.995,
        marca: "Toyota",
        ano: 2015,
        cor: "Branca",
        placa: 3664
    },
    {
        nome: "Ranger",
        valor: "242.600,00",
        quantidade: 1,
        peso: 2.069,
        marca: "Ford",
        ano: 2026,
        cor: "Vermelha",
        placa: 3465
    },
    {
        nome: "Amarok",
        valor: "115.990,00",
        quantidade: 3,
        peso: 1.901,
        marca: "Volkswagen",
        ano: 2018,
        cor: "Branca",
        placa: 8098
    },
    {
        nome: "Rampage",
        valor: "199.990,00",
        quantidade: 2,
        peso: 1.917,
        marca: "Ram",
        ano: 2023,
        cor: "Azul",
        placa: 2685
    },
    {
        nome: "F-250",
        valor: "209.990,00",
        quantidade: 1,
        peso: 2.825,
        marca: "Ford",
        ano: 2011,
        cor: "Preto",
        placa: 2645
    }
]

// CRIAR JSON
const fs = require("fs")

const carrosJSON = JSON.stringify(carros, null, 2)

console.log(carrosJSON)

// CRIAR ARQUIVO JSON
fs.writeFileSync("carros.json", carrosJSON)

// LER ARQUIVO JSON
const carrosArquivo = require("./carros.json")

// MOSTRAR DADOS
console.log("\n=== LISTA DE CAMINHONETES ===\n")

carrosArquivo.forEach((carro) => {

    console.log(
        "Nome: " + carro.nome + "\n" +
        "Marca: " + carro.marca + "\n" +
        "Valor: R$ " + carro.valor + "\n" +
        "Peso: " + carro.peso + " toneladas\n" +
        "Ano: " + carro.ano + "\n" +
        "Cor: " + carro.cor + "\n" +
        "Quantidade: " + carro.quantidade + "\n" +
        "Placa: " + carro.placa + "\n" +
        "--------------------------------------"
    )

})

// FUNÇÃO PARA ADICIONAR CARRO
function AdicionaCarros(nome, marca, valor, peso, ano, cor, quantidade, placa) {

    carros.push({
        nome: nome,
        marca: marca,
        valor: valor,
        peso: peso,
        ano: ano,
        cor: cor,
        quantidade: quantidade,
        placa: placa
    })

    console.log("\nNovo carro adicionado!\n")
}

// ADICIONAR NOVO CARRO
AdicionaCarros(
    "Titan",
    "Nissan",
    "350.000,00",
    2.400,
    2025,
    "Cinza",
    2,
    5555
)

// MOSTRAR NOMES
console.log("\n=== CARROS CADASTRADOS ===\n")

carros.forEach((carro) => {

    console.log(carro.nome + " - " + carro.marca)

})

// DESCONTO
console.log("\n=== CARROS COM DESCONTO DE 10% ===\n")

const carrosComDesconto = []

carros.forEach((carro) => {

    let preco = Number(
        carro.valor
        .replace(".", "")
        .replace(",", ".")
    )

    let novoPreco = preco * 0.90

    carrosComDesconto.push({
        nome: carro.nome,
        marca: carro.marca,
        valorOriginal: carro.valor,
        valorComDesconto: "R$ " + novoPreco.toFixed(2)
    })

})

// MOSTRAR DESCONTO
carrosComDesconto.forEach((carro) => {

    console.log(
        "Nome: " + carro.nome + "\n" +
        "Marca: " + carro.marca + "\n" +
        "Valor Original: R$ " + carro.valorOriginal + "\n" +
        "Valor com Desconto: " + carro.valorComDesconto + "\n" +
        "--------------------------------------"
    )

})

// BUSCAR CARRO
console.log("\n=== BUSCANDO CAMINHONETE ===\n")

const nomeCarro = "Frontier"

const encontrado = carros.find((carro) => {
    return carro.nome === nomeCarro
})

if (encontrado) {

    console.log(
        "CARRO ENCONTRADO!\n\n" +
        "Nome: " + encontrado.nome + "\n" +
        "Marca: " + encontrado.marca + "\n" +
        "Valor: R$ " + encontrado.valor + "\n" +
        "Peso: " + encontrado.peso + " toneladas\n" +
        "Ano: " + encontrado.ano + "\n" +
        "Cor: " + encontrado.cor + "\n" +
        "Quantidade: " + encontrado.quantidade + "\n" +
        "Placa: " + encontrado.placa + "\n"
    )

} else {

    console.log("CARRO NÃO ENCONTRADO!")

}
