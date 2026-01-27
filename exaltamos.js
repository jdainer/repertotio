document.addEventListener("DOMContentLoaded", () => {
  console.log("JS listo - AriaSoftware 2026");

  // 1. Elementos del DOM
  const tones = document.querySelectorAll(".brand-item");
  const songSection = document.getElementById("step-2");
  const songList = document.getElementById("perfume-list");
  const backButtons = document.querySelectorAll(".back-btn");
  
  const audioPlayer = new Audio(); 

  const songsByTone = {
    "do mayor": [
      { nombre: "El Espíritu de Dios se mueve" },
      { nombre: "En ese nombre" },
      { nombre: "La sangre de Cristo" },
      { nombre: "Qué bueno es Jesucristo" },
      { nombre: "Solamente en Cristo" },
      { nombre: "El amor de Dios" },
      { nombre: "El gozo de Jehová" },
      { nombre: "Hay una fiesta" },
      { nombre: "Un altar" },
      { nombre: "Si toda Colombia" },
      { nombre: "Oh qué regalo" },
      { nombre: "Vamos a alabar" },
      { nombre: "Ya viene Cristo" }
    ],
    "re mayor": [
      { nombre: "En esta reunión" }, { nombre: "Espíritu de Dios desciende" },
      { nombre: "Los salvados cantan" }, { nombre: "Tu misericordia" },
      { nombre: "No hay Dios" }, { nombre: "Hay un pueblo" },
      { nombre: "Jacob luchó" }, { nombre: "Mirad bendecid" },
      { nombre: "Mi corazón contento" }, { nombre: "Soy libertado" },
      { nombre: "El Espíritu Santo que" }, { nombre: "Yo tengo el Cristo vivo" },
      { nombre: "El culto de hoy" }, { nombre: "Testifiquemos" },
      { nombre: "Estamos de fiesta" }, { nombre: "La iglesia es tuya" },
      { nombre: "Quién dijo que no" }, { nombre: "Si has conocido al Señor" },
      { nombre: "Yo quiero un avivamiento" }, { nombre: "Dale un toque" },
      { nombre: "Te alabarán oh Jehová" }, { nombre: "El nombre de Jesús es dulce" },
      { nombre: "Esta es una fiesta" }, { nombre: "Siento que me lleno" }
    ],
    "mi mayor": [
      { nombre: "Honra y gloria" }, { nombre: "Yo siento gozo" },
      { nombre: "Hay un motivo" }, { nombre: "Jehová está en su templo" },
      { nombre: "Vamos por montes" }, { nombre: "Soy feliz" },
      { nombre: "el es el gran yo soy" }, { nombre: "Una vez andaba yo" }
    ],
    "sol mayor": [
      { nombre: "Es un canto de" }, { nombre: "La fuente" },
      { nombre: "Mirad cuán bueno" }, { nombre: "Si mi pueblo se humilla" },
      { nombre: "Si quito la mirada" }, { nombre: "Viva el evangelio" },
      { nombre: "Yo siento en mí" }, { nombre: "Yo quiero sentir" },
      { nombre: "El Cristo de poder" }, { nombre: "Yo vine a adorar a Dios" }
    ],
    "la mayor": [
      { nombre: "Estoy alegre" }, { nombre: "La dulce presencia" },
      { nombre: "Por todo el mundo" }, { nombre: "Yo vengo a tu presencia" },
      { nombre: "Gracias Señor" }, { nombre: "Quién como tú" },
      { nombre: "Damos gracias al Señor" }, { nombre: "Yo vivo porque Cristo" },
      { nombre: "Oh qué alegría" }
    ],
    "la menor": [
      { nombre: "la unica razon" }, { nombre: "todo lo que respire" },
      { nombre: "hay muchas formas" }
    ],
    "si menor": [
      { nombre: "Hay victoria" }, { nombre: "Una zarza" },
      { nombre: "Vamos escalando" }, { nombre: "Somos más que vencedores" },
      { nombre: "Yo me alegré" }, { nombre: "Aunque un ejército" }
    ],
    "do menor": [
      { nombre: "Este avivamiento" }, { nombre: "Esta alabanza es" },
      { nombre: "Qué bonito es" }, { nombre: "Yo he creído" },
      { nombre: "Te espero" }, { nombre: "Gocémonos" }
    ],
    "re menor": [
      { nombre: "Vamos a romper" }, { nombre: "Adoremos al Rey" },
      { nombre: "Santo dicen" }, { nombre: "La alabanza a Dios" },
      { nombre: "En el altar de Dios" }, { nombre: "Para ti oh Señor" },
      { nombre: "La fortaleza" }, { nombre: "El Cristo de Nazaret" },
      { nombre: "Enviado soy de Dios" }
    ],
    "mi menor": [
      { nombre: "Jesucristo es tan" }, { nombre: "El León de Judá" },
      { nombre: "Sin Dios nada" }
    ],
    "sol menor": [
      { nombre: "estoy aqui desesperado por ti " }, { nombre: "Yo navegaré" }
    ]
  };

  /* =====================
      CLICK EN TONOS
  ===================== */
  tones.forEach(tone => {
    tone.addEventListener("click", () => {
      tones.forEach(t => t.classList.remove("active"));
      tone.classList.add("active");

      const selectedTone = tone.dataset.brand.toLowerCase();

      // Actualizar título
      const modalTitle = document.querySelector("#step-2 .step-subtitle");
      if (modalTitle) {
        modalTitle.textContent = `Lista de ${selectedTone}`;
      }

      // Audio
      let audioFileName = selectedTone.includes("mayor") 
        ? selectedTone.replace(" mayor", "") 
        : selectedTone.replace(" menor", "_m");

      audioPlayer.src = `audios/${audioFileName}.mp3`;
      audioPlayer.play().catch(err => console.warn("Audio no disponible"));

      // Cargar Lista
      songList.innerHTML = ""; 
      if (songsByTone[selectedTone]) {
        songsByTone[selectedTone].forEach(song => {
          const li = document.createElement("li");
          li.textContent = song.nombre;
          songList.appendChild(li);
        });
      } else {
        songList.innerHTML = "<li>No hay canciones registradas</li>";
      }

      songSection.classList.remove("hidden");
    });
  });

  /* =====================
      BOTÓN ATRÁS / CERRAR
  ==================== */
  backButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      songSection.classList.add("hidden");
      tones.forEach(t => t.classList.remove("active"));
      audioPlayer.pause();
      audioPlayer.currentTime = 0;
    });
  });
  /* =====================
    MOTOR DE BÚSQUEDA
===================== */
const searchInput = document.getElementById("perfume-search");
const searchResults = document.getElementById("search-results");

searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    searchResults.innerHTML = ""; // Limpiar resultados previos

    if (query.length < 2) {
        searchResults.classList.add("hidden");
        return;
    }

    let matches = [];

    // Buscamos en todo nuestro objeto de canciones
    for (const tono in songsByTone) {
        songsByTone[tono].forEach(song => {
            if (song.nombre.toLowerCase().includes(query)) {
                matches.push({ ...song, tono: tono });
            }
        });
    }

    if (matches.length > 0) {
        searchResults.classList.remove("hidden");
        matches.forEach(match => {
            const div = document.createElement("div");
            div.className = "search-item";
            div.innerHTML = `<strong>${match.nombre}</strong> <small>(${match.tono})</small>`;
            
            // Si hacen clic en el resultado, abre el modal de ese tono
            div.onclick = () => {
                const toneElement = Array.from(tones).find(t => t.dataset.brand.toLowerCase() === match.tono);
                if (toneElement) toneElement.click();
                searchInput.value = "";
                searchResults.classList.add("hidden");
            };
            searchResults.appendChild(div);
        });
    } else {
        searchResults.classList.add("hidden");
    }
});

// Cerrar resultados al hacer clic fuera
document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target)) searchResults.classList.add("hidden");
});
}); // Cierre del DOMContentLoaded
