# FrontendApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.3.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


# Patient Portal Prescription & Lab Orders Fetch Plan

## Notes
- Backend endpoints for prescriptions and lab orders use `/prescriptions-by-name/:name` and `/lab-orders-by-name/:name`.
- Frontend `ApiService` now points to these endpoints and uses patient name as parameter.
- Backend fetches drug orders and lab orders using OpenMRS REST API and maps results.
- User has a Bahmni/OpenMRS instance running via Docker Compose.
- User is able to log in to OpenMRS and see patient records, but not able to fetch prescriptions/lab orders from the patient portal.
- Debug logging has been added to backend for request flow and env variables.
- Patient names must match exactly as stored in OpenMRS (e.g., "John Smith").

## Task List
- [x] Update backend endpoints to fetch drug orders and lab orders by patient name.
- [x] Update frontend `ApiService` to use correct endpoints and parameter.
- [x] Add debug logging to backend for troubleshooting.
- [ ] Debug why prescriptions and lab orders are not fetched (check backend logs, frontend errors, OpenMRS API responses).
- [ ] Verify patient name input matches OpenMRS records.
- [ ] Confirm successful fetch and display of prescriptions/lab orders in the portal.

## Current Goal
Debug why fetch is not working and check logs.