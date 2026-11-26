# Getting Started with React Using Vite

## What We Do

First, we install and create a React project using Vite.

### 1. Create a React Project

Open your terminal and run the following command:

```bash
npm create vite@latest
```

Follow the instructions:
- Enter your project name.
- Select **React** as the framework.
- Select **JavaScript** as the variant.

### 2. Open the Project Folder

Move into your project directory:

```bash
cd your-project-name
```

### 3. Install Dependencies

Install all the required packages using:

```bash
npm install
```

### 4. Start the Development Server

Run the following command:

```bash
npm run dev
```

Vite will provide a local URL. Open that URL in your browser.

Usually:

```text
http://localhost:5173
```

### 5. Edit App.jsx

Now open the `src` folder and find the `App.jsx` file.

Remove the existing code and write the following code:

```jsx
function App() {
    return <h1>Hello to React</h1>;
}

export default App;
```

### 6. Understand the Code

- `function App()` – Creates a React functional component.
- `return` – Returns the JSX that React will display.
- `<h1>` – Displays a heading on the webpage.
- `export default App` – Exports the component so it can be imported into another file.

### 7. Output

After saving the file, you will see the following output in your browser:

# Hello to React

Vite automatically refreshes the browser when you make changes to your code.

---

## Important Commands

| Command | Description |
|---|---|
| `npm create vite@latest` | Creates a new Vite project |
| `cd project-name` | Opens the project directory |
| `npm install` | Installs dependencies |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |

---

## Summary

1. First, create a React project using Vite.
2. Open the project folder.
3. Install the dependencies.
4. Start the development server.
5. Open `src/App.jsx`.
6. Write your React component.
7. Save the file and check the output in your browser.

**Conclusion:** We use React to create reusable UI components, and Vite provides a fast development environment for building React applications.

## 8. React Component Rules

### 1. Components Must Be Rendered as HTML-Like Tags

In React, components are rendered using JSX syntax, similar to HTML tags.

**Examples:**

```jsx
<App />
<Books />
<User />
<Product />
<ProductList />
```

### 2. Components Must Be Closed During Rendering

Every component must have a closing tag or be self-closing.

**Example 1: Self-closing component**

```jsx
<App />
<Books />
<Product />
```

**Example 2: Opening and closing component**

```jsx
<App></App>
<Books></Books>
<Product></Product>
```

### Important Rules

- Component names must start with a capital letter.
- Use PascalCase for component names, such as `ProductList`.
- Components must be properly closed.
- React components return JSX.










React Import/ Export 
Any Component
- must start with capital letter 
- extension must be .jsx 
- must return some html / other componenet content
- it may be 