"use client";

import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { Task, useTaskStore } from "@/store/useTaskStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Calendar, MoreVertical, Plus } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const columns = [
    { id: "todo", title: "To Do", color: "bg-blue-500/10 border-blue-500/20" },
    { id: "in-progress", title: "In Progress", color: "bg-amber-500/10 border-amber-500/20" },
    { id: "completed", title: "Completed", color: "bg-emerald-500/10 border-emerald-500/20" },
];

export function KanbanBoard() {
    const { tasks, updateTask } = useTaskStore();
    const [boardData, setBoardData] = useState<{ [key: string]: Task[] }>({
        todo: [],
        "in-progress": [],
        completed: [],
    });

    useEffect(() => {
        const newBoardData = {
            todo: tasks.filter((t) => t.status === "todo"),
            "in-progress": tasks.filter((t) => t.status === "in-progress"),
            completed: tasks.filter((t) => t.status === "completed"),
        };
        setBoardData(newBoardData);
    }, [tasks]);

    const onDragEnd = async (result: DropResult) => {
        const { source, destination, draggableId } = result;

        if (!destination) return;
        if (
            source.droppableId === destination.droppableId &&
            source.index === destination.index
        ) {
            return;
        }

        // Optimistic update
        const sourceColId = source.droppableId;
        const destColId = destination.droppableId;
        const task = tasks.find((t) => t.id === draggableId);

        if (!task) return;

        const sourceTasks = [...boardData[sourceColId]];
        const destTasks = [...boardData[destColId]];

        if (sourceColId === destColId) {
            const [removed] = sourceTasks.splice(source.index, 1);
            sourceTasks.splice(destination.index, 0, removed);
            setBoardData({ ...boardData, [sourceColId]: sourceTasks });
        } else {
            const [removed] = sourceTasks.splice(source.index, 1);
            const updatedTask = { ...removed, status: destColId as Task["status"] };
            destTasks.splice(destination.index, 0, updatedTask);
            setBoardData({
                ...boardData,
                [sourceColId]: sourceTasks,
                [destColId]: destTasks,
            });

            // API update
            try {
                await updateTask(draggableId, { status: destColId as Task["status"] });
                toast.success(`Task moved to ${columns.find(c => c.id === destColId)?.title}`);
            } catch (error) {
                toast.error("Failed to update task status");
                // Revert (could be handled better by re-fetching, but simpler for now)
            }
        }
    };

    const priorityColor = {
        low: "text-slate-500 bg-slate-500/10",
        medium: "text-blue-500 bg-blue-500/10",
        high: "text-amber-500 bg-amber-500/10",
        urgent: "text-rose-500 bg-rose-500/10",
    };

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
                {columns.map((column) => (
                    <div key={column.id} className="flex flex-col h-full">
                        <div className={`p-3 rounded-t-lg border-t border-x ${column.color} flex items-center justify-between`}>
                            <h3 className="font-semibold">{column.title}</h3>
                            <Badge variant="secondary" className="bg-background/50">
                                {boardData[column.id]?.length || 0}
                            </Badge>
                        </div>
                        <div className={`flex-1 rounded-b-lg border-x border-b ${column.color} bg-background/30 backdrop-blur-sm p-4`}>
                            <Droppable droppableId={column.id}>
                                {(provided) => (
                                    <ScrollArea className="h-full">
                                        <div
                                            {...provided.droppableProps}
                                            ref={provided.innerRef}
                                            className="space-y-4 min-h-[100px]"
                                        >
                                            {boardData[column.id]?.map((task, index) => (
                                                <Draggable key={task.id} draggableId={task.id} index={index}>
                                                    {(provided) => (
                                                        <Card
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            {...provided.dragHandleProps}
                                                            className="cursor-move hover:shadow-md transition-shadow border-muted/60"
                                                        >
                                                            <CardContent className="p-4 space-y-3">
                                                                <div className="flex justify-between items-start">
                                                                    <h4 className="font-medium text-sm leading-tight line-clamp-2">{task.title}</h4>
                                                                    <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 -mt-2 text-muted-foreground">
                                                                        <MoreVertical className="h-3 w-3" />
                                                                    </Button>
                                                                </div>
                                                                <div className="flex items-center justify-between text-xs">
                                                                    <Badge variant="outline" className={`border-0 ${priorityColor[task.priority]} capitalize`}>
                                                                        {task.priority}
                                                                    </Badge>
                                                                    {task.due_date && (
                                                                        <span className="flex items-center text-muted-foreground">
                                                                            <Calendar className="h-3 w-3 mr-1" />
                                                                            {format(new Date(task.due_date), "MMM d")}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </CardContent>
                                                        </Card>
                                                    )}
                                                </Draggable>
                                            ))}
                                            {provided.placeholder}
                                        </div>
                                    </ScrollArea>
                                )}
                            </Droppable>
                        </div>
                    </div>
                ))}
            </div>
        </DragDropContext>
    );
}
