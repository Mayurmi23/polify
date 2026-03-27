A lightweight collection of custom implementations of commonly used JavaScript String methods, built from scratch to demonstrate core language fundamentals and internal working mechanisms.

📖 Overview

This repository provides manual implementations (polyfills) of popular string methods such as:

startsWith()
endsWith()
replaceAll()

These implementations are designed for learning and interview preparation, helping developers understand how native JavaScript methods operate internally.

✨ Features
Clean and minimal implementations
Focus on core JavaScript concepts (loops, indexing, slicing)
Beginner-friendly and easy to understand
Useful for frontend interview preparation
📦 Implemented Methods
🔹 myStartsWith(searchString, position)

Checks whether a string begins with the specified substring from a given position.

🔹 myEndsWith(searchString)

Determines whether a string ends with the specified substring.

🔹 myReplaceAll(search, replacement)

Replaces all occurrences of a substring with a new value using iterative logic.

🔹 myConsole()

Custom helper method to log string values to the console.

🧪 Usage
require("./polyfills"); // if separated into a file

let str = "Hello JavaScript";

console.log(str.myStartsWith("Hello", 0)); // true
console.log(str.myEndsWith("Script"));     // true
console.log("aabbcc".myreplaceAll("a", "x")); // xxbbcc
"Debugging".myConsole(); // Debugging
⚠️ Disclaimer
These implementations are not fully ECMAScript-compliant.
Intended strictly for educational purposes.
Avoid overriding native prototypes in production environments.
