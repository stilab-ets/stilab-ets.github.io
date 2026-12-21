# STIL on GitHub Pages

The github-pages-static branch adds a read-only build of the Vue frontend for https://stilab-ets.github.io/. The default build still uses Django.

## Preview locally

Use Node.js 22 and run these commands at the repository root.

```sh
npm ci
npm run build:pages
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:4173/. Each public route has a directory index for direct visits. Only dist is deployed.

## Review content before release

The JSON arrays in public/data are a snapshot of public information from https://ouniali.github.io/. They are independent of Django and do not sync automatically. Each record requires a unique id within its file. Edit the files and rebuild to update the site. All values are public. Keep private information out of this folder.

- publications.json contains 146 distinct normalized titles from /bibtex/data.bib through 2025. Check the bibliography for newer work and alternate editions.
- members.json includes 10 current members and 34 former students from /members/. The template groups master's degrees under MSC. Visiting and undergraduate roles are omitted. Verify affiliations, names and status before release. The homepage counts all listed members.
- awards.json contains 19 entries from /awards/. Personal awards are attributed to Ali Ouni. Paper co-recipients were unavailable. Rankings are excluded.
- courses.json contains four historical courses from /teaching/ through 2021.
- projects.json, researches.json, events.json and vacancies.json start empty. Add verified records to replace the empty states and zero counts. See src/services/MainAPI.ts and the corresponding Vue cards for fields. The research overview and expertise text come from the Vue translations.
- Login, dashboards, editing and project interest submissions require Django and are disabled in Pages mode. The existing scheduled Django workflow does not refresh the static data.

## Publish after review

1. Push the branch to the repository with a GitHub account allowed to update workflows.
2. In Settings → Pages, select GitHub Actions as the source.
3. Merge the reviewed branch into master. The Pages workflow publishes dist on a push to master. Review the deployment in Actions. Future changes to master also publish automatically.

GitHub's workflow guide is at https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages.
