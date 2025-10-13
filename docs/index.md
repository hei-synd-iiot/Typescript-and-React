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

## Basic Typescript Syntax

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

!!! important "Typescript interfaces are named collections of method signatures and **attributes**."

### Classes

In TypeScript, classes are used to define the structure and behavior of objects in an object-oriented way. They support features like inheritance, encapsulation, and polymorphism, 
making it easier to organize and reuse code. You can define properties, methods, constructors, and use access modifiers (`public`, `private`, `protected`) to control visibility. 
TypeScript also allows classes to implement interfaces and extend other classes for more flexible design patterns.

```typescript linenums="1"
--8<-- "examples/Classes.ts"
```

1. Classes are defined using the `class` keyword. Here we define a class `Animal`.
2. The class has a property `name` of type `string`. The property is declared as `private`, which means it can only be accessed within the class itself. Additionally, the property 
   is marked as `readonly`, which means it can only be assigned a value once, either at the point of declaration or within the constructor.
3. The `constructor` method is a special method for creating and initializing an object created with a class. Here we define a constructor that takes a `name` parameter and assigns 
   it to the `name` property of the class.
4. The class has a method `move()` that takes the distance to move as a prameter. The method is declared as `public`, which means it can be accessed from outside the class. The 
   parameter has a default value of `0`, which means that if no value is provided when the method is called, it will default to `0`.
5. Here we define an object `Dog` that is an instance of the `Animal` class. We pass the name `Dog` to the constructor.
6. We call the `move()` method on the `Dog` object, passing `10` as the distance to move.

!!! important "Typescript supports **object-oriented programming**."

### Embedding Typescript into HTML

To embed TypeScript into an HTML page, you typically write your TypeScript code in a `.ts` file and compile it to JavaScript using the TypeScript compiler (`tsc`). The resulting 
`.js` file is then included in your HTML using a `<script>` tag. You can also use bundlers like Webpack or tools like Vite for more complex setups.

```typescript linenums="1" title="script.ts"
--8<-- "examples/Embed/script.ts"
```

This file will be compiled to JavaScript using the TypeScript compiler:

```bash
tsc script.ts
```

The resulting `script.js` file will look like this:

```javascript linenums="1" title="script.js"
--8<-- "examples/Embed/script.js"
```

You can then include the compiled JavaScript file in your HTML page like this:

```html linenums="1" title="index.html"
--8<-- "examples/Embed/index.html"
```

The `<script>` tag includes the compiled JavaScript file, allowing the TypeScript code to run in the browser. 
The `defer` attribute ensures that the script is executed after the HTML document has been fully parsed. This is required because the script accesses the DOM elements, which need 
to be loaded before the script runs.

!!! important "TypeScript can be embedded into HTML via a `<script>` tag with a `src` attribute pointing to the compiled JavaScript file."

??? tip "Using the `defer` attribute in the `<script>` tag is a good practice."
    The `defer` attribute ensures that the script is executed after the HTML document has been fully parsed. This is particularly important when the script interacts with DOM 
    elements, as it guarantees that those elements are available when the script runs.

### Modules

Modules in TypeScript are a way to organize and encapsulate code into separate files, allowing for better maintainability and reusability. Each module can export variables,
functions, classes, or interfaces, which can then be imported and used in other modules. This helps to avoid global namespace pollution and makes it easier to manage dependencies 
between different parts of an application.

Here’s a simple example of how to create and use modules in TypeScript:

First you need to enable module support in your `tsconfig.json` file by setting the `module` option to a module system like `commonjs`, `es6`, or `amd`.

```json linenums="1" title="tsconfig.json"
--8<-- "examples/Modules/tsconfig.json"
```

1. The `target` option specifies the JavaScript version to which TypeScript code will be compiled. Here it is set to `es2016`. This means that the TypeScript compiler will 
   generate JavaScript code that is compatible with ECMAScript 2016.
2. The `module` option specifies the module system to be used in the compiled JavaScript code. Here it is set to `es6`, which means that the TypeScript compiler will generate 
   JavaScript code that uses the ECMAScript 2015 (ES6) module syntax. This allows you to use `import` and `export` statements in your TypeScript code, which will be translated to 
   the corresponding ES6 module syntax in the generated JavaScript code. Modern Browsers support ES6 modules natively, making it a good choice for web development.

Now we can create a module in a file called `utils.ts`:

```typescript linenums="1" title="utils.ts"
--8<-- "examples/Modules/utils.ts"
```

In this file, we define the function `add` in a class called `Calculator` and export that class using the `export` keyword.

!!! important "In TypeScript, the `export` keyword is used to make variables, functions, classes, or interfaces available for use in other modules."

Now we can import and use the `Calculator` class in another file called `main.ts`:

```typescript linenums="1" title="main.ts"
--8<-- "examples/Modules/main.ts"
```

!!! important "In TypeScript, the `import` keyword is used to bring in variables, functions, classes, or interfaces from other modules."

In this file, we import the `Calculator` class from the `utils` module using the `import` statement. We then create an instance of the `Calculator` class and use its `add` method
to add two numbers and display the result in the console.

To compile the TypeScript files, you can run the following command in the terminal:

```bash
tsc
``` 

This will compile both `utils.ts` and `main.ts` into JavaScript files (`utils.js` and `main.js`) in the same directory.

If you want to embed the compiled JavaScript into an HTML file, you can create an `index.html` file like this:

```html linenums="1" title="index.html"
--8<-- "examples/Modules/index.html"
```

??? important "When using ES6 modules in the browser, the `<script>` tag must have the `type="module"` attribute."
    This attribute tells the browser to treat the script as a module, enabling the use of `import` and `export` statements within the script. Without this attribute, the browser 
    will not recognize the module syntax, leading to errors when trying to import or export functionality.

### Union Types

**Union types** in TypeScript allow you to define a variable that can hold multiple types. This is useful when a value can be of different types, and you want to ensure type safety
while still allowing flexibility.

Here’s a simple example of how to use union types in TypeScript:

```typescript linenums="1"
--8<-- "examples/Union.ts"
```

1. The second parameter `padding` is defined as a union type, which means it can be either a `string` or a `number`.
2. Inside the function, we check the type of `padding` using the `typeof` operator. If `padding` is a `number`, we create a string of spaces with that length. 
3. If `padding` is a `string`, we use it directly.
4. If `padding` is neither a `string` nor a `number`, we throw an error.

??? important "Union types are defined using the `|` operator."
    The `|` operator is used to define union types in TypeScript. It allows you to specify that a variable can be one of several types. For example, `string | number` means that 
    the variable can be either a string or a number.

## React

React is a popular JavaScript library developed by Facebook for building user interfaces, especially single-page applications. It allows developers to create reusable UI 
components that manage their own state. React uses a virtual DOM to efficiently update and render components when data changes, improving performance. JSX, a syntax extension for 
Typescript, is commonly used with React to describe UI elements in a more readable way. React's component-based architecture makes it easy to build complex interfaces by composing 
smaller, manageable pieces. It’s widely used in modern web development and supported by a large ecosystem of tools and libraries.

![](images/react-logo.svg)

React’s class-based philosophy centers around building UI components using ES6 classes, which encapsulate logic, state, and rendering behavior. Each class component 
extends `React.Component` and must define a `render()` method that returns JSX to describe the UI. State is managed internally via `this.state`, and updates are triggered using 
`this.setState()`, allowing components to respond dynamically to user interactions or data changes. Lifecycle methods like `componentDidMount`, `componentDidUpdate`, 
and `componentWillUnmount` give developers fine-grained control over component behavior at different stages. Props are passed to class components via `this.props`, enabling 
reusability and composition. Although React has shifted toward functional components with hooks for simplicity and flexibility, class components remain important for understanding 
React’s evolution and handling complex scenarios. Overall, class components provide a structured, object-oriented approach to building interactive UIs.

The **React hook-based approach** allows developers to manage state and side effects in functional components using built-in hooks like `useState`, `useEffect`, and `useContext`. 
This leads to less, more modular code and avoids the complexity of class lifecycle methods. Hooks promote reusability through custom hooks and make it easier to share logic across 
components. However, they require understanding closures, dependency arrays, and render cycles, which can be conceptually challenging for developers with a traditional OOP 
background. For this reason, we will just use the class-based approach in this hands-on.

!!! important "React is a JavaScript library for building user interfaces using components."

!!! tip "React components can be class-based or functional, we will focus on the class approach."

### TSX files

**TSX (TypeScript + JSX)** is the file format used in React projects that combine TypeScript’s static typing with JSX’s expressive UI syntax. It allows developers to write React 
components using familiar HTML-like tags while benefiting from TypeScript’s type safety, autocompletion, and error checking. With TSX, you can define props and state types 
explicitly, making your components more predictable and easier to maintain. This is especially useful in large codebases or teams, where clear contracts between components help 
avoid bugs.

TypeScript also improves developer tooling, offering better refactoring support and integration with IDEs. TSX files typically use the `.tsx` extension to indicate that they 
contain JSX syntax alongside TypeScript code. While there’s a learning curve, especially around generics and advanced types, the long-term benefits in scalability and reliability 
make TSX a popular choice for professional React development.




### Setting up a React Project

To set up a React project, we will use the `Vite` build tool, which is a modern and fast build tool that provides a great developer experience. It supports TypeScript out of the 
box and is easy to set up.

#### Install Node.js and npm

If you haven't already, install Node.js and npm (Node Package Manager) on your machine. You can download the installer from the [official Node.js website](https://nodejs.org/).

#### Create a New React Project with Vite

Open a terminal and run the following command to create a new React project using Vite:

```bash
npm create vite@latest <name> -- --template react-ts
```

where `<name>` is the name of your project. This command will create a new directory with the specified name and set up a React project with TypeScript support.

The `--template react-ts` flag tells Vite to use the React template with TypeScript. If you open the link displayed in the terminal, you should see the default Vite React app 
running in your browser:

![](images/vite-react-ts.png)

This means that the project has been set up successfully and is ready for development. Vite will automatically reload the page whenever you make changes to the code. So let's 
analyze the code that Vite generated:

* The folder `node_modules` contains all the dependencies of the project, which are listed in the `package.json` file. You should not modify anything in this folder, as it is
  managed by npm.
* The `public` folder contains static assets like images and fonts that are served directly by the web server. You can place any files you want to be publicly accessible in this
  folder.
* The `src` folder contains the source code of the project. This is where you will spend most of your time writing code. The main files in this folder are:
    * `main.tsx`: This is the entry point of the application. It renders the root component (`App`) into the DOM. You do not need to modify this file.
    * `App.tsx` and `App.css`: `App.tsx` is the main component of the application. It is a functional component that returns the JSX for the app. `App.css` contains the styles for 
      the App component.
    * `index.css`: This file contains the global styles for the application. You can modify this file to change the overall look and feel of the app.
* The root folder contains configuration files for the project and the index HTML file:
    * `index.html`: This is the main HTML file of the application. It contains a `<div>` with the id `root`, which is where the React app will be rendered.
    * `package.json`: This file contains metadata about the project, including its dependencies, scripts, and other configurations.
    * `tsconfig.json`: This file contains TypeScript compiler options and settings for the project.
    * `vite.config.ts`: This file contains Vite-specific configurations for the project.

### Hello World Component

Now lets replace the default Vite React app with a simple "Hello World" component.

Open the `src/App.tsx` file and replace its content with the following code:

```typescript linenums="1" title="App.tsx"
--8<-- "examples/React/HelloWorld/src/App.tsx"
```

1. We import the `./App.css` file, which contains the styles for the `App` component.
2. We import `React` from the `react` package. `React.Component` is the base class for all React components.
3. We define a class `App` that extends `React.Component`. This means that `App` is a React component. The two template parameters to the `React.Component` class will be explaied
   later. Ignore them for now.
4. The `render()` method is a required method for class components. It returns the JSX that defines the UI of the component. In our case we just return `Hello World!` in a `h1` 
   tag.
5. In order the component is available to other modules, we export it using the `export` keyword.

If the changes are not reflected in the browser, you can restart the Vite development server by stopping it (Ctrl+C in the terminal) and running `npm run dev` again or by 
refreshing the browser.

Now you should see `Hello World!` displayed as level 1 heading in the browser as follows:

![](images/HelloWorld.png)

Currently, our component does not do much, but we will enhance it in the next sections.

### Passing properties to a component

In React, **properties (props)** are a way to pass data from a parent component to a child component. Props are read-only and cannot be modified by the child component. They are
used to customize the behavior and appearance of a component.

Let's modify our `App` component to accept a `name` prop and display a personalized greeting.

Open the `src/App.tsx` file and add the code to make it look like:

```typescript linenums="1" title="App.tsx"
--8<-- "examples/React/Props/src/App.tsx"
```

1. We define an interface `AppProperties` that describes the shape of the properties (often just called props) that the `App` component will receive. 
2. In this case, it has a single property `name` of type `string`. Note that the `?` after `name` indicates that this property is optional.
3. We modify the `App` class to extend `React.Component<AppProperties, any>`. This means that the `App` component expects to receive props of type `AppProperties`.
4. In the `render()` method, we access the `name` prop using `this.props.name`. If `name` is provided, we display a personalized greeting; otherwise, we default to `"Stranger"`.

If you save the changes, the Vite development server should automatically reload the app in the browser. However, since we have not provided a `name` prop yet, it will display 
`Hello, Stranger!`. So lets provide a name to the `App` component. In order to do that, open the `src/main.tsx` file and modify it to look like this:

```typescript linenums="1" title="main.tsx"
--8<-- "examples/React/Props/src/main.tsx"
```

1. This import statement imports the `App` component from the `./App` module. The `./App` module is the file `App.tsx` we were working on just before.
2. We modify the `ReactDOM.createRoot` call to pass a `name` property to the `App` component with the value `"Rico"`. This is how we can pass data to a component in React.

Now the browser should display `Hello, Rico!` as follows:

![](images/HelloRico.png)

??? important "Properties are passed to components as attributes in JSX."
    In JSX, properties are passed to components as attributes, similar to how HTML attributes work. For example, in `<App name="Rico" />`, the `name` prop is passed to the `App` 
    component with the value `"Rico"`.

??? important "Props are read-only and cannot be modified by the child component."
    Props are meant to be immutable from the perspective of the child component. If a child component needs to modify data, it should use state instead.

??? tip "Properties can be variables or expressions."
    You can pass variables or expressions as props. For example, `<App name={userName} />` where `userName` is a variable containing a string.

### Adding State to a Component

In React, **state** is a way to manage data that can change over time within a component. Unlike properties, which are passed from parent to child and are read-only, state is 
managed by the component itself and can be updated using the `setState()` method. When state changes, React re-renders the component to reflect the new state. State is typically 
used for data that affects the rendering of the component and can be changed by user interactions or other events.

So lets add some state to our `App` component. We will add a button that increments a counter each time it is clicked.

Open the `src/App.tsx` file and modify it to look like this:

```typescript linenums="1" title="App.tsx"
--8<-- "examples/React/State/src/App.tsx"
```

1. We define the class `AppState` that describes the shape of the state that the `App` component will manage. 
2. In this case, it has a single property `count` of type `number` which will be initialized to 0.
3. We modify the `App` class to extend `React.Component<AppProperties, AppState>`. This means that the `App` component expects to receive props of type `AppProperties` and will 
   manage state of type `AppState`.
4. We need to add a constructor to initialize the state. The constructor takes the props as a parameter. 
5. It calls the `super()` method to pass the props to the base class.
6. We create a new instance of the `AppState` class and assign it to `this.state`. This initializes the state with a `count` of 0.
7. We define a method `increment()` that increments the `count` state by 1.
8. We use the `this.setState()` method to update the state. This method takes an object with the same shape as the state and merges it with the current state.
9. In the `render()` method, we add a button that...
10. ...calls the `increment()` method when clicked. We use the `onClick` event handler to bind the button click to the method. Note that we need to bind `this` to the method using the `bind()` 
    method, otherwise `this` will be undefined inside the method. This is a common pitfall in JavaScript and TypeScript.
11. We display the current value of the `count` state using `this.state.count`.

If you save the changes, the Vite development server should automatically reload the app in the browser. Now you should see a button containing the text `You clicked this 0 times`.
Every time you click the button, the counter should increment by 1 as follows:

![](images/HelloCounter.png)

??? important "State is managed within the component and can be updated using `setState()`."
    State is a mutable data structure that is managed within the component itself. It can be updated using the `setState()` method, which triggers a re-render of the component to 
    reflect the new state.

!!! important "When state changes, React re-renders the component."


!!! task "Create your own React project"
    Create your own React project using Vite and implement a simple component that displays a number inside a `h1` tag and two buttons, one to increment and one to decrement the 
    number. The number should be initialized to 0 and should not go below 0. If you encounter any issues during the setup or implementation process, don't hesitate to ask for help. 
    We take it as given after this task that you know how to create a React project and are ready to start development anytime.

### Calling a REST API from a React Component

In this section, we will enhance our React application by integrating it with a REST API. We will use an existing public API to fetch data and display it in our component. 
For this example, we will use the _JSONPlaceholder API_, which is a free online REST API that you can use for testing and prototyping.

First, we need to modify our `App` component to fetch data from the API when it mounts. We will use the `componentDidMount()` lifecycle method to perform the API call and update 
the state with the fetched data once the API call is complete.

Open the `src/App.tsx` file and modify it to look like this:

```typescript linenums="1" title="App.tsx"
--8<-- "examples/React/AJAX/src/App.tsx"
```

1. We need to to define the structure of the data we expect to receive from the API. In this case, we will fetch a list of users, so we define a type `User` that describes the 
   shape of a user object. `type` allows us to define a custom type in TypeScript with just properties and it can be nested.
2. We have to add a list of users to the state. We modify the `AppState` class to include a `users` property, which is an array of `User` objects and initialize it to an empty
   list.
3. The `componentDidMount()` method is a lifecycle method that is called after the component has been rendered to the DOM. This is a good place to perform API calls, as the 
   component is now ready to display its data.
4. We use the `fetch()` function to make a GET request to the JSONPlaceholder API to fetch a list of users. The `fetch()` function returns a promise that resolves to the response 
   of the request. Note that `fetch()` uses per default the HTTP `GET` method. You can specify other methods like `POST`, `PUT`, or `DELETE` by passing an options object as the 
   second parameter to `fetch()`.
5. We use the `then()` method to handle the response of the request. The first `then()` method converts the response to JSON format using the `response.json()` method, which also 
   returns a promise itself.
6. The second `then()` method receives the parsed JSON data as an array of `User` objects. We will update the state with this data using the `this.setState()` method.
7. We add a `catch()` method to handle any errors that may occur during the fetch operation. If an error occurs, we log it to the console.
8. The `componentWillUnmount()` method is a lifecycle method called just before the component is removed from the DOM. This is a good place to perform any necessary 
   cleanup, such as aborting ongoing API requests or removing event listeners.
9. Using the `shouldComponentUpdate()` method, we can optimize the rendering of our component by preventing unnecessary updates. This method is called before every render and 
   allows us to compare the current props and state with the next props and state. If we return `false`, the component will not re-render.
10. The `componentDidUpdate()` method is a lifecycle method that is called after the component has been updated. This is a good place to perform any side effects that depend on the updated 
    state or props.
11. The `compoenentDidCatch()` method is a lifecycle method that is called when an error is thrown in a child component. This is a good place to log the error and display a 
    fallback UI.
12. We added a new private method called `renderUsers()` that renders the list of users. We are using the `map()` method to iterate over the `users` array in the state and create 
    a list item for each user including his name and email address.
13. The `map()` method returns a new array containing the results of calling a provided function on every element in the calling array. In this case, we are using it to create a
    list of JSX elements representing each user.
14. Here we call the `renderUsers()` method inside the `render()` method to display the list of users below the greeting message.

After those changes, the website should display a list of users fetched from the JSONPlaceholder API as follows:

![](images/AJAX.png)