var soundcloud = require('soundcloud');

var config = require('./config.js');

var searchController = function ($scope, $http) {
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

    soundcloud.get('/tracks', {
      q: $scope.searchTerm,
      limit: 5
    })
    .then(function(tracks) {
      $scope.searchResults = tracks.map(function(track) {
        track.stream_url += '?client_id=' + config.soundCloudClientId;

        return track;
      });
    })
    .catch(function(error) {
      console.error('error', error);
    });
  };
};

searchController.$inject = ['$scope', '$http'];

module.exports = searchController;
