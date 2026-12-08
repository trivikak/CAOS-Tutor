# CAOS Tutoring Site

## Purpose

The goal of this site is to build upon the FOCS and Signals & Systems sites to create a tutoring site for a new course--CAOS. Ultimately, the working site should guide students in their learning and provide practice problems, serving as a resource to reinforce class concepts.

## Implemented features

- **Learning mode** organizes computer architecture, C, assembly, and operating systems into 12 sections. Each lesson includes guided notes, worked examples, and key points. Students can check off lessons as read when they complete them. 
- **Interactive visuals** appear below the worked example on each topic's overview and on relevant subtopics. Students can flip bits, test a full adder, inspect pointer arithmetic, or adjust processor counts to see the effect on speedup. Step-through diagrams cover instruction execution, address translation, processes, synchronization, and data flow.
- **Practice** provides multiple-choice checks with optional hints, explanations, and answer verification.
- **My notes** saves a scratchpad for each lesson in the current browser. Students can use the space to save questions or to do work for practice problems.
- **Projects** provides downloadable C starters and self-assessment checklists for a bitwise toolkit, miniature shell, concurrent work queue, and TCP echo service. Autograding has not been implemented yet, but may be a future feature.
- **My progress** tracks lessons read, checks solved, and project steps completed.

## Frontend Stack

- React
- TypeScript
- Vite

## Run locally

```sh
npm --prefix frontend install
npm run dev
```

Open [CAOS Tutor](http://127.0.0.1:5173/) once Vite starts.

## Code formatting

- From the repository root, run `npm --prefix frontend run format` to format the source and configuration files
- Run `npm --prefix frontend run format:check` to check formatting without changing files
