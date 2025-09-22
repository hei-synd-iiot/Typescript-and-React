---
hide:
  - navigation
---

# Typescript and React

## Introduction

!!! goals "In this hands-on you will learn the syntax of the Typescript programming language and the basic concepts of the React web framework."

    - You are able to develop **simple progressive web applications** using **Typescript** and **React**.
    - You have chosen an **IDE** for developing **Typescript** applications for yourself and know how to use it.

Note that this course is not a complete and comprehensive guide to the TypeScript programming language. It’s designed to provide a basic understanding of TypeScript and help you 
get started. If you want to learn more about TypeScript, you can refer to the official documentation and other online resources. This guide is not for beginners, but for people 
with some decent programming experience.

!!! duration "The hands-on should be completed in 2-4 hours"
    As this is a repetition of the theory session, the time to spend on this should not exceed **4 hours**.

??? tip "Read tips, they are really useful!"
    Through this hands-on, we provide **useful tips** that might help you during the project. These tips are always provided in boxes like this one.

??? important "Always read the information in these boxes and keep it in mind."
    **Indispensable information** that you will need to keep in mind as you will use that often during the project is always provided in red boxes like this one.

??? task "Complete all tasks"
    The basic idea of this document is to get you started on the Go syntax and additionally instruct you how to install a Go development environment on your computer. So there are 
    tasks in this document that you should complete. These tasks are always provided in boxes like this one.

??? feedback "If you have any questions, need help or found an error, don't hesitate to contact me."
    I will be happy to help you. Just write an email to <a href="mailto:michael.clausen@hevs.ch">michael.clausen@hevs.ch</a> with your feedback.

??? downloads "Downloads"
    - [Slides](downloads/TypescriptAndReact.pdf): PDF version of the slides used in the theory session.

### Typescript vs. Javascript

JavaScript has been the backbone of web development for decades. It powers everything from simple websites to complex web applications. However, as applications grew in size and 
complexity, developers began to encounter limitations in JavaScript’s dynamic nature. Enter TypeScript, a statically typed superset of JavaScript developed by Microsoft, designed 
to address these challenges while maintaining full compatibility with JavaScript.

This chapter explores the key differences between JavaScript and TypeScript, and why TypeScript is increasingly becoming the preferred choice for professional development teams.

#### What Is JavaScript?

JavaScript is a **dynamic**, **interpreted language** primarily used for client-side scripting. It allows developers to create interactive web pages and is supported by all 
modern browsers. Its flexibility and ease of use have made it ubiquitous in web development.

However, JavaScript’s dynamic typing and lack of compile-time checks can lead to runtime errors, making large-scale applications harder to maintain and debug.

#### What Is TypeScript?

TypeScript is a **statically typed superset of JavaScript**. It adds optional types, interfaces, and other features that help developers write more robust and maintainable code. 
TypeScript code is transpiled into JavaScript, meaning it can run anywhere JavaScript runs.

Key features include:

* Static typing
* Type inference
* Interfaces and enums
* Advanced tooling and editor support
* Better refactoring capabilities
* Support for modern JavaScript features (ES6+)

#### Why TypeScript Is a Better Choice

* **Early Error Detection**: 
  TypeScript catches errors at compile time, reducing the likelihood of runtime failures. This is especially valuable in large codebases where bugs can be hard to trace.
* **Improved Code Quality**:
  Static typing enforces contracts between components, making the code more predictable and easier to understand.
* **Better Tooling**:
  TypeScript integrates seamlessly with modern IDEs like Visual Studio Code, offering features like autocompletion, type checking, and intelligent refactoring.
* **Scalability**:
  TypeScript’s structure and typing system make it ideal for large teams and enterprise-level applications. It encourages modular, maintainable code.
* **Modern JavaScript Features**:
  TypeScript supports the latest ECMAScript features and transpiles them for compatibility with older browsers, allowing developers to use cutting-edge syntax safely.
* **Community and Ecosystem**:
  TypeScript has a rapidly growing community and is widely adopted in frameworks like Angular, NestJS, and even in React projects.

### History of the Typescript

TypeScript was created by **Microsoft** and first released in **October 2012**. The language was designed by Anders Hejlsberg, the architect behind Turbo Pascal, Delphi, and C#. 
His experience in designing scalable, statically typed languages was instrumental in shaping TypeScript.

The goal was clear: **to provide a statically typed superset of JavaScript** that could be compiled down to plain JavaScript, allowing developers to catch errors early and write 
more maintainable code.

Initially, TypeScript faced skepticism. JavaScript developers were wary of adding complexity to their workflow. However, TypeScript’s compatibility with existing JavaScript code 
and its gradual typing system made it easy to adopt incrementally.

The turning point came when **Angular 2** adopted TypeScript as its primary language in 2016. This endorsement by Google gave TypeScript credibility and visibility in the 
developer community.

**Key Milestones in TypeScript’s Evolution**:

* _2012_: TypeScript 0.8 released — basic type annotations, classes, and modules.
* _2014_: TypeScript 1.0 — official stable release.
* _2016_: Angular 2 adopts TypeScript — major boost in popularity.
* _2018_: TypeScript 3.0 — introduces tuples with labels, project references.
* _2020_: TypeScript becomes one of the top languages on GitHub.
* _2022_+: Continued growth with features like template literal types, improved inference, and tighter integration with modern frameworks (React, Vue, etc.).

TypeScript is now used by companies like Microsoft, Google, Slack, Airbnb, and Asana. It powers major frameworks and libraries, and is supported by all major IDEs. Its popularity 
continues to grow, with millions of developers using it daily.

##  Setting up Typescript

Before you can start building applications with TypeScript, you need to set up your development environment. This chapter walks you through the essential tools and steps 
required to get started with TypeScript, from installing Node.js to configuring your code editor.

To develop with TypeScript, you’ll need:

* Node.js (which includes npm, the Node package manager)
* A code editor (Visual Studio Code is highly recommended)
* TypeScript compiler (installed via npm)

### Installing Node.js and npm

**Node.js** is a JavaScript runtime that allows you to run JavaScript (and TypeScript) outside the browser. **npm** is included with Node.js and is used to install packages like 
TypeScript.

**Steps**:

* Go to the Node.js official website
* Download the LTS (Long Term Support) version for your operating system (Windows, macOS, or Linux).
* Run the installer and follow the prompts.
* To verify installation, open a terminal or command prompt and run:
  ```
  node -v
  npm -v
  ```
  You should see version numbers for both.

### Installing the TypeScript Compiler

With Node.js and npm installed, you can now install TypeScript globally:
```
npm install -g typescript
```

To confirm the installation, run:

```
tsc -v
```

You should see the TypeScript compiler version.

### Hello World

In order to create a new Typescript project, just type 
```
tsc --init
```
This will create a file called `tsconfig.json` in the current working directory with all settings for the Typescript compiler.

```json linenums="1" title="tsconfig.json"
--8<-- "examples/HelloWorld/tsconfig.json"
```

Now you can create a simple "Hello World" program in the file `hello.ts`:
```typescript linenums="1" title="hello.ts"
--8<-- "examples/HelloWorld/hello.ts"
```

In order to compile the program, type
```
tsc hello.ts
```

This will generate a JavaScript program (`hello.js`) from the Typescript source code. In this case it looks like this:
```javascript linenums="1" title="hello.js"
--8<-- "examples/HelloWorld/hello.js"
```

As you can see, all type information (the constant `hello` of type `string`) has been removed by the compiler to generate valid JavaScript code, but the type information 
is checked during compilation and the compiler would generate warnings or errors if the code is not correct. This saves a lot of time during development, as errors are catched 
during compilation time rather than during runtime.

??? task "Install Node, npm and Typescript and test your setup"
    Install Node, npm and Typescript on your computer and ensure that a simple "Hello World" program runs successfully. If you encounter any issues during the installation or setup 
    process, don't hesitate to ask for help. We take it as given after this task that you have successfully installed Go on your computer and are ready to start development anytime.

Typescript can be either run using `tsc` (the Typescript compiler) if you are using a text editor or IDE, this can be automated using either the IDE itself or using a task 
runner like `gulp` or `grunt`. GoLand for example has built-in support for Typescript and can automatically compile Typescript files on save and Visual Studio Code can do the same
using the `Tasks: Run Build Task` command. Many other IDEs also have built-in support for Typescript or can be extended using plugins, so please check the documentation of your 
IDE of choice how Typescript can be integrated.

## Basic Syntax

### Variables

In Typescript, **variables** are explicitly declared and used by the compiler to e.g. check type-correctness of function calls.

The `let` statement declares a variables.

Here are a few basic examples of variables in Typescript: 

```typescript linenums="1"
--8<-- "examples/Variables.ts"
```

1. The `let` keyword declares a variable. In this case the type is explicitly set to `bool`, but it could also be inferred by the compiler from it's initial value.
2. Here we declare a variable of type `number`. We do not specify the type explicitly, but the compiler will infer the type using the initial value provided.
3. A basic `string` variable. Note that variables always are mutable.
4. List are declared using square brackets. Here we declare a list of numbers here. Again the type is optional and inferred by the compiler if not provided.
5. Tuplets are an easy way to group values of different types together. Here we declare a tuplet with a string and a number.
6. Enumerations are a way to define a set of named constants. Here we define an enumeration for three different colors.
7. Here we create a variable of the enumeration type and assign it a value. Again the type is optional and inferred by the compiler if not provided.
8. 'any' is a special type that can hold any value. It is generally not recommended to use 'any' as it defeats the purpose of using Typescript, but it can be useful in some 
   scenarios, especially when working with third-party libraries or legacy code.
9. A variable of type 'any=' can hold any value, and the type can change at runtime.
10. Using the keyword 'function', we can define functions. Here we define a function that outputs a warning message to the console. The function does not return any value, so the 
    return type is 'void'.

??? important "Typescript is a statically typed language."
    Typescript is a **statically typed** language, which means that variable types are known at compile time. This allows the compiler to catch type-related errors early in the 
    development process, improving code reliability and maintainability. For backward compatibility, Typescript also supports dynamic typing using the `any` type, but its use is 
    generally discouraged in favor of static types.

??? important "Typescript uses type inference."
    Typescript supports **type inference**, which allows the compiler to infer the type of a variable based on its initialization value. This reduces the need for explicit type 
    declarations and makes the code more concise and readable.

### Constants

Typescript supports **constants** of any type.

Constants are declared like variables, but with the `const` keyword instead of `let`.

```typescript linenums="1"
--8<-- "examples/Constants.ts"
```

1. `const` declares a constant value.
2. `const` declaration can use type inference as well.
3. A `const` statement can appear anywhere a `let` statement can.
4. Lists can be constants as well. In that case, the list itself is constant, but the elements of the list can be changed.

Typescript provides the following built-in numeric constants like `Math.PI`, `Math.E`, and `Math.SQRT2` in the `Math`object.

??? important "Typescript constants are immutable."
    Typescript constants are immutable values that cannot be changed or reassigned once they are declared. This immutability ensures that constants retain their values throughout 
    the program's execution, making them suitable for defining fixed values that should not be modified.

### Loops

Typescript offers many ways to loop, but the most common one is the `for` loop.

Here are some basic types of `for` loops:

```typescript linenums="1"
--8<-- "examples/For.ts"
```

1. The most basic type, with a single condition.
2. A classic initial/condition/after for loop.
3. Another way of accomplishing the basic “do this N times” iteration is range over an integer.
4. `for` without a condition will loop repeatedly until you `break` out of the loop or `return` from the enclosing function.
5. You can also `continue` to the next iteration of the loop.

??? output "Program output"
    ```
    0
    1
    2
    3
    4
    1
    2
    3
    4
    a 1
    b 2
    c 3
    ```

`while` loops are also supported in Typescript:

```typescript linenums="1"
--8<-- "examples/While.ts"
```

1. A basic `while` loop.
2. Using `do` allows you to execute the loop body before checking the condition.

??? output "Program output"
    ```
    0
    1
    2   
    3
    4
    0
    1
    2
    3
    4
    ```

!!! important "Typescript has multiple looping constructs: `for`, `for ... of`, `for ... in`, and `while`."

### If/Else

Branching with `if` and `else` in Typescript is straight-forward and similar to other languages like C/C++ or Java.

Here are some basic examples:

```typescript linenums="1"
--8<-- "examples/IfElse.ts"
```

1. Here’s a basic example.
2. You can have an `if` statement without an `else`.
3. Logical operators like `&&` and `||` are often useful in conditions.

??? output "Program output"
    ```
    7 is odd
    8 is divisible by 4
    either 8 or 7 are even
    ```

### Switch

**Switch** statements express conditionals across many branches.

The switch statement in TypeScript (and JavaScript) is used to execute one block of code among many options, based on the value of an expression.

Here are some basic examples:

```typescript linenums="1"
--8<-- "examples/Switch.ts"
```

??? output "Program output"
    ```
    This is an apple.
    ```

### Functions

**Functions** are fundamental building blocks in any programming language. In TypeScript, functions are enhanced by static typing, allowing you to specify the types of parameters, 
return values, and even the structure of functions themselves. This chapter explores how to write, type, and use functions effectively in TypeScript.

We’ll learn about functions with a few different examples:

```typescript linenums="1"
--8<-- "examples/Functions.ts"
```

1. Functions can be declared with specific types for parameters and return values.
2. Functions can also be defined as expressions and assigned to variables. They are called anonymous functions when they are not named.
3. Arrow functions provide a more concise syntax for writing functions, especially for simple operations.
4. Parameters can be optional (?) or have default values.
5. The greeting parameter is optional. If it is not provided, it will be set to the default`Hello`.
6. The first parameter is optional too, if not provided, it will be set to `undefined` and the code inside the function has to handle that case.
7. Variadic functions can be defined using the `...` syntax. Here we define a function that takes a variable number of numeric arguments and returns their sum.
8. Calculating the sum of 1, 2 and 3 using the variadic function.

??? output "Program output"
    ```
    6
    ```

??? important "Typescript functions are first-class citizens."
    Functions in Typescript are first-class citizens, meaning that functions can be assigned to variables, passed as arguments to other functions, and returned from other 
    functions. This flexibility allows you to work with functions in a similar way to other data types, making functions a powerful and versatile feature of the language.

### Interfaces

In TypeScript, **interfaces** are a powerful way to define the structure of objects, ensuring your code is both robust and readable. Interfaces help you describe the shape of data, 
enforce contracts in your code, and enable better tooling and error checking.

An interface in TypeScript defines the **expected structure of an object**. It specifies the **properties** and their types, but does not provide implementation. 

```typescript linenums="1"
--8<-- "examples/Interfaces.ts"
```

1. Interfaces are defined using the `interface` keyword. Here we define an interface `Person`.
2. Note that in TypeScript, interface can contain not only methods, but also attributes. In this case a Person has a `firstName` and an `lastName`.
3. An interface can extend another interface, inheriting its properties and methods. Here we define an interface `Jumper` that extends the `Person` interface.
4. The `Jumper` interface adds a new method `jump()` to the `Person` interface.
5. Here we define a function that takes a `Person` as an argument and prints the person's full name. The function can accept any object that implements the `Person` interface.
6. As in Go, interfaces can be implemented implicitly or explicitly as known from classic object-oriented programming languages. Here we instantiate an object that implements 
   the `Jumper` interface implicitly.
7. This code compiles because the object implicitely implements the `Person` interface.
8. Here we cast the object to the `Jumper` interface and call the `jump()` method. If the object did not implement the `Jumper` interface, this would result in a compile-time 
   error.

??? output "Program output"
    ```
    Hello, Jane Doe
    Jumping!
    ```

??? important "Typescript interfaces are named collections of method signatures and **attributes**."
    


