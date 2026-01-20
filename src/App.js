import { questions } from "./data/questions";
function App() {
  console.log(questions);
  
  return (
    <main style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Welcome to My React App</h1>
      <p>This is a simple React application demonstrating component structure.</p>
    </main>
  );
}

export default App;