# PAW family status

`status.json` says which PAW family apps have a public Google Play page.
A GitHub Action checks every 6 hours (and the date changes once a day, which keeps
the scheduled job active). The apps read
`https://sasonsason138-cloud.github.io/paw-family-status/status.json`
at run time, so a newly released app gets its "Get" link in every app with no new version.
Rules: see `C:\Users\kfirs\PAW-family\README.md`.

`family.json` + `icons/` are the family list itself. Apps that use `liveExtras` (pawLive.ts) add any app
that they do not have built in, so a new family member appears with no new version.
