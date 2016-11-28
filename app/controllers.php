<?php

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;

$app->get('/', function () use ($app) {
    return $app['twig']->render('home.html.twig', array(
      'title' => 'Accueil'
    ));
})
->bind('homepage');

$app->match('/login', function (Request $request) use ($app) {

    $fields = array(
        'name' => '',
        'email' => '',
    );

    $form = $app['form.factory']->createBuilder(FormType::class, $fields)
        ->add('name')
        ->add('email')
        ->getForm();

    $form->handleRequest($request);

    if ($form->isValid()) {
        $data = $form->getData();

        $app['monolog']->info(var_dump($data));

        // return $app->redirect('');
    }

    // display the form
    return $app['twig']->render('login.html.twig', array(
        'title' => 'Login',
        'form' => $form->createView()
    ));
})
->bind('login');
