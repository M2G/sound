<?php

use Symfony\Component\HttpFoundation\Request;

// Gère la route du home
$app->get('/connexion', function (Request $request) use ($app) {
    return $app['twig']->render('login.html.twig', array(
        'title' => 'Connexion',
        'error' => $app['security.last_error']($request)
    ));
})
 ->bind('login'); // Cette ligne déclare le nom de la route pour utilisation ailleurs
