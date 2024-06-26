# PB138 - Find my doctor

## Overview

Table of Contents

- Overview
- Features
- Prerequisites
- Setup Development Environment
- Setup Staging/Production Environment
- Usage
- Contributing
- License

## Features

TODO

## Prerequisites

### List of everything you will need to work on the project / run the project using docker

TODO

## Setup Development Environment

Step 1: Clone the Repository

```
git clone git@gitlab.fi.muni.cz:xhano/find-my-doctor.git
```

Step2: Navigate to the find-my-doctor

```
cd find-my-doctor
```

Step 3: Install Dependencies and **create .env file under apps/backend** similar to the .env.example file. Change **MINIO_HOST** variable's value to ip address of your computer.

```
npm i
```

Step 4: Run postgres database using docker

```
docker run -d --name pb138-project-postgres -p 5432:5432 -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=mydb postgres
```

Step 5: Make sure you run this migrate command to initialize the postgres database

```
npm run migrate -w apps/backend
```

Step 6: Run minio database using docker

```
docker run -d --name pb138-project-minio -p 9000:9000 -p 9001:9001 -e MINIO_HOST=<your-ip-address> -e MINIO_ROOT_USER=user -e MINIO_ROOT_PASSWORD=examplepassword quay.io/minio/minio server /data --console-address ":9001"
```

Step 7: Run the development version of the app

```
npm run dev
```

To run the lint, run this command

```
npm run lint
```

To check format of the code, run this command

```
npm run format:check
```

To fix the format of the code, run this command

```
npm run format:write
```

To run tests, run this command

```
npm run test
```

To build production versions of the project parts run this command

```
npm run build
```

## Setup Staging/Production Environment

Step 1: Clone the Repository

```
git clone git@gitlab.fi.muni.cz:xhano/find-my-doctor.git
```

Step2: Navigate to the find-my-doctor

```
cd find-my-doctor
```

Step 3: Create a .env file in the project root and add the necessary environment variables as needed for production, similar to the .env.example file. Change **MINIO_HOST** variable's value to ip address or domain of the server hosting the application.

```
cp .env.example .env
```

Step 4: Ensure that there is no running docker on the port 5432, 9000 and 9001

```
docker stop [container-id] to stop the docker container and docker remove [container-id] to remove the docker container
```

Step 5: Verify that you removed the docker container

```
docker ps -a
```

Step 6: Run the docker compose with this command

```
docker compose up
```

In case you want to stop it, run this command

```
docker compose down
```

In case you want to rebuild it, run this command

```
docker compose up --build
```

Step 3: Build and Run with Docker Compose
Step 3.1: Build Docker Images

bash

docker-compose build

## License

This project is licensed under the MIT License - see the LICENSE file for details.
