# Contributing to SmartAttend AI

Thank you for helping improve SmartAttend AI.

## Before you start

- Create a feature branch from `main`.
- Keep changes focused on one issue or feature.
- Do not commit secrets, `.env` files, credentials, databases, or face-recognition datasets.
- Test frontend and backend changes before opening a pull request.

## Local setup

Run the Windows setup script:

```bat
setup.bat
start.bat
```

For backend work:

```bat
cd backend
.venv\Scripts\python.exe -m pytest
```

For frontend work:

```bat
npm run build
```

## Development workflow

1. Create a branch:

   ```bat
   git checkout -b feature/your-feature-name
   ```

2. Make and test your changes.
3. Review the diff:

   ```bat
   git diff --check
   git diff
   ```

4. Commit with a clear message and push the branch.
5. Open a pull request targeting `main`.

## Pull request expectations

- Describe the problem and the solution.
- Include screenshots for visible UI changes.
- Document environment or configuration changes.
- Add or update tests for behavior changes.
- Confirm that the frontend build and relevant backend tests pass.
- Request review before merging significant changes.

## Repository ownership

Repository owners and maintainers should review pull requests, protect the `main` branch, and manage collaborator access.
