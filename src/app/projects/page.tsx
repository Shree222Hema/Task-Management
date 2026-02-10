"use client";

import { useEffect, useState } from "react";
import { useProjectStore } from "@/store/useProjectStore";
import { CreateProjectDialog } from "@/components/projects/create-project-dialog";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Folder, MoreVertical, Trash2, Loader2 } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import { toast } from "sonner";

export default function ProjectsPage() {
    const { projects, isLoading, fetchProjects, deleteProject, subscribeToProjects } = useProjectStore();
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        fetchProjects();
        const unsubscribe = subscribeToProjects();
        return () => unsubscribe();
    }, [fetchProjects, subscribeToProjects]);

    const handleDelete = async (id: string) => {
        try {
            await deleteProject(id);
            toast.success("Project deleted");
        } catch (error) {
            toast.error("Failed to delete project");
        }
    };

    const filteredProjects = projects.filter((project) =>
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (project.description && project.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
                    <p className="text-muted-foreground">Organize your tasks into projects.</p>
                </div>
                <CreateProjectDialog />
            </div>

            {/* Search */}
            <div className="mb-6">
                <div className="relative max-w-md">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search projects..."
                        className="pl-9 bg-muted/50 border-none"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Project List */}
            {isLoading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : filteredProjects.length === 0 ? (
                <div className="text-center py-20 bg-muted/20 rounded-2xl border-2 border-dashed border-muted">
                    <p className="text-muted-foreground">No projects found. Create one to get started.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProjects.map((project) => (
                        <Card key={project.id} className="group overflow-hidden transition-all hover:shadow-lg border-muted/60">
                            <div
                                className="h-2 w-full"
                                style={{ backgroundColor: project.color }}
                            />
                            <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
                                <div className="flex items-center gap-2">
                                    <div className="p-2 rounded-lg bg-muted/50">
                                        <Folder className="h-4 w-4" style={{ color: project.color }} />
                                    </div>
                                    <CardTitle className="text-base font-semibold">{project.name}</CardTitle>
                                </div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <MoreVertical className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem
                                            className="text-destructive focus:text-destructive cursor-pointer"
                                            onClick={() => handleDelete(project.id)}
                                        >
                                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </CardHeader>
                            <CardContent className="p-4 pt-2 min-h-[80px]">
                                <CardDescription className="line-clamp-3">
                                    {project.description || "No description provided."}
                                </CardDescription>
                            </CardContent>
                            <CardFooter className="p-4 pt-0 text-xs text-muted-foreground border-t bg-muted/20">
                                <div className="py-2 w-full flex justify-between items-center">
                                    <span>Created {format(new Date(project.created_at), "MMM d, yyyy")}</span>
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
