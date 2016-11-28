var domready = require('domready');
var angular = require('angular');
var soundcloud = require('soundcloud');

var config = require('./config.js');

var SearchController = require('./search-controller.js');

domready(function() {
  var mainElem = document.getElementById('main');

  if (mainElem) {
    var app = angular.module('soundCloudApp', []);

    app.controller('searchCtrl', SearchController);

    angular.bootstrap(document.getElementById('main'), ['soundCloudApp']);
  }
});
