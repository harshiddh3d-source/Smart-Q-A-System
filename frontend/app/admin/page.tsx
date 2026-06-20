"use client";

import { useState } from "react";

export default function AdminPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [pdfFile, setPdfFile] =
    useState<File | null>(null);

  const [uploadMessage,
    setUploadMessage] =
    useState("");

  const addKnowledge = async () => {
    const response = await fetch(
      "http://localhost:5000/api/knowledge/add",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          title,
          content,
        }),
      }
    );

    const data =
      await response.json();

    alert(data.message);

    setTitle("");
    setContent("");
  };

  const uploadPDF =
    async () => {

      if (!pdfFile) {
        alert(
          "Please select a PDF"
        );
        return;
      }

      const formData =
        new FormData();

      formData.append(
        "pdf",
        pdfFile
      );

      try {

        const response =
          await fetch(
            "http://localhost:5000/api/knowledge/upload-pdf",
            {
              method: "POST",
              body: formData,
            }
          );

        const data =
          await response.json();

        setUploadMessage(
          data.message
        );

      } catch (error) {

        console.error(error);

        setUploadMessage(
          "Upload failed"
        );

      }
    };

  return (
    <main className="min-h-screen bg-black text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        Knowledge Admin Panel
      </h1>

      {/* PDF Upload */}

      <div className="bg-gray-900 p-6 rounded-lg mb-8">

        <h2 className="text-2xl font-bold mb-6">
          📄 Upload PDF Knowledge
        </h2>

        <div className="flex items-center gap-6 mb-6">

          {!pdfFile ? (

            <label
              htmlFor="pdfUpload"
              className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg cursor-pointer"
            >
              Choose PDF
            </label>

          ) : (

            <div className="bg-green-900 text-green-300 px-4 py-3 rounded-lg">
              📄 {pdfFile.name} selected
            </div>

          )}

          <button
            onClick={uploadPDF}
            className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg"
          >
            Upload PDF
          </button>

        </div>

        <input
          id="pdfUpload"
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) =>
            setPdfFile(
        e.target.files?.[0] || null
            )
          }
        />

        {uploadMessage && (
          <p className="mt-4 text-green-400">
            {uploadMessage}
          </p>
        )}

      </div>
      {/* Manual Knowledge */}

      <div className="bg-gray-900 p-6 rounded-lg">

        <h2 className="text-2xl font-bold mb-4">
          ➕ Add Knowledge Manually
        </h2>

        <input
          type="text"
          placeholder="Knowledge Title"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
          className="w-full p-3 mb-4 bg-black border border-gray-700 rounded"
        />

        <textarea
          placeholder="Knowledge Content"
          value={content}
          onChange={(e) =>
            setContent(
              e.target.value
            )
          }
          className="w-full p-3 mb-4 bg-black border border-gray-700 rounded"
          rows={6}
        />

        <button
          onClick={addKnowledge}
          className="bg-blue-600 px-6 py-3 rounded"
        >
          Add Knowledge
        </button>

      </div>

    </main>
  );
}