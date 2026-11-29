/* Koodi autor: Kadri Roosmaa
Javascripti põhioskuste õppimiseks kasutasin erinevaid materjale 
ja harjutusi järgnevatelt veebilehtedelt:
https://www.w3schools.com/js/
https://www.w3schools.com/jsref/
Sisendiväljade loomise kohta leidsin infot Stackoverflow'st:
https://stackoverflow.com/questions/5656392/how-to-create-input-type-text-dynamically
*/

// Kõigi html-failis olevate lünkharjutuste valimine
const harjutused = document.querySelectorAll(".lynkharjutus");

// Lünktekstide ükshaaval läbivaatamine
harjutused.forEach(harjutus => {
    const lynktekst = harjutus.querySelector(".lynktekst");

    // Sisendiväljade malli loomine
    const lynk = document.createElement("input");
    lynk.type = "text";
    lynk.className = "lynk";
    lynk.dataset.vastus = "$1"; // Regexi leitud sõna
    lynk.autocomplete = "off"; // Ei kuvata vastuseid, mida varasemalt on lünka sisestatud

    // Tekstis märgitud vastuste (nurksulgudes sõnade) asendamine sisendiväljadega
    lynktekst.innerHTML = lynktekst.innerHTML.replace(/\[(.+?)\]/g, lynk.outerHTML);

    // Kõikide lünkade ja nuppude valimine
    const lyngad = harjutus.querySelectorAll(".lynk");
    const kontrolliNupp = harjutus.querySelector(".kontrolli");
    const muudaNupp = harjutus.querySelector(".muuda");
    const tyhjendaNupp = harjutus.querySelector(".tyhjenda");

    // Vastuste kontrollimise nupp: värvib õiged vastused roheliseks, valed punaseks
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

            lynk.disabled = true; // Vastuseid ei saa kontrollimise ajal muuta
        });
    });

    // Vastuste muutmise nupp: teeb lüngad uuesti lukust lahti, kaotab värvid
    muudaNupp.addEventListener("click", () => {
        lyngad.forEach(lynk => {
            lynk.style.backgroundColor = "";
            lynk.disabled = false;
        });
    });

    // Harjutuse lähtestamise nupp: kustutab kõik lünkadesse sisestatud vastused
    tyhjendaNupp.addEventListener("click", () => {
        lyngad.forEach(lynk => {
            lynk.value = "";
            lynk.style.backgroundColor = "";
            lynk.disabled = false;
        });
    });
});