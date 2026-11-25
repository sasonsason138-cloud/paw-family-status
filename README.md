# PAW family status

`status.json` says which PAW family apps have a public Google Play page.
A GitHub Action checks every 6 hours (and the date changes once a day, which keeps
the scheduled job active). The apps read
`https://sasonsason138-cloud.github.io/paw-family-status/status.json`
at run time, so a newly released app gets its "Get" link in every app with no new version.
Rules: see `C:\Users\kfirs\PAW-family\README.md`.
