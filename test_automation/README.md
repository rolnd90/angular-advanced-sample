# TEST AUTOMATION FRAMEWORK

This document contains all relevant information on the Test Automation Framework implementation - as a homework.

## Angular web service

First of all, due to differing environments, the Angular Sample project is dockerized in a quick manner (see `Dockerfile` in the root folder).
Network is on to the host in this examples.

To start the sample project, first build the docker image:
```sh
docker build -t angular .
```

The `.dockerignore` already excludes the test_automation folder, so it should not cause any issues.

To run the service, execute:
```sh
docker run --rm --network=host angular npm start
```

## Playwright for testing the UI

The `test_automation` folder contains (also a dockerized) a Playwright framework to test the sample project.

1. Create a `.env` file that contains the `HOST` and `PORT` for the web service.

    ```
    HOST=localhost
    PORT=4200
    ```

    The current setup uses dotenv file to avoid pushing up sensitive data.

2. Build container:
    ```sh
    docker build -t playwright-tests .
    ```

3. Run tests:
    ```sh
    docker run --rm --network=host pw
    ```

Additional info:
- Added [Allure Report](https://allurereport.org/) for better reporting (also can contain historical data and many more)