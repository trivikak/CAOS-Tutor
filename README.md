# CAOS Tutoring Site

## Purpose

The goal of this site is to build on the FOCS and Signals & Systems tutoring sites and bring the same kind of support to CAOS. Students can use it to review a topic from class, work through an example at their own pace, and try a few problems to see what they understand.

## Implemented features

- **Learning mode** covers computer architecture, C, assembly, and operating systems in 12 sections. Each section starts with an overview and breaks the material into shorter lessons. Use the sidebar to find a topic, follow the worked example, and mark the lesson as read when you finish.
- **Practice** has a multiple-choice check for each of the 51 overviews and lessons. A correct first answer marks the check as solved. If you miss it, you can read the explanation and try a different question on the same concept. If you get stuck on the follow-up, the site gives you a hint and lets you try again. An unfinished follow-up is saved so you can come back to it later.
- **My notes** gives each lesson its own scratchpad. You can trace an example, jot down a question for office hours, or save a reminder for your next study session.
- **Projects** has downloadable C starters for a bitwise toolkit, a miniature shell, a concurrent work queue, and a TCP echo service. Run the starter with your own compiler and use the checklist to track what you have finished. The POSIX projects need Linux, macOS, or WSL. Project steps are self-assessed.
- **My progress** shows which lessons you have read, which checks you have solved, and how many project steps you have completed. Notes and progress are saved in the browser on the device you are using. Use **Export notes & progress** to download a JSON copy.

The frontend also includes interactive visual components for topics like binary numbers, full adders, pointer arithmetic, and parallel speedup. The current Learn view shows the lesson text and worked example. The visual components are in `frontend/src/LessonVisual.tsx`.

## Frontend Stack

- React
- TypeScript
- Vite
- Vitest for frontend tests

## Run locally

Install Node.js and npm, then run these commands from the repository root.

```sh
npm --prefix frontend install
npm run dev
```

Open the address printed by Vite, usually [CAOS Tutor](http://127.0.0.1:5173/). The site runs locally in your browser.

## Working on the site

- Update the section overviews and project starters in `frontend/src/course.ts`.
- Update individual lessons and their first practice questions in `frontend/src/subtopics.ts`. The first question for each section overview is in `course.ts`.
- Add or edit follow-up questions in `frontend/src/practiceQuestions.ts`. Use the same lesson ID so the site can find the right question after a missed check.

From the repository root, use these commands to run the frontend tests and build the site.

```sh
npm --prefix frontend run test:run
npm --prefix frontend run build
```

To run just the Practice tests, use `npm --prefix frontend run test:run -- src/Practice.test.tsx`.

## Code formatting

- Run `npm --prefix frontend run format` from the repository root to format the source and configuration files.
- Run `npm --prefix frontend run format:check` to check formatting without changing files.
