# Code Helper - Next.js Assignment

A simple web app built with Next.js that lets the user:

- Write JavaScript code in a code editor
- Run the code and see console output or errors
- Automatically fix basic issues (semicolons, spaces, indentation, simple brackets)
- Ask for help in a side panel that answers using predefined tips and keyword matching

## Tech Stack

- Next.js (App Router)
- React (client components and hooks)
- Plain CSS (in `app/globals.css`) for styling

## Features

### 1. Code Editor + Run Button

- The editor is a `<textarea>` that holds JavaScript code.
- "Run" button executes the code in the browser using the `Function` constructor.
- `console.log` calls are captured and displayed in the console section.
- Errors are caught in a `try/catch` block and shown in a red error area.

### 2. Auto-Fix Button

When "Auto Fix" is clicked, code is processed line by line by `autoFixCodeText` with simple rules:

- Remove trailing spaces from each line
- Convert tab characters to two spaces
- Collapse 3+ spaces into 2 spaces
- Ensure a space before `{` when it's written as `){`
- Add missing semicolons for simple lines (that:
  - are not empty
  - are not comments
  - do not already end with `;`, `{`, `}`
  - are not obvious control structures like `if`, `for`, `while`, or `function`)
- Fix a couple of common bracket typos:
  - `[])` → `[]`
  - `([)` → `()`

These rules are intentionally simple and safe for a demo.

### 3. Help Panel (Keyword-Based)

- A "Help" button in the top-right opens a side panel (modal).
- User types a question and clicks "Get Help".
- The app checks the question string for keywords and returns predefined tips.

Example keywords and responses:

- Contains `"run"` → explains how to use the Run button and where output appears
- Contains `"error"` or `"bug"` → tips about reading error messages
- Contains `"semicolon"` or `";"` → explains semicolons and mentions Auto Fix
- Contains `"bracket"`, `"brace"`, or `"parentheses"` → explains matching pairs (), {}, []
- Contains `"indent"` or `"space"` → explains formatting rules Auto Fix applies
- Contains `"reset"` or `"clear"` → explains how to replace code in the editor

If no keyword matches, a generic message is shown:  
`No predefined tip found for that. Try asking about: running code, errors, semicolons, brackets, or indentation.`

## State Management

State is managed with React hooks in `app/page.js`:

- `code`: current text in the editor
- `output`: console output after running code
- `error`: last runtime error message (if any)
- `isHelpOpen`: whether the help panel is visible
- `helpInput`: the text the user types in the help box
- `helpResponse`: the latest predefined tip returned by the keyword matcher

The logic is kept inside a single page for clarity and easier review.

## How to Run the Project

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_GITHUB_USERNAME/code-helper.git
   cd code-helper
