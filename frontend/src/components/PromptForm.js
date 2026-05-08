import { useState } from "react";
import API from "../api";

export default function PromptForm({ setOutput }) {

  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);

  const generatePrompt = async () => {

    if (!idea.trim()) {
      alert("Please enter project idea");
      return;
    }

    try {

      setLoading(true);

      const response = await API.post("/generate-prompt", {
        idea
      });

      console.log(response.data);

      setOutput(
        response.data.generated_prompt ||
        response.data.error ||
        "No response received"
      );

    } catch (error) {

      console.log(error);

      setOutput("Error generating prompt");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="w-full">

      <textarea
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="Example: Create an E-Commerce website"
        className="w-full h-40 p-4 border rounded-xl"
      />

      <button
        onClick={generatePrompt}
        className="bg-black text-white px-6 py-3 rounded-xl mt-4"
      >
        {loading ? "Generating..." : "Generate Prompt"}
      </button>

    </div>
  );
}