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

### File storage

Uploads go to any S3-compatible provider. Add these to `.env` (see `.env.example`).

| Name | Value |
| --- | --- |
| `STORAGE_ENDPOINT` | Provider endpoint without the bucket name, such as `https://lon1.digitaloceanspaces.com` |
| `STORAGE_BUCKET` | Bucket name |
| `STORAGE_ACCESS_KEY_ID` | Access key |
| `STORAGE_SECRET_ACCESS_KEY` | Secret key |

Two settings are optional. `STORAGE_REGION` defaults to `us-east-1`, and AWS S3 buckets elsewhere need their own region. `STORAGE_PUBLIC_URL` overrides the base address of uploaded files, for a CDN or custom domain.

Uploaded files are publicly readable, so the bucket has to allow `public-read` objects.

Files already uploaded to another provider have to be copied to the new bucket under the same names with public read access, and the URLs saved in the database have to be updated.

### GIT commits

Commits not inline with conventional commits would be rejected.

[Git conventional commits](https://www.conventionalcommits.org/en/v1.0.0/#summary)

### Note

To ensure consistenc, use lowercase for all files and folders naming
