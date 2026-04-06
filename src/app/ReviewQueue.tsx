"use client";
import { useState } from "react";

export default function ReviewQueue({ initialDrafts }: { initialDrafts: any[] }) {
  const [drafts, setDrafts] = useState(initialDrafts);

  const updateStatus = async (id: string, status: "PUBLISHED" | "ARCHIVED") => {
    await fetch(`/api/ai/approve`, {
      method: "PATCH",
      body: JSON.stringify({ id, status }),
    });
    setDrafts(drafts.filter(d => d.id !== id));
  };

  return (
    <div className="grid gap-4">
      {drafts.map(draft => (
        <div key={draft.id} className="p-6 border rounded-2xl bg-white">
          <p className="mb-4 text-slate-700">{draft.content}</p>
          <div className="flex gap-2">
            <button onClick={() => updateStatus(draft.id, "PUBLISHED")} className="bg-green-600 text-white px-4 py-2 rounded-lg text-xs">Approve</button>
            <button onClick={() => updateStatus(draft.id, "ARCHIVED")} className="text-slate-400 text-xs">Discard</button>
          </div>
        </div>
      ))}
    </div>
  );
}