
const button = document.querySelector ("buttom")
button.addEventeListener ("click",receiveData)


async function receiveData() {

 const persons = await fetch("http://localhost:3333").then(response => response.json())

 console.log (persons)
}