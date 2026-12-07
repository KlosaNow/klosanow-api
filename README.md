# Klosanow API

Houses all Klosanow API codes

#### To install

checkout of master into <devname-branchName> and run `yarn install`

#### To run

run `yarn run dev` or `npm run dev` to start the dev server

### To install

run `yarn add` <packagename>

### To uninstall

run `yarn remove` <packagename>

### Environment

Copy `.env.example` to `.env` and fill in the values.

File storage works with any S3-compatible provider. Switching providers only needs new `STORAGE_*` values. Files already uploaded have to be copied to the new bucket under the same names, and the URLs saved in the database have to be updated.

### Deployment

Pushing to `development` builds a Docker image, pushes it to a container registry and restarts the service on the server over SSH. Set these in the GitHub repository settings.

| Name | Type | Value |
| --- | --- | --- |
| `REGISTRY` | variable | Registry host, such as `registry.digitalocean.com` |
| `IMAGE_REPOSITORY` | variable | Path inside the registry, such as `my-registry/backend` |
| `REGISTRY_USERNAME` | secret | Registry username |
| `REGISTRY_PASSWORD` | secret | Registry password or access token |
| `HOST`, `PORT`, `SSHKEY` | secret | SSH connection details |
| `USERNAME` | secret | User that copies the compose file |
| `USERNAME_MAIN` | secret | User that pulls the image and restarts the service |

The server needs Docker, Docker Compose, a `klosanow-api` systemd service and a `.env` file in `/home/node/app/backend`.

### GIT commits

Commits not inline with conventional commits would be rejected.

[Git conventional commits](https://www.conventionalcommits.org/en/v1.0.0/#summary)

### Note

To ensure consistenc, use lowercase for all files and folders naming
