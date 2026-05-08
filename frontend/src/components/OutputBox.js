export default function OutputBox({ output }) {

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(output);
    alert("Prompt copied");
  }

  return (
    <div className="mt-8">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Generated Prompt</h2>

        {output && (
          <button
            onClick={copyPrompt}
            className="bg-green-600 text-white px-4 py-2 rounded-xl"
          >
            Copy
          </button>
        )}
      </div>

      <textarea
        value={output}
        readOnly
        className="w-full h-[500px] border rounded-xl p-4"
      />

    </div>
  );
}