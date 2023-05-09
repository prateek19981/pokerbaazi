# PokerBaazi

This project currently includes:

- React Native
- React Navigation
- MobX State Tree
- Firebase
- Animations
- TypeScript
- And more!

## Quick Start

### Clone Repository
- SSH
```
git clone git@bitbucket.org:moonshinedevs/pokerbaazi-mobile-app.git
```
- HTTPS
```
git clone https://bitbucket.org/moonshinedevs/pokerbaazi-mobile-app.git
```

### Install dependencies
  ```
  npm i
  ```

### Run App
```
npm run <Operating System> <Flavour/Scheme> <Enviroment>
```

#### Arguments
- **Operating System** - Select operating system
  ```
  Options
      ├── ios
      └── android
  ```

- **Flavour / Scheme** - Select build flavour / scheme for running app 
  ```
  Options
      ├── debug
      ├── staging
      └── release
  ```
- **Environment** - Select app environment for running app 
  ```
  Options
      ├── test
      └── prod
  ```

Project's structure will look similar to this:

```
new-poker-base
├── app
│   ├── components
│   ├── config
│   │   ├── env.prod.ts
│   │   ├── env.test.ts
│   │   ├── env.ts
│   │   └── history.json
│   ├── i18n
│   │   ├── en.json
│   │   ├── i18n.ts
│   │   └── translate.ts
│   ├── models
│   ├── navigation
│   ├── screens
│   ├── services
│   ├── theme
│   ├── utils
│   └── app.tsx
├── storybook
│   ├── stories
│   ├── views
│   ├── index.ts
│   ├── storybook.ts
│   └── storybook-registry.ts
├── android
│   ├── app
│   ├── build.gradle
│   ├── gradle
│   ├── gradle.properties
│   ├── gradlew
│   ├── gradlew.bat
│   ├── keystores
│   └── settings.gradle
├── ios
│   ├── IgniteProject
│   ├── IgniteProject-tvOS
│   ├── IgniteProject-tvOSTests
│   ├── IgniteProject.xcodeproj
│   └── IgniteProjectTests
├── App.tsx
├── index.js
├── README.md
└── package.json

```

### ./app directory

Included in an Ignite boilerplate project is the `app` directory. This is a directory you would normally have to create when using vanilla React Native.

The inside of the src directory looks similar to the following:

```
app
│── components
│── i18n
├── models
├── navigation
├── screens
├── services
├── theme
├── utils
└── app.tsx
```

- **components**
  This is where your React components will live. Each component will have a directory containing the `.tsx` file, along with a story file, and optionally `.presets`, and `.props` files for larger components. The app will come with some commonly used components like Button.


- **i18n**
  This is where your translations will live if you are using `react-native-i18n`.


- **models**
This is where your app's models will live. Each model has a directory which will contain the `mobx-state-tree` model file, test file, and any other supporting files like actions, types, etc.


- **navigation**
This is where your `react-navigation` navigators will live.


- **screens**
This is where your screen components will live. A screen is a React component which will take up the entire screen and be part of the navigation hierarchy. Each screen will have a directory containing the `.tsx` file, along with any assets or other helper files.


- **services**
Any services that interface with the outside world will live here (think REST APIs, Push Notifications, etc.).


- **theme**
Here lives the theme for your application, including spacing, colors, and typography.


- **utils**
This is a great place to put miscellaneous helpers and utilities. Things like date helpers, formatters, etc. are often found here. However, it should only be used for things that are truly shared across your application. If a helper or utility is only used by a specific component or model, consider co-locating your helper with that component or model.


- **app.tsx** This is the entry point to your app. This is where you will find the main App component which renders the rest of the application. This is also where you will specify whether you want to run the app in the storybook mode.

### ./storybook directory

This is where your stories will be registered and where the Storybook configs will live


### Standards

**Branch Naming Standards:**

- feat/NPBA-ticket-your-branch-name: The new feature you're adding
    - feat/NPBA-4444-deposit-flow
- fix/NPBA-ticket-your-branch-name: A bug fix
    - fix/NPBA-5555-ante-bankchips-bugfix
- refactor/NPBA-your-branch-name: Refactoring a specific section of the codebase
    - refactor/NPBA-6666-poker-modal-refactor
- test/NPBA-ticket-your-branch-name: Everything related to testing
    - test/NPBA-7777-dev-test
- docs/NPBA-ticket-your-branch-name: Everything related to documentation
    - docs/NPBA-8888-readme-update
- build/NPBA-ticket-your-branch-name: Anything related to code’s build process, CICD etc
    - build/NPBA-9999-staging-test
- style/NPBA-ticket-your-branch-name: Styling related changed (UI/UX etc)
    - feat/NPBA-1010-tournament-styling
- opti/NPBA-ticket-your-branch-name: Code optimisations
    - feat/NPBA-1212-leaderboard-optimization

**Commit Message Standards:**

- Sentence case should be used for commit messages
- FEAT: The new feature you're adding to a particular application
- REFACTOR: Refactoring a specific section of the codebase
- FIX: A bug fix
- TEST: Everything related to testing
- DOCS: Everything related to documentation
- BUILD: Anything related to code’s build process, CICD etc
- STYLE: Styling related changed (UI/UX etc) 
- OPTI: Code optimisations

**PR Standards:**

- PR Title Standards
  - FEAT: The new feature you're adding to a particular application
  - REFACTOR: Refactoring a specific section of the codebase
  - FIX: A bug fix
  - TEST: Everything related to testing
  - DOCS: Everything related to documentation
  - BUILD: Anything related to code’s build process, CICD etc
  - STYLE: Styling related changed (UI/UX etc) 
  - OPTI: Code optimisations
- Follow the existing PR template
- In case there are multiple commits, makes sure they are squashed
- Always rebase your PR from Dev branch
- Do mention respective jira tickets and links in the PR description
