"use client";

import { useState } from "react";
import { CanvasView } from "@/components/canvas/CanvasView";
import { PageEditor } from "@/components/editor/PageEditor";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { Toolbar } from "@/components/layout/Toolbar";
import { Sidebar } from "@/components/layout/Sidebar";

type ViewMode = "canvas" | "editor";

export default function DocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [viewMode, setViewMode] = useState<ViewMode>("canvas");
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(true);

  const handlePageDoubleClick = (pageId: string) => {
    setSelectedPageId(pageId);
    setViewMode("editor");
  };

  const handleBackToCanvas = () => {
    setViewMode("canvas");
    setSelectedPageId(null);
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <Toolbar
        viewMode={viewMode}
        onBackToCanvas={handleBackToCanvas}
        onToggleChat={() => setChatOpen(!chatOpen)}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-hidden">
          {viewMode === "canvas" ? (
            <CanvasView onPageDoubleClick={handlePageDoubleClick} />
          ) : (
            selectedPageId && <PageEditor pageId={selectedPageId} />
          )}
        </main>

        {chatOpen && <ChatPanel />}
      </div>
    </div>
  );
}
