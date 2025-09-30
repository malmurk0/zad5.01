let profilUzytkownika = {
    imie: "Katarzyna",
    nazwisko: "Nowak",
    wiek: 25,
    miasto: "Kraków",
    zawod: "Programistka"
};
console.log("Obiekt użytkownika:", profilUzytkownika);

profilUzytkownika.wiek = 26;

profilUzytkownika["miasto"] = "Warszawa";

profilUzytkownika.email = "katarzyna@example.com";

console.log("Imię:", profilUzytkownika.imie);
console.log("Nazwisko:", profilUzytkownika.nazwisko);
console.log("Wiek:", profilUzytkownika.wiek);
console.log("Miasto:", profilUzytkownika.miasto);
console.log("Zawód:", profilUzytkownika.zawod);
console.log("Email:", profilUzytkownika.email);

console.log("Imię:", profilUzytkownika["imie"]);
console.log("Nazwisko:", profilUzytkownika["nazwisko"]);
console.log("Wiek:", profilUzytkownika["wiek"]);
console.log("Miasto:", profilUzytkownika["miasto"]);
console.log("Zawód:", profilUzytkownika["zawod"]);
console.log("Email:", profilUzytkownika["email"]);
