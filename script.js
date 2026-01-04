const translations = {
pl: {
title: "Wełniany Sklep",
productName: "Wełniany Sweter",
productDesc: "Ciepły i wygodny sweter z naturalnej wełny.",
productPrice: "Cena: 150 PLN",
},
de: {
title: "Wolliger Laden",
productName: "Wollpullover",
productDesc: "Warmer und bequemer Pullover aus Naturwolle.",
productPrice: "Preis: 35 EUR",
},
en: {
title: "Wool Shop",
productName: "Wool Sweater",
productDesc: "Warm and comfortable sweater made from natural wool.",
productPrice: "Price: $40",
},
ru: {
title: "Шерстяной магазин",
productName: "Шерстяной свитер",
productDesc: "Тёплый и удобный свитер из натуральной шерсти.",
productPrice: "Цена: 3500 ₽",
}
};


const languageSelect = document.getElementById("languageSelect");
languageSelect.addEventListener("change", () => {
const lang = languageSelect.value;
document.getElementById("title").innerText = translations[lang].title;
document.getElementById("productName").innerText = translations[lang].productName;
document.getElementById("productDesc").innerText = translations[lang].productDesc;
document.getElementById("productPrice").innerText = translations[lang].productPrice;
});


function buyProduct() {
alert("Przycisk płatności – w przyszłości można podłączyć PayPal/Stripe.");