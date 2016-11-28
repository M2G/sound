// On déclare nos dépendances externes
var soundcloud = require('soundcloud');

// On déclare nos dépendances internes
var config = require('./config.js');

// Un controller angular est juste une fonction à la base
var searchController = function ($scope, $http) {
  // On prépare nos variables de scope
  $scope.searchTerm = '';
  $scope.searchResults = [];

  // Init Soundcloud API
  soundcloud.initialize({
    client_id: config.soundCloudClientId
  });

  $scope.onSubmit = function() {
    if ($scope.searchTerm.length === 0) {
      return false;
    }

    // Nous utilisons le syntaxe "Promise"
    // (voir cette page du SDK Soundcloud https://developers.soundcloud.com/docs/api/sdks)
    soundcloud.get('/tracks', {
      q: $scope.searchTerm,
      limit: 5
    })
    .then(function(tracks) {
      // On travaille les résultats pour préparer le url de streaming
      $scope.searchResults = tracks.map(function(track) {
        track.stream_url += '?client_id=' + config.soundCloudClientId;

        return track;
      });
    })
    .catch(function(error) {
      // Si jamais il y a une erreur c'est afficher dans le console
      console.error('error', error);
    });
  };
};

// On injecte les dépendances du controller - ceci est spécifique à angular
// On fait, on n'aura pas besoin de faire cette étape, car angular peut comprendre ses dépendances implicitement,
// mais plus tard, on voudra minifier notre code pour optimiser les performances, et lors de la minification, angular perdrait
// sa référence à ses dépendances.

// J'utilise cette syntaxe car je le trouve plus lisible et propre que nomDuController = ['dep1', 'dep2', function(dep1, dep2)];
// Voir cette page de docs = https://docs.angularjs.org/guide/di, notamment la partie "$inject Property Annotation"
searchController.$inject = ['$scope', '$http'];

// Ici on définit ce que ce fichier rend utilisable lorsque on fait un require()
// Nous livrons toute la fonction
module.exports = searchController;
