"use client";

import { useState } from "react";

const initialCode = `// Write JavaScript code here and click "Run"

function greet(name) {
  console.log("Hello, " + name)
}

greet("Boss")
`;

function autoFixCodeText(text) {
  const lines = text.split("\n");

  const fixedLines = lines.map((line) => {
    // Remove trailing spaces
    let l = line.replace(/\s+$/g, "");

    // Convert tabs to two spaces
    l = l.replace(/\t/g, "  ");

    // Collapse 3+ spaces into 2
    l = l.replace(/ {3,}/g, "  ");

    // Add space before '{' if missing: `){` -> `) {`
    l = l.replace(/\)\{/g, ") {");

    const trimmed = l.trim();

    // Skip empty lines and comments
    if (!trimmed || trimmed.startsWith("//")) {
      return l;
    }

    // If line doesn't end with ;, {, } and is not a control structure, add ;
    const shouldSkipSemicolon =
      /[;{}]$/.test(trimmed) ||
      trimmed.startsWith("if ") ||
      trimmed.startsWith("if(") ||
      trimmed.startsWith("for ") ||
      trimmed.startsWith("for(") ||
      trimmed.startsWith("while ") ||
      trimmed.startsWith("while(") ||
      trimmed.startsWith("function ") ||
      trimmed.startsWith("function(");

    if (!shouldSkipSemicolon) {
      l = l + ";";
    }

    return l;
  });

  let fixedText = fixedLines.join("\n");

  // Simple bracket typo fixes
  fixedText = fixedText.replace(/\[\)/g, "[]");
  fixedText = fixedText.replace(/\(\]/g, "()");

  return fixedText;
}

function getHelpResponse(questionRaw) {
  const question = questionRaw.toLowerCase();

  if (!question.trim()) {
    return "Type your question first, then click 'Get Help'.";
  }

  if (question.includes("run")) {
    return 'To run your code, click the "Run" button. Anything you log with console.log will appear in the Console Output box.';
  }

  if (question.includes("error") || question.includes("bug")) {
    return "Read the error message in the console. Common problems: missing semicolons, wrong brackets, or using a variable before declaring it.";
  }

  if (question.includes("semicolon") || question.includes(";")) {
    return 'In JavaScript, most statements should end with a semicolon. Click "Auto Fix" to automatically add missing semicolons to simple lines.';
  }

  if (question.includes("bracket") || question.includes("brace") || question.includes("parentheses")) {
    return "Every opening bracket must have a matching closing one: (), {}, []. Auto-Fix can fix some common mistakes, but not all.";
  }

  if (question.includes("indent") || question.includes("space") || question.includes("format")) {
    return "Indentation makes code easier to read. Auto-Fix cleans trailing spaces, converts tabs to two spaces, and reduces extra spaces.";
  }

  if (question.includes("reset") || question.includes("clear")) {
    return "You can select all the text in the editor and paste new code anytime. There is no separate reset button.";
  }

  return "No predefined tip found for that. Try asking about: running code, errors, semicolons, brackets, or indentation.";
}

export default function Home() {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpInput, setHelpInput] = useState("");
  const [helpResponse, setHelpResponse] = useState("");

  const handleRun = () => {
    setOutput("");
    setError("");

    try {
      const logs = [];
      const originalLog = console.log;

      console.log = (...args) => {
        logs.push(args.join(" "));
        originalLog(...args);
      };

      // eslint-disable-next-line no-new-func
      const fn = new Function(code);
      fn();

      console.log = originalLog;

      if (logs.length === 0) {
        setOutput("Program finished with no console.log output.");
      } else {
        setOutput(logs.join("\n"));
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAutoFix = () => {
    const fixed = autoFixCodeText(code);
    setCode(fixed);
  };

  const handleGetHelp = () => {
    const resp = getHelpResponse(helpInput);
    setHelpResponse(resp);
  };

  return (
    <main className="page">
      <header className="top-bar">
        <div>
          <h1 className="title">Code Helper</h1>
          <p className="subtitle">
            Write code, run it, auto-fix basics, and ask for help.
          </p>
        </div>
        <button
          className="help-toggle-btn"
          onClick={() => setIsHelpOpen(true)}
        >
          Help
        </button>
      </header>

      <section className="editor-section">
        <label className="section-label">Editor</label>
        <textarea
          className="code-editor"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck="false"
        />
        <div className="button-row">
          <button className="primary-btn" onClick={handleRun}>
            Run
          </button>
          <button className="secondary-btn" onClick={handleAutoFix}>
            Auto Fix
          </button>
        </div>
      </section>

      <section className="console-section">
        <label className="section-label">Console</label>
        <div className="console-output">
          {error ? (
            <pre className="console-error">{error}</pre>
          ) : (
            <pre className="console-text">
              {output || "Console output will appear here."}
            </pre>
          )}
        </div>
      </section>

      {isHelpOpen && (
        <div className="help-overlay">
          <div className="help-panel">
            <div className="help-header">
              <h2>Help</h2>
              <button
                className="close-btn"
                onClick={() => setIsHelpOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="help-body">
              <label className="section-label">Ask for help</label>
              <textarea
                className="help-input"
                placeholder="Example: How do I fix missing semicolons?"
                value={helpInput}
                onChange={(e) => setHelpInput(e.target.value)}
              />
              <button className="primary-btn full-width" onClick={handleGetHelp}>
                Get Help
              </button>
              <div className="help-response-box">
                <label className="section-label">Tip</label>
                <p className="help-response-text">
                  {helpResponse || "Ask a question to see a predefined tip."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
