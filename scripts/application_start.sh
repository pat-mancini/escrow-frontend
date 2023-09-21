#!/bin/bash

# give permission to the files inside /secure_docs directory

sudo chmod -R 777 /home/ubuntu/middleman-frontend

# navigate into current working directory

cd /home/ubuntu/middleman-frontend

# install node modules

yarn

yarn build

# start our node app in the background using pm2

sudo pm2 restart 1