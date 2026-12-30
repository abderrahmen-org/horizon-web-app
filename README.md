# horizon-web-app

Horizon in the browser, built with React and Vite. Horizon is our university social network.

You can create an account, sign in, stay signed in after a refresh, and sign out. We build the rest card by card on [our board](https://github.com/orgs/abderrahmen-org/projects/1).

## Run it

Start Horizon with Docker Compose first, as [horizon-infra](https://github.com/abderrahmen-org/horizon-infra) explains. Then:

```bash
npm install
npm test
npm run dev      # then open http://localhost:5173
```

`npm run dev` shows your changes at once, and passes API calls on to http://localhost:8080. If your Horizon uses another address, set `HORIZON_URL` to it.

After every merge, CI publishes the Docker image `ghcr.io/abderrahmen-org/horizon-web-app`, with the tags `latest` and the commit it was built from.

## The folders

Both apps use the same layers in `src/`:

| Layer | What goes there | For example |
|---|---|---|
| `app` | start-up, who is signed in, moving between pages | `App.jsx` |
| `pages` | one screen each | `feed`, `people`, `profile` |
| `widgets` | big blocks made of the layers below | `post-card` |
| `features` | one thing a person can do each | `like-post`, `search-users` |
| `entities` | what Horizon is about: its data, its API calls and small parts of the screen | `user`, `post` |
| `shared` | code that knows nothing about Horizon's people and posts | `api`, `ui`, `lib` |

Two rules keep this tidy. `src/fsd.test.js` checks them every time the tests run:

1. A layer imports only from the layers below it.
2. From outside, a folder such as `entities/user` is imported only through its `index.js`.

The requests are agreed in [API.md](https://github.com/abderrahmen-org/horizon-infra/blob/main/docs/API.md), and the look in [DESIGN.md](https://github.com/abderrahmen-org/horizon-infra/blob/main/docs/DESIGN.md).
