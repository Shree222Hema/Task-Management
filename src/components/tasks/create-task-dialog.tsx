"use client";

import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useTaskStore } from "@/store/useTaskStore";
import { useProjectStore } from "@/store/useProjectStore";
import { toast } from "sonner";
import { useEffect } from "react";

export function CreateTaskDialog() {
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { addTask } = useTaskStore();
    const { projects, fetchProjects } = useProjectStore();

    useEffect(() => {
        if (open) {
            fetchProjects();
        }
    }, [open, fetchProjects]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);

        const formData = new FormData(e.currentTarget);
        const title = formData.get("title") as string;
        const description = formData.get("description") as string;
        const priority = formData.get("priority") as "low" | "medium" | "high" | "urgent";
        const status = "todo";
        const project_id = formData.get("project_id") as string;

        try {
            await addTask({
                title,
                description,
                priority,
                status,
                project_id: project_id === "none" ? null : project_id,
            });
            toast.success("Task created successfully!");
            setOpen(false);
        } catch (error: any) {
            toast.error(error.message || "Failed to create task");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="shrink-0 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]">
                    <Plus className="mr-2 h-4 w-4" /> New Task
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-card/95 backdrop-blur-md border-none shadow-2xl">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold tracking-tight">Create New Task</DialogTitle>
                        <DialogDescription>
                            Add a new task to your dashboard. Fill in the details below.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-6 py-6">
                        <div className="grid gap-2">
                            <Label htmlFor="title" className="text-sm font-semibold">Title</Label>
                            <Input
                                id="title"
                                name="title"
                                placeholder="Finish project proposal..."
                                className="bg-muted/50 border-none h-11 focus-visible:ring-1 focus-visible:ring-primary/20"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description" className="text-sm font-semibold">Description</Label>
                            <Textarea
                                id="description"
                                name="description"
                                placeholder="Briefly describe the task goals..."
                                className="bg-muted/50 border-none min-h-[100px] focus-visible:ring-1 focus-visible:ring-primary/20"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="project" className="text-sm font-semibold">Project</Label>
                            <Select name="project_id">
                                <SelectTrigger className="bg-muted/50 border-none h-11 focus:ring-1 focus:ring-primary/20">
                                    <SelectValue placeholder="Select a project (Optional)" />
                                </SelectTrigger>
                                <SelectContent className="bg-card/95 backdrop-blur-md border-none shadow-xl">
                                    <SelectItem value="none">No Project</SelectItem>
                                    {projects.map((project) => (
                                        <SelectItem key={project.id} value={project.id}>
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: project.color }} />
                                                {project.name}
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="priority" className="text-sm font-semibold">Priority</Label>
                            <Select name="priority" defaultValue="medium">
                                <SelectTrigger className="bg-muted/50 border-none h-11 focus:ring-1 focus:ring-primary/20">
                                    <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent className="bg-card/95 backdrop-blur-md border-none shadow-xl">
                                    <SelectItem value="low">Low</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="high">High</SelectItem>
                                    <SelectItem value="urgent">Urgent</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="submit"
                            className="w-full h-11 text-base font-semibold transition-all hover:scale-[1.02]"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                "Create Task"
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
