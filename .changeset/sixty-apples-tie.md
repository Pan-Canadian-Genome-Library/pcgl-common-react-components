---
"@repo/announcements": minor
---

`AnnouncementBanner` and `fetchLatestAnnouncement` take a single `repoUrl` (the repository's GitHub issues API endpoint, e.g. `https://api.github.com/repos/<owner>/<repo>/issues`) in place of `owner` and `repo`. The `label` option and the `defaultLabel` export are removed; the label is always `announcement`.
