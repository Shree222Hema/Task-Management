"use client";

import { useMemo } from "react";
import { Project } from "@/store/useProjectStore";
import { Task } from "@/store/useTaskStore";
import { Progress } from "@/components/ui/progress";
import { Folder } from "lucide-react";

interface ProjectProgressProps {
    projects: Project[];
    tasks: Task[];
}

export function ProjectProgress({ projects, tasks }: ProjectProgressProps) {
    const projectStats = useMemo(() => {
        return projects.map((project) => {
            const projectTasks = tasks.filter((t) => t.project_id === project.id);
            const completedTasks = projectTasks.filter((t) => t.status === "completed");
            const progress = projectTasks.length > 0
                ? Math.round((completedTasks.length / projectTasks.length) * 100)
                : 0;

            return {
                ...project,
                total: projectTasks.length,
                completed: completedTasks.length,
                progress,
            };
        }).sort((a, b) => b.total - a.total).slice(0, 5);
    }, [projects, tasks]);

    if (projects.length === 0) return null;

    return (
        <div className="space-y-6">
            {projectStats.map((project) => (
                <div key={project.id} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded-md bg-muted/50">
                                <Folder className="h-3.5 w-3.5" style={{ color: project.color }} />
                            </div>
                            <span className="font-medium truncate max-w-[150px]">{project.name}</span>
                        </div>
                        <span className="text-muted-foreground whitespace-nowrap">
                            {project.completed}/{project.total} Tasks
                        </span>
                    </div>
                    <div className="relative h-2 w-full bg-muted/50 rounded-full overflow-hidden">
                        <div
                            className="absolute top-0 left-0 h-full transition-all duration-500 ease-in-out rounded-full"
                            style={{
                                width: `${project.progress}%`,
                                backgroundColor: project.color
                            }}
                        />
                    </div>
                </div>
            ))}
            {projects.length > 5 && (
                <p className="text-[10px] text-center text-muted-foreground uppercase tracking-wider font-semibold pt-2">
                    + {projects.length - 5} more projects
                </p>
            )}
        </div>
    );
}
