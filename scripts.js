const start = document.getElementById("start")
const stopTime = document.getElementById("stop")
const setTime = document.getElementById("set-time")
const reset = document.getElementById("reset")
const timer = document.getElementById("timer")

const setOne = document.getElementById("set-one")
const setTwo = document.getElementById("set-two")
const setThree = document.getElementById("set-three")

let cron
let time = 0

let sets = []

//função principal
function cronometer(action) {
    if (action === "start") {
        clearInterval(cron)
        cron = setInterval(() => {
            time++
            showTime()
        }, 1000)
    } else if (action === "stop") {
        clearInterval(cron)
    } else if (action === "set-time") {
        let formated = formatTime(time) //formata o tempo atual

        if (sets.length === 3) { // se já tiver 3 tempos, remove o mais antigo
            sets.shift()
        }

        sets.push(formated) // adiciona novo tempo

        console.log(sets)

        showSets() //mostra na tela

    } else if (action === "reset") {
        clearInterval(cron)
        time = 0
        sets =[]
        showTime()
        clearSets()
    }
}

//atualiza o cronômetro principal
function showTime() {
    timer.innerText = "Tempo " + formatTime(time)
}

// converte segundos em hh:mm:ss
function formatTime(t) {
    let hours = Math.floor(t / 3600)
    let minutes = Math.floor((t % 3600) / 60)
    let seconds = t % 60
    
    hours = hours < 10 ? "0" + hours : hours
    minutes = minutes < 10 ? "0" + minutes : minutes
    seconds = seconds < 10 ? "0" + seconds : seconds

    return `${hours}:${minutes}:${seconds}`
}

//mostra os tempos salvos
function showSets() {
    clearSets()
    if (sets[0]) setOne.innerText = `Time 1: ${sets[0]}`
    if (sets[1]) setTwo.innerText = `Time 2: ${sets[1]}`
    if (sets[2]) setThree.innerText = `Time 3: ${sets[2]}`
}

function clearSets() {
    setOne.innerText  = ""
    setTwo.innerText  = ""
    setThree.innerText  = ""
}



start.addEventListener("click", () => cronometer("start"))
stopTime.addEventListener("click", () => cronometer("stop"))
setTime.addEventListener("click", () => cronometer("set-time"))
reset.addEventListener("click", () => cronometer("reset"))