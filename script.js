// Coup de Feu Conseil — nom provisoire, à valider.
// Menu mobile, bandeau cookies, formulaire sans backend.
(function () {
  "use strict";

  // Menu responsive
  var boutonMenu = document.querySelector(".bouton-menu");
  var nav = document.getElementById("nav-principale");
  if (boutonMenu && nav) {
    boutonMenu.addEventListener("click", function () {
      var ouverte = nav.classList.toggle("ouverte");
      boutonMenu.setAttribute("aria-expanded", ouverte ? "true" : "false");
    });
  }

  // Bandeau cookies (consentement enregistré en localStorage, aucun traceur ici)
  var bandeau = document.getElementById("bandeau-cookies");
  var accepter = document.getElementById("cookies-accepter");
  var refuser = document.getElementById("cookies-refuser");
  function choixEnregistre() {
    try { return window.localStorage.getItem("cfc-cookies"); } catch (e) { return null; }
  }
  function enregistrerChoix(valeur) {
    try { window.localStorage.setItem("cfc-cookies", valeur); } catch (e) { /* stockage indisponible : on ne bloque pas */ }
    if (bandeau) { bandeau.classList.remove("visible"); }
  }
  if (bandeau && !choixEnregistre()) {
    bandeau.classList.add("visible");
  }
  if (accepter) { accepter.addEventListener("click", function () { enregistrerChoix("accepte"); }); }
  if (refuser) { refuser.addEventListener("click", function () { enregistrerChoix("refuse"); }); }

  // Retour envoyé via le formulaire "Vos retours" : on affiche le merci.
  var messageRetours = document.getElementById("message-retours");
  if (messageRetours && window.location.search.indexOf("envoye=1") !== -1) {
    messageRetours.classList.add("visible");
    messageRetours.setAttribute("tabindex", "-1");
    messageRetours.focus();
  }

  // Formulaire de contact : pas de backend pour l'instant.
  // On affiche un message clair et on propose les moyens de contact en attente.
  var formulaire = document.getElementById("formulaire-contact");
  var message = document.getElementById("message-formulaire");
  if (formulaire && message) {
    formulaire.addEventListener("submit", function (evenement) {
      evenement.preventDefault();
      message.classList.add("visible");
      message.setAttribute("tabindex", "-1");
      message.focus();
    });
  }
})();
