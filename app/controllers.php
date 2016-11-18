<?php

$app->get('/', function () use ($app) {
    return $app['twig']->render('index.html.twig', array(
      'name' => 'Jimmy jimmy bob'
    ));
})
->bind('homepage');
