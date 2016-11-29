<?php

use Silex\Provider\DoctrineServiceProvider;
use Doctrine\DBAL\Schema\Table;

// Configure la connexion à la BDD
$app->register(new DoctrineServiceProvider(), array(
    'db.options' => array(
        'driver'    => 'pdo_mysql',
        'host'      => 'localhost',
        'dbname'    => 'silex',
        'user'      => 'root',
        'password'  => 'root',
        'charset'   => 'utf8',
    )
));

$schema = $app['db']->getSchemaManager();

// Crée notre table d'utilisateurs si elle n'existe pas
if (!$schema->tablesExist('users')) {
    $users = new Table('users');
    $users->addColumn('id', 'integer', array('unsigned' => true, 'autoincrement' => true));
    $users->setPrimaryKey(array('id'));
    $users->addColumn('username', 'string', array('length' => 32));
    $users->addUniqueIndex(array('username'));
    $users->addColumn('password', 'string', array('length' => 255));
    $users->addColumn('roles', 'string', array('length' => 255));

    $schema->createTable($users);

    $app['db']->insert('users', array(
      'username' => 'admin',
      'password' => '$2y$13$GbW1/LKOC7BJx4WX4GhAY.PBeQyImzyhRcHUbKmLhOEq641KQ.Rp2',
      'roles' => 'ROLE_ADMIN'
    ));
}

// On définit qu'un admin peut faire tout ce qu'un User peut faire
$app['security.role_hierarchy'] = array(
    'ROLE_ADMIN' => array('ROLE_USER')
);
