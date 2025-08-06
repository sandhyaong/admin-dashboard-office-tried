## Create new node project

run

<pre> npm init </pre>

### that will help you to run your code on server environment

## Initialize typescript in your project

run

<pre> tsc --init </pre>

### this will create a tsconfig.json file witch helps type script to compile the project will following some custom rules

### update your tsconfig.json with the updated rootDir & outDir that actually helps compiler to pick and create the build easily

<hr>

## Install all the developer required dependencies

to compile the typescript version on node application it requires some other external library supports, that we can enable with

<pre> npm i --save-dev ts-node @types/node @types/express </pre>

## Install all the application required dependencies

these are the dependencies required to run our project
for a common MEAN application typically they are -

<pre> npm i express mongoose bcryptjs jsonwebtoken </pre>

finally we have all the required dependencies now we can move forward with creating our application files & folder structure

<hr>

## The main index.ts

src/index.ts

this is the root and main file of our application this will mainly contains the initialization of server and some configuration handlers

## Creation of express server<br>

<i>src/index.ts</i>

<pre>

import express, { json } from 'express';

...

const server = express();
server.use(json());

...

server.listen(4200, () => {
  console.log("server running on port 4200");
});

</pre>

## Define main environment variables

to maintain all the environment variables we can manage a env file or we can create a json file also in our project we have used the json file to configure all the environment variables for our project<br>
all the files are in config folder only

<i>src/config/env.json</i>

<pre>
{
  "Production": {
    "PORT": 4200,
    "URL": "mongodb://localhost:27017/Admin_pannel"
  },
  "Development": {
    "PORT": 4200,
    "URL": "mongodb://localhost:27017/Admin_pannel"
  }
}
</pre>

this file contains all the environment variable required for development & production environments

we can configure it with our application with process.env

<i>src/config/index.ts</i>

<pre>
process.env = require("./env.json")[ process.env.ENV ?? 'Development' ]
</pre>

here the process.env.ENV is the environment variable configured in server environment while serving the application<br>
now we have to add the src/config/index.ts into our main index.ts file then we can freely use the environment variable

<i>src/index.ts</i>

<pre>

import express, { json } from 'express';
import * as config from './config';

...

const server = express();
server.use(json());

...

server.listen(process.env.PORT, () => {
  console.log("server running on port "+ process.env.PORT);
});

</pre>

## MongoDB configuration

we can create a separate file that will be responsible for managing the data base connection and configurations, in our project we have followed the config folder to contain all the configuration specially related to database<br>

<i>src/config/db.config.ts</i>

<pre>
import { connect } from "mongoose";

try {
  connect(process.env.URL ?? '');
  ...
} catch (error) {
  console.log(error);
}
</pre>

now we have to connect our db.config.ts file with our main config file

<i>src/config/index.ts</i>

<pre>
process.env = require("./env.json")[process.env.ENV ?? 'Development'];
export * from './db.config';
</pre>

now we are success fully connected to our data base and can proceed with creating schemas

## Creating Mongoose Schemas

for creating the schemas we have a separate folder as src/schema

that contains all the module level schema files also will contain a main index.ts file that handles export for all the schema files
