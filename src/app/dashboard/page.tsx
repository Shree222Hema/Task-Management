"use client";

import { motion } from "framer-motion";
import {
    CheckSquare,
    Clock,
    AlertCircle,
    Plus,
    Search,
    ArrowUpRight,
    TrendingUp,
    BarChart3,
    Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useTaskStore } from "@/store/useTaskStore";
import { useProjectStore } from "@/store/useProjectStore";
import { useEffect } from "react";
import { CreateTaskDialog } from "@/components/tasks/create-task-dialog";
import { DashboardCharts } from "@/components/dashboard/dashboard-charts";
import { ProjectProgress } from "@/components/dashboard/project-progress";
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines";
import { ProductivityChart } from "@/components/dashboard/productivity-chart";

export default function Dashboard() {
    const { tasks, isLoading: tasksLoading, fetchTasks } = useTaskStore();
    const { projects, isLoading: projectsLoading, fetchProjects } = useProjectStore();

    useEffect(() => {
        fetchTasks();
        fetchProjects();
    }, [fetchTasks, fetchProjects]);

    const isLoading = tasksLoading || projectsLoading;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 }
    };

    const stats = [
        { title: "Total Tasks", value: tasks.length.toString(), icon: <CheckSquare className="h-4 w-4" />, color: "text-blue-500" },
        { title: "In Progress", value: tasks.filter(t => t.status === "in-progress").length.toString(), icon: <Clock className="h-4 w-4" />, color: "text-amber-500" },
        { title: "Urgent", value: tasks.filter(t => t.priority === "urgent").length.toString(), icon: <AlertCircle className="h-4 w-4" />, color: "text-rose-500" },
        { title: "Completion", value: tasks.length > 0 ? `${Math.round((tasks.filter(t => t.status === "completed").length / tasks.length) * 100)}%` : "0%", icon: <TrendingUp className="h-4 w-4" />, color: "text-emerald-500" },
    ];

    return (
        <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                    <p className="text-muted-foreground">Welcome back! Here's what's happening with your tasks today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search tasks..."
                            className="pl-9 bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                        />
                    </div>
                    <CreateTaskDialog />
                </div>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            >
                {stats.map((stat, idx) => (
                    <motion.div key={idx} variants={item}>
                        <Card className="border-none shadow-sm bg-card/40 backdrop-blur-sm hover:bg-card/60 transition-colors">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                                <div className={`p-2 rounded-lg bg-background border ${stat.color}`}>
                                    {stat.icon}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-4xl font-black tracking-tight text-white">{stat.value}</div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3 space-y-8">
                    <Card className="border-none shadow-sm bg-card/40 backdrop-blur-sm">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Recent Activity</CardTitle>
                                    <CardDescription>
                                        {tasks.length > 0
                                            ? `You have ${tasks.filter(t => t.status !== 'completed').length} active tasks.`
                                            : "No tasks found. Create one to get started!"}
                                    </CardDescription>
                                </div>
                                <Button variant="ghost" size="sm" className="text-xs">
                                    View All <ArrowUpRight className="ml-1 h-3 w-3" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Tabs defaultValue="all" className="w-full">
                                <TabsList className="bg-muted/50 mb-4 h-9">
                                    <TabsTrigger value="all" className="text-xs h-7">All Tasks</TabsTrigger>
                                    <TabsTrigger value="active" className="text-xs h-7">Active</TabsTrigger>
                                    <TabsTrigger value="completed" className="text-xs h-7">Completed</TabsTrigger>
                                </TabsList>
                                <TabsContent value="all" className="space-y-4">
                                    {isLoading ? (
                                        <div className="flex items-center justify-center py-10">
                                            <Loader2 className="h-8 w-8 animate-spin text-primary/40" />
                                        </div>
                                    ) : tasks.length === 0 ? (
                                        <div className="text-center py-10 bg-muted/20 rounded-2xl border-2 border-dashed border-muted">
                                            <p className="text-sm text-muted-foreground">No tasks yet.</p>
                                        </div>
                                    ) : (
                                        tasks.slice(0, 5).map((task) => (
                                            <div key={task.id} className="flex items-center gap-4 p-3 rounded-xl border bg-background/50 hover:bg-background transition-colors cursor-pointer group">
                                                <div className="h-10 w-10 rounded-lg bg-primary/5 flex items-center justify-center border border-primary/10 group-hover:bg-primary/10 transition-colors">
                                                    <CheckSquare className="h-5 w-5 text-primary" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium leading-none mb-1 truncate">{task.title}</p>
                                                    <div className="flex items-center gap-2">
                                                        <Badge variant="outline" className="text-[10px] h-4 px-1.5 uppercase font-bold tracking-wider">General</Badge>
                                                        <span className="text-[11px] text-muted-foreground flex items-center">
                                                            <Clock className="mr-1 h-3 w-3" /> {task.due_date ? `Due ${new Date(task.due_date).toLocaleDateString()}` : "No due date"}
                                                        </span>
                                                    </div>
                                                </div>
                                                <Badge className={`${task.priority === 'urgent' ? 'bg-rose-500/10 text-rose-500' :
                                                    task.priority === 'high' ? 'bg-amber-500/10 text-amber-500' :
                                                        'bg-blue-500/10 text-blue-500'
                                                    } border-none capitalize`}>
                                                    {task.priority}
                                                </Badge>
                                            </div>
                                        ))
                                    )}
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm bg-card/40 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Productivity Trend</CardTitle>
                            <CardDescription>Tasks created vs completed over the last 7 days</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ProductivityChart tasks={tasks} />
                        </CardContent>
                    </Card>
                </div>

                <div className="flex flex-col gap-8 lg:col-span-1 border-none">
                    <Card className="border-none shadow-sm bg-card/40 backdrop-blur-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/70">Task Distribution</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[220px] pb-6">
                            <DashboardCharts tasks={tasks} projects={projects} />
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm bg-card/40 backdrop-blur-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/70">Upcoming Deadlines</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <UpcomingDeadlines tasks={tasks} />
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm bg-card/40 backdrop-blur-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/70">Project Progress</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ProjectProgress projects={projects} tasks={tasks} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
