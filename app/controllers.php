<?php

$app->get('/', function () use ($app) {
    return $app['twig']->render('main.html.twig', array());
})
->bind('homepage');
