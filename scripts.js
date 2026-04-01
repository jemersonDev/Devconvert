const convertButton = document.querySelector(".convert-button")
const currencySelectTo = document.querySelector(".currency-select") // Select de baixo
const currencySelectFrom = document.querySelector(".currency-select-from") // Select de cima

function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")

    const dolarToday = 5.2
    const euroToday = 6.2
    const libraToday = 6.58
    const bitcoinToday = 350000.00

    // 1. FORMATAR QUEM ESTÁ EM CIMA (Moeda de Origem)
    if (currencySelectFrom.value == "real") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(inputCurrencyValue)
    } else if (currencySelectFrom.value == "dolar") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(inputCurrencyValue)
    } else if (currencySelectFrom.value == "euro") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(inputCurrencyValue)
    }

    // 2. LÓGICA DE CONVERSÃO (Onde a mágica acontece)
    
    // Se o DESTINO (baixo) for Dólar
    if (currencySelectTo.value == "dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(inputCurrencyValue / dolarToday)
    }

    // Se o DESTINO (baixo) for Euro
    if (currencySelectTo.value == "euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(inputCurrencyValue / euroToday)
    }

    // SE O DESTINO (baixo) FOR REAL (A parte que você queria!)
    if (currencySelectTo.value == "real") {
        let valorFinal = 0
        if (currencySelectFrom.value == "dolar") valorFinal = inputCurrencyValue * dolarToday
        if (currencySelectFrom.value == "euro") valorFinal = inputCurrencyValue * euroToday
        if (currencySelectFrom.value == "libra") valorFinal = inputCurrencyValue * libraToday
        
        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(valorFinal)
    }
}

function changeCurrency() {
    const currencyName = document.getElementById('currency-name')
    const currencyImage = document.querySelector('.currency-img')

    // Troca o nome e imagem de BAIXO
    if (currencySelectTo.value == 'dolar') {
        currencyName.innerHTML = 'Dólar americano'
        currencyImage.src = './assets/dolar.png'
    } else if (currencySelectTo.value == 'euro') {
        currencyName.innerHTML = 'Euro'
        currencyImage.src = './assets/euro.png'
    } else if (currencySelectTo.value == 'real') {
        currencyName.innerHTML = 'Real Brasileiro'
        currencyImage.src = './assets/real.png'
    }

    convertValues()
}

currencySelectTo.addEventListener('change', changeCurrency)
currencySelectFrom.addEventListener('change', convertValues)
convertButton.addEventListener("click", convertValues)

// 1. Inicializa o Fundo Animado

window.addEventListener('DOMContentLoaded', () => {

    VANTA.NET({

        el: "#vanta-canvas",

        mouseControls: true,

        touchControls: true,

        gyroControls: false,

        minHeight: 200.00,

        minWidth: 200.00,

        scale: 1.00,

        scaleMobile: 1.00,

        color: 0x3fcf8,          // Cor da rede

        backgroundColor: 0x0f172a, // Cor do fundo

        points: 12.00,

        maxDistance: 22.00,

        spacing: 16.00

    });

});

