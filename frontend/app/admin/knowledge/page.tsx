"use client";

import { useEffect, useState } from "react";

export default function KnowledgePage() {
  const [knowledge, setKnowledge] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const loadKnowledge = async () => {
    const response = await fetch(
      "http://localhost:5000/api/knowledge/all"
    );

    const data = await response.json();

    setKnowledge(data.data);
  };

  const deleteKnowledge = async (id: number) => {
    await fetch(
      `http://localhost:5000/api/knowledge/delete/${id}`,
      {
        method: "DELETE",
      }
    );

    loadKnowledge();
  };

  useEffect(() => {
    loadKnowledge();
  }, []);

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Knowledge Management
      </h1>
      <input
        type="text"
        placeholder="Search Knowledge..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 mb-6 bg-gray-900 border border-gray-700 rounded"
      />
      <table className="w-full border border-gray-700">
        <thead>
          <tr className="bg-gray-900">
            <th className="border p-3">ID</th>
            <th className="border p-3">Title</th>
            <th className="border p-3">Content</th>
            <th className="border p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {knowledge
            .filter((item) =>
              item.title
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((item) => (
            <tr key={item.id}>
              <td className="border p-3">
                {item.id}
              </td>

              <td className="border p-3">
                {item.title}
              </td>

              <td className="border p-3">
                {item.content}
              </td>

              <td className="border p-3">
                <button
                  onClick={() =>
                    deleteKnowledge(item.id)
                  }
                  className="bg-red-600 px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
