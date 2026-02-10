"use client";

import { useMemo } from "react";
import { Task } from "@/store/useTaskStore";
import { Clock, Calendar } from "lucide-react";
import { format, isAfter, isBefore, addDays } from "date-fns";
import { Badge } from "@/components/ui/badge";

interface UpcomingDeadlinesProps {
    tasks: Task[];
}

export function UpcomingDeadlines({ tasks }: UpcomingDeadlinesProps) {
    const upcomingTasks = useMemo(() => {
        const now = new Date();
        const nextWeek = addDays(now, 7);

        return tasks
            .filter((t) => {
                if (!t.due_date || t.status === "completed") return false;
                const dueDate = new Date(t.due_date);
                return isAfter(dueDate, now) && isBefore(dueDate, nextWeek);
            })
            .sort((a, b) => new Date(a.due_date!).getTime() - new Date(b.due_date!).getTime())
            .slice(0, 3);
    }, [tasks]);

    if (upcomingTasks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-6 text-muted-foreground/50 italic text-xs">
                <p>No deadlines in the next 7 days.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {upcomingTasks.map((task) => (
                <div key={task.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="p-2 rounded-full bg-amber-500/10 text-amber-500 shrink-0">
                        <Clock className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium leading-none mb-1 truncate">{task.title}</p>
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>{format(new Date(task.due_date!), "EEE, MMM d")}</span>
                        </div>
                    </div>
                    <Badge variant="outline" className="text-[10px] h-4 px-1 capitalize border-muted/60">
                        {task.priority}
                    </Badge>
                </div>
            ))}
        </div>
    );
}
