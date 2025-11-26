import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios'
import './App.css'

function App() {

  const placeholder = "// your code goes here";

  const [code, setCode] = useState(""); // empty by default
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState("");

  useEffect(() => {
    prism.highlightAll()
  }, []);

  async function reviewCode() {
    setLoading(true);
    setReview("Generating review... Please wait ⏳");

    try {
      const response = await axios.post('http://localhost:5000/api/ai/get-review', {
        code: code
      });
      setReview(response.data);
    } catch (error) {
      console.error("Error fetching review:", error);
      setReview("Failed to generate review. Please try again.");
    }

    setLoading(false);
  }

  return (
    <>
      <main>
        <div className="left">
          <div className="code editor-wrapper">
            
            {/* Placeholder */}
            {code.trim() === "" && (
              <div className="placeholder">{placeholder}</div>
            )}

            <Editor
              value={code}
              onValueChange={setCode}
              highlight={input =>
                prism.highlight(input, prism.languages.javascript, "javascript")
              }
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                height: "100%",
                width: "100%",
                overflow: "auto",
                color: "#fff",
              }}
            />
          </div>

          <div
            onClick={reviewCode}
            className="review"
          >
            Review
          </div>
        </div>

        <div className="right">
          <Markdown rehypePlugins={[rehypeHighlight]}>
            {review}
          </Markdown>
        </div>
      </main>
    </>
  );
}

export default App;
