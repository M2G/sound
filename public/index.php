<?php

// bootstrap application
require_once __DIR__.'/../vendor/autoload.php';

// import main app
$app = require_once __DIR__.'/../app/main.php';

require __DIR__.'/../app/controllers.php';

// set debug mode
$app['debug'] = true;

// launch app
$app->run();
