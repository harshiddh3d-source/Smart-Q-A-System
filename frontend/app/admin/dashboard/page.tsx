"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalChats: 0,
    totalKnowledge: 0,
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard/stats")
      .then((res) => res.json())
      .then((data) => {
        setStats({
          totalChats: data.totalChats,
          totalKnowledge: data.totalKnowledge,
        });
      });
  }, []);

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Smart Q&A Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-gray-900 p-6 rounded-lg">
          <h2 className="text-xl">Total Chats</h2>
          <p className="text-5xl font-bold mt-4">
            {stats.totalChats}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg">
          <h2 className="text-xl">Knowledge Base Items</h2>
          <p className="text-5xl font-bold mt-4">
            {stats.totalKnowledge}
          </p>
        </div>
      </div>
    </main>
  );
}
