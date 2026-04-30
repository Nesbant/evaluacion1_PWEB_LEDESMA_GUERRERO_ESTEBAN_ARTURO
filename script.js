const btnLanzar = document.getElementById("btn-pregunta-2");
const containerDados = document.getElementById("card-ash");
const containerSuma = document.getElementById("card-min")
btnLanzar.addEventListener("click", () => {
    let valorDado1 = Math.floor(Math.random() * 6) + 1;
    let valorDado2 = Math.floor(Math.random() * 6) + 1;
    let sumaDados = valorDado1 + valorDado2;
    let img1 = document.createElement("img");
    let img2 = document.createElement("img");
    img1.src = "imagenes/dados/" + valorDado1 +".jpg";
    img2.src = "imagenes/dados/" + valorDado2 +".jpg";
    let div = document.createElement("div");
    div.classList.add("content-dados");
    img1.classList.add("image-dados");
    img2.classList.add("image-dados");
    div.appendChild(img1);
    div.appendChild(img2);
    containerDados.innerHTML = "";
    containerSuma.innerHTML = "";
    containerSuma.classList.add("container-blanco")
    containerDados.appendChild(div)
    let imgSuma = document.createElement("img");
    imgSuma.classList.add("pokemon-image")
    if(sumaDados >= 10) {
      imgSuma.src = "imagenes/pokemones/" + "0" + sumaDados + ".png";

    } else {
     imgSuma.src = "imagenes/pokemones/" + "00" + sumaDados + ".png";

    }
    let containerImagenes = document.createElement("div");
    containerImagenes.classList.add("container-imagenes")
    let containerPokemon = document.createElement("div");
    containerPokemon.classList.add("container-pokemon")
    containerPokemon.appendChild(imgSuma);
    containerImagenes.appendChild(containerPokemon);
    let containerEstrellas = document.createElement("div");
    containerEstrellas.classList.add("container-estrellas")
    for(let i = 0; i <= sumaDados; i++) {
        let imgEstrella = document.createElement("img");
        imgEstrella.src = "imagenes/estrella.jpg"
        imgEstrella.classList.add("img-estrella");
        containerEstrellas.appendChild(imgEstrella)
    }
   containerImagenes.appendChild(containerEstrellas)
   containerSuma.appendChild(containerImagenes);

})