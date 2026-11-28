const harjutused = document.querySelectorAll(".lynkharjutus");

harjutused.forEach(harjutus => {
    const lynktekst = harjutus.querySelector(".lynktekst");

    const lynk = document.createElement("input");
    lynk.type = "text";
    lynk.className = "lynk";
    lynk.dataset.vastus = "$1";
    lynk.autocomplete = "off";

    lynktekst.innerHTML = lynktekst.innerHTML.replace(/\[(.+?)\]/g, lynk.outerHTML);

    const lyngad = harjutus.querySelectorAll(".lynk");
    const kontrolliNupp = harjutus.querySelector(".kontrolli");
    const muudaNupp = harjutus.querySelector(".muuda");
    const tyhjendaNupp = harjutus.querySelector(".tyhjenda");

    kontrolliNupp.addEventListener("click", () => {
        lyngad.forEach(lynk => {
            const kasutajaVastus = lynk.value.trim().replaceAll("'","’");
            const oigeVastus = lynk.dataset.vastus

            if (kasutajaVastus.toLowerCase() === oigeVastus.toLowerCase()) {
                lynk.style.backgroundColor = "#d4fece";
            }
            else {
                lynk.style.backgroundColor = "#ffcbcb";
            }

            lynk.disabled = true;
        });
    });

    muudaNupp.addEventListener("click", () => {
        lyngad.forEach(lynk => {
            lynk.style.backgroundColor = "";
            lynk.disabled = false;
        });
    });

    tyhjendaNupp.addEventListener("click", () => {
        lyngad.forEach(lynk => {
            lynk.value = "";
            lynk.style.backgroundColor = "";
            lynk.disabled = false;
        });
    });
});