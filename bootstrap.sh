#!/usr/bin/env bash

sudo locale-gen UTF-8
sudo /usr/local/bin/composer self-update

cd /home/vagrant/.composer

composer remove laravel/envoy laravel/installer

sudo chown -R $(whoami) $(npm config get prefix)/{lib/node_modules,bin,share}
npm install -g n
npm install -g npm
n stable
npm install -g npm
