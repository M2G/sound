<?php

use Symfony\Component\HttpFoundation\Request;

// Gère la route du home
$app->get('/', function (Request $request) use ($app) {
    return $app['twig']->render('home.html.twig', array(
        'title' => 'Accueil',
        'error' => $app['security.last_error']($request)
    ));
})
 ->bind('homepage'); // Cette ligne déclare le nom de la route pour utilisation ailleurs
