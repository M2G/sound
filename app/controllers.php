<?php

$app->get('/', function () use ($app) {
    return $app['twig']->render('home.html.twig', array(
      'title' => 'Accueil'
    ));
})
->bind('homepage');
