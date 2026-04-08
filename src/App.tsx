import "./App.css";
import MarkdownAsset from "./assetRenderer/markdown";
import { exampleMarkdown } from "./example_markdown";

function App() {
  return (
    <div className="min-h-screen w-full bg-white dark:bg-black flex justify-center">
      <div className="w-full max-w-3xl px-4 py-6">
        <div className="rounded-2xl bg-gray-50 dark:bg-neutral-900 px-5 py-4 shadow-sm">
          <MarkdownAsset
            assetId={""}
            content={exampleMarkdown}
            options={{ disableCode: false }}
          />
        </div>
      </div>
    </div>
  );
}

export default App;