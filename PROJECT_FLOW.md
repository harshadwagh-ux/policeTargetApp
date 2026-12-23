# Project Flow

## What the app does

This is a client-side Angular demo for managing a target watchlist. It uses mock records held in memory; there is no API, database, or real authentication. The login form accepts any non-empty officer ID and password.

## Technology and libraries

Versions below are the ranges declared in `package.json` (the lockfile resolves exact installed versions).

| Technology or library   | Version   | Purpose                                         |
| ----------------------- | --------- | ----------------------------------------------- |
| Angular                 | `^22.3.0` | Application framework and standalone components |
| TypeScript              | `~6.0.2`  | Application language                            |
| RxJS                    | `~7.8.0`  | Reactive utilities used by Angular              |
| Optimus UI              | `^2.2.3`  | UI components and Aura theme                    |
| Optimus UI Themes       | `^2.2.3`  | Aura design tokens and theme styles             |
| Optimus Icons           | `^1.0.0`  | UI icon styles                                  |
| `@bluehalo/ngx-leaflet` | `^22.1.0` | Angular integration for Leaflet maps            |
| Leaflet                 | `^1.9.4`  | Map rendering                                   |
| Vitest                  | `^5.0.0`  | Unit test runner                                |
| Angular CLI             | `^22.3.0` | Development server, build, and test commands    |
| npm                     | `11.21.3` | Declared package manager                        |

## Component structure

```text
App
└── RouterOutlet
    ├── LoginComponent (lazy route)
    └── DashboardComponent (lazy, guarded route)
        ├── TargetTableComponent
        ├── TargetDetailsModalComponent
        ├── LocationModalComponent (loaded when opened)
        ├── TargetEditorModalComponent
        └── DeleteConfirmModalComponent

Shared UI
├── ThemeToggleComponent
└── RiskTagComponent
```

Components communicate through inputs and outputs:

- The parent passes data to a child with `@Input`.
- The child reports user actions to the parent with `@Output` and `EventEmitter`.
- `DashboardComponent` coordinates the dialogs and calls the data service.
- `AuthService` holds the demo session. Route guards redirect signed-out visitors to login.
- Login and dashboard are loaded through Angular routes; the dashboard route uses `canMatch` and `canActivate` guards.
- `ThemeToggleComponent` and `RiskTagComponent` are shared by multiple screens.
- `CoordinatePipe` formats map coordinates, and `AutofocusDirective` focuses the officer ID field.

## Main user flow

1. The root route redirects to `/login`; Angular lazy-loads `LoginComponent`.
2. `LoginComponent` checks that both fields are non-empty and stores the officer ID in `AuthService`.
3. Login navigates to `/dashboard`. Route guards check the in-memory session before loading the dashboard.
4. The dashboard shows summary counts and passes the mock subjects to the target table.
5. The table supports name, alias, and ID search; status, risk, and gender filters; sorting; CSV export; and pagination (10 rows per page).
6. Selecting a row opens its details. Selecting its location opens a map and travel history.
7. Add and edit open the same validated editor dialog. Saving emits the form to the dashboard, which calls the data service and shows a toast message.
8. Delete opens a confirmation dialog. Confirming removes the record; cancelling leaves it unchanged.
9. Logging out clears the in-memory session and returns to the login form. Reloading the page also clears the demo session.

## Data flow

`TargetStoreService` owns the in-memory subject array. It starts with 25 mock records and provides methods to add, update, and delete records. The table applies search, filters, and sorting before displaying paginated rows. CSV export includes all records matching the current search and filter selections.

```text
TargetStoreService
        │ subjects
        ▼
DashboardComponent ──passes records──▶ TargetTableComponent
        ▲                                    │
        └──────────── action events ─────────┘
        │
        ├── opens details, editor, delete, or map dialog
        └── calls add(), update(), or delete() on the store
```

The record types are defined in `src/app/models/subject.model.ts`. Each subject includes profile information, a current location, and a travel-history list.

## Location map

`LocationModalComponent` uses Leaflet with OpenStreetMap tiles. Coordinates and routes come from the mock subject data. No map API key is needed, but an internet connection is required to load map tiles. These are sample locations, not live tracking.

## Light and dark themes

`ThemeService` checks the operating system preference at startup and applies the matching theme. The theme button on the login screen and dashboard toggles between light and dark. Optimus UI Aura and the app styles use the same theme selector.

## Where to make changes

| Change                                   | Main file                                                                                    |
| ---------------------------------------- | -------------------------------------------------------------------------------------------- |
| Login validation and login events        | `src/app/features/auth/login/login.component.ts`                                             |
| Dashboard layout and action coordination | `src/app/features/dashboard/dashboard.component.ts`                                          |
| Table search, filtering, and pagination  | `src/app/features/dashboard/components/target-table/target-table.component.ts`               |
| Add/edit form                            | `src/app/features/dashboard/components/target-editor-modal/target-editor-modal.component.ts` |
| Mock records and CRUD operations         | `src/app/services/target-store.service.ts`                                                   |
| Subject and location types               | `src/app/models/subject.model.ts`                                                            |
| Theme preference and toggle              | `src/app/services/theme.service.ts`                                                          |

## Run and validate

```bash
ng serve
ng build
ng test --watch=false
```
