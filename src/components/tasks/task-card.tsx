"use client";

import { useState } from "react";
import {
    Calendar,
    Clock,
    MoreVertical,
    Trash2,
    Edit2,
    CheckCircle2,
    Circle
} from "lucide-react";
import { format } from "date-fns";
import { Task, useTaskStore } from "@/store/useTaskStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

interface TaskCardProps {
    task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
    const { updateTask, deleteTask } = useTaskStore();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            await deleteTask(task.id);
            toast.success("Task deleted");
        } catch (error) {
            toast.error("Failed to delete task");
            setIsDeleting(false);
        }
    };

    const toggleStatus = async () => {
        const newStatus = task.status === "completed" ? "todo" : "completed";
        try {
            await updateTask(task.id, { status: newStatus });
            toast.success(`Task marked as ${newStatus}`);
        } catch (error) {
            toast.error("Failed to update task");
        }
    };

    const priorityColor = {
        low: "bg-slate-500/10 text-slate-500",
        medium: "bg-blue-500/10 text-blue-500",
        high: "bg-amber-500/10 text-amber-500",
        urgent: "bg-rose-500/10 text-rose-500",
    };

    return (
        <Card className="group relative overflow-hidden transition-all hover:shadow-md border-muted/60">
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${task.status === 'completed' ? 'bg-emerald-500' :
                    task.priority === 'urgent' ? 'bg-rose-500' :
                        task.priority === 'high' ? 'bg-amber-500' : 'bg-blue-500'
                }`} />

            <CardHeader className="p-4 pb-2 flex flex-row items-start justify-between space-y-0">
                <div className="flex items-start gap-3">
                    <Button
                        variant="ghost"
                        size="icon"
                        className={`mt-0.5 h-5 w-5 rounded-full ${task.status === "completed"
                                ? "text-emerald-500 hover:text-emerald-600"
                                : "text-muted-foreground hover:text-primary"
                            }`}
                        onClick={toggleStatus}
                    >
                        {task.status === "completed" ? (
                            <CheckCircle2 className="h-5 w-5" />
                        ) : (
                            <Circle className="h-5 w-5" />
                        )}
                    </Button>
                    <div className="space-y-1">
                        <h3 className={`font-semibold leading-none tracking-tight ${task.status === "completed" ? "text-muted-foreground line-through" : ""
                            }`}>
                            {task.title}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            {task.project_id && <span>Project Name</span>}
                        </div>
                    </div>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                            <Edit2 className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={handleDelete}
                            disabled={isDeleting}
                        >
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>

            <CardContent className="p-4 pt-1">
                <p className="text-sm text-muted-foreground line-clamp-2">
                    {task.description || "No description provided."}
                </p>
            </CardContent>

            <CardFooter className="p-4 pt-0 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    {task.due_date && (
                        <div className={`flex items-center gap-1 ${new Date(task.due_date) < new Date() && task.status !== 'completed' ? "text-rose-500 font-medium" : ""
                            }`}>
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{format(new Date(task.due_date), "MMM d")}</span>
                        </div>
                    )}
                    {!task.due_date && (
                        <div className="flex items-center gap-1 opacity-50">
                            <Clock className="h-3.5 w-3.5" />
                            <span>No due date</span>
                        </div>
                    )}
                </div>
                <Badge
                    variant="secondary"
                    className={`capitalize font-medium border-0 ${priorityColor[task.priority]}`}
                >
                    {task.priority}
                </Badge>
            </CardFooter>
        </Card>
    );
}
