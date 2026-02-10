"use client";

import { useMemo } from "react";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";
import { Task } from "@/store/useTaskStore";
import { Project } from "@/store/useProjectStore";

interface DashboardChartsProps {
    tasks: Task[];
    projects: Project[];
}

export function DashboardCharts({ tasks, projects }: DashboardChartsProps) {
    // Task Status Distribution
    const statusData = useMemo(() => {
        const counts = {
            todo: 0,
            "in-progress": 0,
            completed: 0,
        };
        tasks.forEach((t) => counts[t.status]++);

        return [
            { name: "To Do", value: counts.todo, color: "#3b82f6" },
            { name: "In Progress", value: counts["in-progress"], color: "#f59e0b" },
            { name: "Completed", value: counts.completed, color: "#10b981" },
        ].filter((item) => item.value > 0);
    }, [tasks]);

    // Task Priority Distribution
    const priorityData = useMemo(() => {
        const counts = {
            low: 0,
            medium: 0,
            high: 0,
            urgent: 0,
        };
        tasks.forEach((t) => counts[t.priority]++);

        return [
            { name: "Low", value: counts.low, color: "#64748b" },
            { name: "Medium", value: counts.medium, color: "#3b82f6" },
            { name: "High", value: counts.high, color: "#f59e0b" },
            { name: "Urgent", value: counts.urgent, color: "#ef4444" },
        ];
    }, [tasks]);

    // Tasks per Project
    const projectData = useMemo(() => {
        const projectMap: { [key: string]: { name: string; count: number; color: string } } = {};

        // Initialize with all projects
        projects.forEach(p => {
            projectMap[p.id] = { name: p.name, count: 0, color: p.color };
        });

        // Add "Unassigned" category
        projectMap["unassigned"] = { name: "Unassigned", count: 0, color: "#cbd5e1" };

        tasks.forEach((t) => {
            const pId = t.project_id || "unassigned";
            if (projectMap[pId]) {
                projectMap[pId].count++;
            } else if (pId !== "unassigned") {
                // If project exists in task but not in projects list (unlikely with RLS but good to handle)
                projectMap[pId] = { name: "Unknown", count: 1, color: "#94a3b8" };
            }
        });

        return Object.values(projectMap).filter(p => p.count > 0 || projects.length < 5);
    }, [tasks, projects]);

    if (tasks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground/40 space-y-2">
                <p className="text-sm font-medium uppercase tracking-wider">No data to display</p>
                <p className="text-xs">Create some tasks to see analytics</p>
            </div>
        );
    }

    return (
        <div className="w-full h-full pb-4">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={statusData}
                        cx="50%"
                        cy="45%"
                        innerRadius={45}
                        outerRadius={65}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {statusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ backgroundColor: 'oklch(0.15 0.03 260)', border: '1px solid oklch(1 0 0 / 0.2)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}
                        itemStyle={{ color: 'oklch(1 0 0)', fontSize: '13px', fontWeight: 600 }}
                    />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                        wrapperStyle={{ fontSize: '12px', paddingTop: '10px', color: 'oklch(1 0 0)', fontWeight: 500 }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
