"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ModeToggle } from "@/components/ui/mode-toggle";
import CreatePlaylistModal from "@/modules/problems/components/create-playlist";
import { toast } from "sonner";

export default function PlaylistPage({ problemsData }) {
  const [search, setSearch] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const filteredProblems = problemsData.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  // 🔥 Create Playlist handler
  const handleCreatePlaylist = async (data) => {
    try {
      const res = await fetch("/api/playlists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          description: data.description,
        }),
      });

      const result = await res.json();

      if (result.success) {
        toast.success("Playlist created successfully");
        setIsCreateModalOpen(false);
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Failed to create playlist");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-4 mb-4">
            <Link href="/profile">
              <Button variant="outline" size="icon">
                <ArrowLeft className="size-4" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Playlist</h1>

            <Input
              placeholder="Search problems..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-64"
            />
          </div>
        </div>

        <div className="flex items-center gap-5">
          <ModeToggle />

          <Button onClick={() => setIsCreateModalOpen(true)}>
            Create Playlist
          </Button>
        </div>
      </div>

      {/* Problems Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProblems.map((problem) => (
          <Card key={problem.id} className="hover:shadow-lg transition">
            <CardHeader>
              <CardTitle className="text-lg">
                {problem.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex gap-2">
                <Badge variant="secondary">{problem.topic}</Badge>
                <Badge
                  variant={
                    problem.difficulty === "Easy"
                      ? "default"
                      : problem.difficulty === "Medium"
                      ? "secondary"
                      : "destructive"
                  }
                >
                  {problem.difficulty}
                </Badge>
              </div>

              <Button className="w-full">Solve</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ✅ Create Playlist Modal */}
      <CreatePlaylistModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreatePlaylist}
      />
    </div>
  );
}
