// On déclare nos dépendances externes
var domready = require('domready');
var angular = require('angular');

// On déclare nos dépendances internes
var SearchController = require('./search-controller.js');

// Lance notre application lorsque le DOM est ready
domready(function() {
  // Met l'élement <div id="main"> en variable
  var mainElem = document.getElementById('main');

  // Si cet élement existe (par exemple il n'existera pas sur la page d'inscription/connexion), on lance l'app angular
  if (mainElem) {
    // On déclare notre app angular
    var app = angular.module('soundCloudApp', []);

    // On ajoute le controller qu'on a importé
    app.controller('searchCtrl', SearchController);

    // On lance l'application en donnant comme élement racine mainElem
    // Ceci est pareil que déclarer ng-app="soundCloudApp" dans le HTML
    angular.bootstrap(mainElem, ['soundCloudApp']);
  }
});
