# PoliceTargetApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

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

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Map data

The location dialog uses `@bluehalo/ngx-leaflet` with OpenStreetMap tiles, so it does not require a Google Maps API key. It does require an internet connection to load the map tiles. Travel points use mock latitude and longitude coordinates centered around Mumbai, and the map includes OpenStreetMap attribution.

## Appearance

The app uses Optimus UI Aura design tokens for both light and dark colors. It follows the operating system theme on startup; use the sun/moon button on the login screen or dashboard to switch themes.

See [PROJECT_FLOW.md](./PROJECT_FLOW.md) for the component structure, application flow, and data ownership.

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
