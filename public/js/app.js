var dataviz = (function() {

    "use strict";
    var Dataviz;
    var instance;

    var $$ = function(sCSS) {
        var tmp = document.querySelectorAll(sCSS);
        return (tmp.length === 1) ? tmp[0] : tmp;
    };

    Dataviz = function() {
        this.name = "dataviz module";
        this.version = "1.0.0";
    };

    instance = Dataviz.prototype.init = function() {

        SC.initialize({
            client_id: "892031c10866d66948c9a34b24b9fdf7"
        });
    };

    Dataviz.prototype.getTracks = function(clbk) {

        document.getElementById("form").addEventListener("submit", function(event) {
            event.preventDefault();

            var p = SC.get('/tracks', {
                q: event.target[0].value,
                limit: 4,
                offset: 0
            }, function(tracks) {
                clbk(tracks);
            });
        });
    };
    return new Dataviz();
}()); //@end dataViz

dataviz.init();

var myApp = angular.module("searchApp", []);

myApp.controller("searchCtrl", ["$scope", '$sce', '$http', function($scope, $sce, $http) {

    var client_id = "892031c10866d66948c9a34b24b9fdf7";

    dataviz.getTracks(function(tracks) {

        $scope.tracks = tracks;
        console.log(tracks);
        $scope.$apply();

        // DOWNLOAD URL -- NULL -- DISPLAY

        var nul = document.querySelectorAll(".null");
        //console.log(nul);
        if ($scope.tracks[0].download_url === null) {
            for (var x = 0; x < nul.length; x++)
                nul[x].style.display = 'none';
        }

        // LOOP ACTION
        var loop = document.querySelectorAll('.loop');
        var clickloop = document.querySelectorAll('.clickloop');

        for (var i = 0; i < clickloop.length; i++) {
            clickloop[i].click = false;
            clickloop[i].addEventListener("click", function(evt) {
                //    console.log(clickloop);
                for (var a = 0; a < loop.length; a++) {
                    if (clickloop.click === false) {
                        evt.preventDefault();
                        clickloop.click = true;
                        loop[a].loop = true;
                    } else {
                        clickloop.click = false;
                        loop[a].loop = false;
                    }
                }
            });
        }

        // PROGRESS BAR
        function onProgress(event) {
            //    var progressBar = document.querySelector(".progress-bar"),
            // element.querySelector(.progress-bar);
            let progressBar = document.querySelectorAll(".progress-bar"),
                duration = event.target.duration,
                currentTime = event.target.currentTime,
                progress = (100 / duration * currentTime);
            //    console.log(progressBar);
            for (i = 0; i < progressBar.length; i++) {
                progressBar[i].style.width = progress + "%";
            }
        }
        var audio = document.querySelectorAll("audio");
        for (i = 0; i < audio.length; i++) {
            //    console.log(audio[i]);
            audio[i].addEventListener("timeupdate", onProgress);
        }
        // MAKE PAUSE AND LOAD OTHER TRACK

        $("audio").on("play", function(e) {
            $("audio").not(this).each(function(index, audio) {
                audio.pause();
            });
        });
        // PLAYER PRINCIPAL

        window.Formaweb = window.Formaweb || {};

        window.Formaweb.Player = function() {
            'use strict';

            var audio;
            var playlist;
            var len;
            var current;
            var array = [];

            init();

            function init() {
                current = 0;

                audio = document.querySelectorAll('.player-menu')[0];
                log(audio);

                playlist = [];

                var data = $scope.tracks;

                $scope.tracks.forEach(function parse(track, i) {
                    var tmp = {};
                    tmp.name = track.title;
                    tmp.path = track.uri + "/stream?client_id=" + client_id;
                    playlist.push(tmp);
                })

                console.log(playlist);

                len = playlist.length - 1;

                // audio.volume = 0.10;
                run(playlist[0], audio);

                audio.addEventListener('ended', function(e) {
                    next();
                    run(playlist[current], audio);
                });


                $('.audio.next').on('click', function() {
                    next();
                    run(playlist[current], audio);

                    return false;
                });

                $('.audio.prev').on('click', function() {
                    prev();
                    run(playlist[current], audio);

                    return false;
                });

                $('.audio.play').on('click', function() {
                    var music_id = $(this).attr('data-music-id');

                    if (music_id != undefined) {
                        playById(music_id);
                    }

                    return false;
                });
            }

            function run(music, player) {
                $('.audio.name').text(music.name);
                player.src = music.path;

                audio.load();
                audio.pause();
            }

            function next() {
                current++;
                if (current > len) current = 0;
            }

            function prev() {
                current--;
                if (current < 0) current = 0;
            }

            function playById(id) {
                var playlist_id = undefined;

                $.each(playlist, function(index, value) {
                    if (value.id == id) {
                        playlist_id = index;
                    }
                });

                if (playlist_id != undefined) {
                    current = playlist_id;
                    run(playlist[current], audio);
                }
            }
        }

        $(document).ready(function() {
            var player = window.Formaweb.Player();
        });
    });

    $scope.getIframeSrc = function(trackId) {
        // log(trackId)
        var url = $sce.trustAsResourceUrl('http://api.soundcloud.com/tracks/' + trackId + "/stream?client_id=" + client_id);
        //    log(url);
        return url;
    };

    $scope.list = [];
    $scope.tableau = [];
    $scope.tableau2 = [];
    $scope.text = '';
    $scope.title = '';
    $scope.artwork = '';

    $scope.submit = function() {

        if ($scope.title) {
            console.log($scope.title);
            $scope.tableau.push(this.title);
            $scope.title = '';
        }
        if ($scope.artwork) {
            console.log($scope.artwork);
            $scope.tableau2.push(this.artwork);
            $scope.artwork = '';
        }
        if ($scope.text) {
            console.log($scope.text);
            $scope.list.push(this.text);
            $scope.text = '';
        }
    };
    //AJAX RQT POST >>
    // http://stackoverflow.com/questions/20084549/angularjs-form-post-data-not-posted/
    $scope.submitForm = function() {

        $http({
            method: 'POST',
            url: 'clone.php',
            data: $scope.list, // ID
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
            }
        }).success(function(data) {
            console.log("OK");
        }).error(function(err) { console.log("ERROR") })

        $http({
            method: 'POST',
            url: 'clone1.php',
            data: $scope.tableau, // TITLE
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
            }
        }).success(function(data) {
            console.log("OK");
        }).error(function(err) { console.log("ERROR") })


        $http({
            method: 'POST',
            url: 'clone2.php',
            data: $scope.tableau2, // ARTWORK
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
            }
        }).success(function(data) {
            console.log("OK");
        }).error(function(err) { console.log("ERROR") })
    };
}]); /// @end
