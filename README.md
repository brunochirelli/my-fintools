# Fintools

Estimate when you reach a financial goal: the capital a target passive income needs, and the time to reach a
target amount. Everything runs in the browser. See [docs/vision.md](docs/vision.md).

<img width="960" height="608" alt="fintools-demo" src="https://github.com/user-attachments/assets/2f0d0538-aea7-40bc-ab1c-21f2dfb5120c" />

## Run

Requires Node.js 22 or later.

```sh
npm install
npm run dev
```

The app runs at http://localhost:5173.

## Test and build

| Purpose                  | Command          |
| ------------------------ | ---------------- |
| Unit and component tests | `npm test`       |
| Production build         | `npm run build`  |
| Lint                     | `npm run lint`   |
| Format                   | `npm run format` |
| All checks (on push)     | `npm run check`  |

The stack, the layers and every command are recorded in [docs/architecture/stack.md](docs/architecture/stack.md).
The reason for this stack is in [ADR-001](docs/architecture/decisions/ADR-001-static-react-spa-with-in-browser-calculation-module.md).

## Story map

[docs/storymap.yml](docs/storymap.yml) maps the use cases and the Backlog tasks onto the user's journey, one slice per
milestone. It uses the [Storymaps CLI](https://storymaps.io/developers), installed as a dev dependency.

| Purpose                     | Command                                                                                   |
| --------------------------- | ----------------------------------------------------------------------------------------- |
| Check the map file          | `npm run storymap:validate`                                                               |
| Show progress per slice     | `npm run storymap:status`                                                                 |
| Any other Storymaps command | `npx storymaps <command> --help` shows whether the file goes after `-f` or as an argument |
