# @repo/announcements

## 0.2.1

### Patch Changes

- Updated dependencies [b6c663d]
  - @repo/ui@0.6.0

## 0.2.0

### Minor Changes

- be84ed6: `AnnouncementBanner` and `fetchLatestAnnouncement` take a single `repoUrl` (the repository's GitHub issues API endpoint, e.g. `https://api.github.com/repos/<owner>/<repo>/issues`) in place of `owner` and `repo`. The `label` option and the `defaultLabel` export are removed; the label is always `announcement`.

### Patch Changes

- Updated dependencies [be84ed6]
  - @repo/ui@0.5.0

## 0.1.2

### Patch Changes

- Updated dependencies [5a31932]
  - @repo/ui@0.4.0

## 0.1.1

### Patch Changes

- 615271d: Trim source comments to the ones that carry context; no behavior change
- 615271d: Release the tarball with a real @repo/ui peer dependency range instead of workspace:^, so it installs outside the monorepo
- Updated dependencies [615271d]
  - @repo/ui@0.3.1

## 0.1.0

### Minor Changes

- 3093ac5: Add @repo/announcements with AnnouncementBanner, which shows the newest open announcement issue from a public GitHub repository
