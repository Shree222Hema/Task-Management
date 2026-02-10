"use client";

import { useEffect, useState } from "react";
import { useTaskStore } from "@/store/useTaskStore";
import { CreateTaskDialog } from "@/components/tasks/create-task-dialog";
import { TaskCard } from "@/components/tasks/task-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, SlidersHorizontal, Loader2 } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { KanbanBoard } from "@/components/kanban/board";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutList, KanbanSquare } from "lucide-react";

export default function TasksPage() {
    const { tasks, isLoading, fetchTasks, subscribeToTasks } = useTaskStore();
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    useEffect(() => {
        fetchTasks();
        const unsubscribe = subscribeToTasks();
        return () => unsubscribe();
    }, [fetchTasks, subscribeToTasks]);

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesStatus = statusFilter === "all" || task.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
                    <p className="text-muted-foreground">Manage and track your work.</p>
                </div>
                <CreateTaskDialog />
            </div>

            <Tabs defaultValue="list" className="w-full">
                <div className="flex flex-col sm:flex-row gap-4 mb-6 sticky top-20 bg-background/95 backdrop-blur z-30 py-4 -my-4 justify-between items-start sm:items-center">
                    <div className="flex flex-1 gap-4 w-full sm:w-auto">
                        <div className="relative flex-1 max-w-sm">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Filter tasks..."
                                className="pl-9 bg-muted/50 border-none"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-[140px] bg-muted/50 border-none hidden sm:flex">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Filter className="h-3.5 w-3.5" />
                                    <SelectValue placeholder="Status" />
                                </div>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="todo">To Do</SelectItem>
                                <SelectItem value="in-progress">In Progress</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <TabsList className="bg-muted/50">
                        <TabsTrigger value="list" className="px-3">
                            <LayoutList className="h-4 w-4 mr-2" /> List
                        </TabsTrigger>
                        <TabsTrigger value="board" className="px-3">
                            <KanbanSquare className="h-4 w-4 mr-2" /> Board
                        </TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="list" className="mt-0">
                    {isLoading ? (
                        <div className="flex justify-center py-20">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : filteredTasks.length === 0 ? (
                        <div className="text-center py-20 bg-muted/20 rounded-2xl border-2 border-dashed border-muted">
                            <p className="text-muted-foreground">No tasks found. Try adjusting your filters or create a new task.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {filteredTasks.map((task) => (
                                <TaskCard key={task.id} task={task} />
                            ))}
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="board" className="mt-0">
                    <KanbanBoard />
                </TabsContent>
            </Tabs>
        </div>
    );
}
