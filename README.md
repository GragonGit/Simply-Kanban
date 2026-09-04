# Simply Kanban
[![Simply Kanban](https://img.shields.io/badge/Visit_Now-Simply_Kanban-f59e0b?style=for-the-badge)](https://gragongit.github.io/Simply-Kanban/)

<img width="2507" height="1216" alt="image" src="https://github.com/user-attachments/assets/2dac38dd-0e22-4057-8dc5-2c663f4f0e77" />


A lightweight Kanban board for GitHub repositories. It reads and
writes the issues of that repo directly meaning no separate data model, no
synchronization, no backend.

**Your data stays with you!**

## How it works

- **Columns = labels.** Each column corresponds to a `status:*` label. Moving
  a card changes the issue's label via the API. Issues without a status label
  automatically land in "To Do".
- **No backend.** The app runs entirely in the browser (Nuxt without SSR) and
  talks directly to the GitHub REST API via [Octokit](https://github.com/octokit/rest.js).
- **Auth via Personal Access Token.** No OAuth server needed. The token is
  stored only locally in the browser (`localStorage`).
- **Order within a column is not saved** – GitHub issues have no native
  sorting field. Only the column (the status) is persisted.

<img width="427" height="475" alt="image" src="https://github.com/user-attachments/assets/fbe6f13d-2acd-40f0-9a30-49403bd8fb86" />



## Creating a Personal Access Token

1. Open [github.com/settings/tokens?type=beta](https://github.com/settings/tokens?type=beta)
2. "Generate new token" → **Fine-grained token**
3. Repository access → **Only select repositories** → choose your repo
4. Under "Repository permissions": **Issues → Read and write**
5. Generate the token and enter it in the app

The token doesn't need any further permissions.

## Connecting a Repository

Open [Simply Kanban](https://gragongit.github.io/Simply-Kanban/) and add your repository by entering your username, repository name and the PAT as described above.

<img width="430" height="420" alt="image" src="https://github.com/user-attachments/assets/253f87eb-43ff-4685-a60e-588aa4523ab9" />

## The GitHub API is slow

Changes in on the Kanban Board do apply.
However, due to the GitHub API being slow these changes may not be visible immediately.
It usually only takes a couple of seconds but please be aware that it may take some time before the board is synced.

---

Start your Kanban Journey now.

[![Simply Kanban](https://img.shields.io/badge/Visit_Now-Simply_Kanban-f59e0b?style=for-the-badge)](https://gragongit.github.io/Simply-Kanban/)
