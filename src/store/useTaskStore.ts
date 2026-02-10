import { create } from "zustand";
import { supabase } from "@/lib/supabase";

export type Task = {
    id: string;
    title: string;
    description: string | null;
    status: "todo" | "in-progress" | "completed";
    priority: "low" | "medium" | "high" | "urgent";
    due_date: string | null;
    project_id: string | null;
    user_id: string;
    created_at: string;
    updated_at: string;
};

interface TaskState {
    tasks: Task[];
    isLoading: boolean;
    error: string | null;
    fetchTasks: () => Promise<void>;
    addTask: (task: Partial<Task>) => Promise<void>;
    updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;
    subscribeToTasks: () => () => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
    tasks: [],
    isLoading: false,
    error: null,

    fetchTasks: async () => {
        set({ isLoading: true, error: null });
        try {
            const { data, error } = await supabase
                .from("tasks")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;
            set({ tasks: data as Task[] });
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    addTask: async (task) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Not authenticated");

            const { data, error } = await supabase
                .from("tasks")
                .insert([{ ...task, user_id: user.id }])
                .select()
                .single();

            if (error) throw error;
            set({ tasks: [data as Task, ...get().tasks] });
        } catch (error: any) {
            set({ error: error.message });
        }
    },

    updateTask: async (id, updates) => {
        try {
            const { error } = await supabase
                .from("tasks")
                .update(updates)
                .eq("id", id);

            if (error) throw error;
            set({
                tasks: get().tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
            });
        } catch (error: any) {
            set({ error: error.message });
        }
    },

    deleteTask: async (id) => {
        try {
            const { error } = await supabase.from("tasks").delete().eq("id", id);
            if (error) throw error;
            set({ tasks: get().tasks.filter((t) => t.id !== id) });
        } catch (error: any) {
            set({ error: error.message });
        }
    },

    subscribeToTasks: () => {
        const channel = supabase
            .channel("tasks-channel")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "tasks" },
                (payload) => {
                    const { eventType, new: newRecord, old: oldRecord } = payload;
                    const { tasks } = get();

                    if (eventType === "INSERT") {
                        set({ tasks: [newRecord as Task, ...tasks] });
                    } else if (eventType === "UPDATE") {
                        set({
                            tasks: tasks.map((t) => (t.id === newRecord.id ? (newRecord as Task) : t)),
                        });
                    } else if (eventType === "DELETE") {
                        set({ tasks: tasks.filter((t) => t.id !== oldRecord.id) });
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    },
}));
