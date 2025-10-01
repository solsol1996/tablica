const tablica = [];
const obiekt = {};
const ciagZnakow = "hfssdife";
const numeryczny1 = 1;
const numeryczny2 = 1.2;
const logiczny = true;
const nic = null;
let niezdefiniowany;

const zmienne = [
  { name: "tablica", value: tablica, type: typeof tablica },
  { name: "obiekt", value: obiekt, type: typeof obiekt },
  { name: "ciagZnakow", value: ciagZnakow, type: typeof ciagZnakow },
  { name: "numeryczny1", value: numeryczny1, type: typeof numeryczny1 },
  { name: "numeryczny2", value: numeryczny2, type: typeof numeryczny2 },
  { name: "logiczny", value: logiczny, type: typeof logiczny },
  { name: "nic", value: nic, type: typeof nic },
  { name: "niezdefiniowany", value: niezdefiniowany, type: typeof niezdefiniowany }
];

const tabela = document.createElement("table");
const naglowek = document.createElement("tr");
["Nazwa", "Wartość", "Typ"].forEach(text => {
    const th = document.createElement("th");
    th.textContent = text;
    naglowek.appendChild(th);
});
tabela.appendChild(naglowek);

zmienne.forEach(zmienna => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = zmienna.name;

    const valueCell = document.createElement("td");
    valueCell.textContent = JSON.stringify(zmienna.value);

    const typeCell = document.createElement("td");
    typeCell.textContent = zmienna.type;

    row.appendChild(nameCell);
    row.appendChild(valueCell);
    row.appendChild(typeCell);

    tabela.appendChild(row);
});

document.body.appendChild(tabela);