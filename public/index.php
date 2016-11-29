<?php

// Importer toutes les dépendances chargées automatiquement par composer
require_once __DIR__.'/../vendor/autoload.php';

// Importer le coeur de notre application
$app = require_once __DIR__.'/../app/main.php';

// Importer les controllers
require __DIR__.'/../app/controllers/homepage.php';
require __DIR__.'/../app/controllers/register.php';
require __DIR__.'/../app/controllers/login.php';

// Configurer l'application en mode debug
$app['debug'] = true;

// Lance l'application
$app->run();
