import { useState } from "react";
import PromptForm from "./components/PromptForm";
import OutputBox from "./components/OutputBox";

export default function App() {

  const [output, setOutput] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-4xl font-bold mb-4">
          AI Prompt Generator
        </h1>

        <p className="mb-8 text-gray-600">
          Enter your project idea and generate a complete AI-ready mega prompt.
        </p>

        <PromptForm setOutput={setOutput} />

        <OutputBox output={output} />

      </div>

    </div>
  );
}