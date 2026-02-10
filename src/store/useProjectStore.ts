import { create } from "zustand";
import { supabase } from "@/lib/supabase";

export type Project = {
    id: string;
    name: string;
    description: string | null;
    color: string;
    user_id: string;
    created_at: string;
};

interface ProjectState {
    projects: Project[];
    isLoading: boolean;
    error: string | null;
    fetchProjects: () => Promise<void>;
    addProject: (project: Partial<Project>) => Promise<void>;
    deleteProject: (id: string) => Promise<void>;
    subscribeToProjects: () => () => void;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
    projects: [],
    isLoading: false,
    error: null,

    fetchProjects: async () => {
        set({ isLoading: true, error: null });
        try {
            const { data, error } = await supabase
                .from("projects")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;
            set({ projects: data as Project[] });
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    addProject: async (project) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Not authenticated");

            const { data, error } = await supabase
                .from("projects")
                .insert([{ ...project, user_id: user.id }])
                .select()
                .single();

            if (error) throw error;
            set({ projects: [data as Project, ...get().projects] });
        } catch (error: any) {
            set({ error: error.message });
        }
    },

    deleteProject: async (id) => {
        try {
            const { error } = await supabase.from("projects").delete().eq("id", id);
            if (error) throw error;
            set({ projects: get().projects.filter((p) => p.id !== id) });
        } catch (error: any) {
            set({ error: error.message });
        }
    },

    subscribeToProjects: () => {
        const channel = supabase
            .channel("projects-channel")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "projects" },
                (payload) => {
                    const { eventType, new: newRecord, old: oldRecord } = payload;
                    const { projects } = get();

                    if (eventType === "INSERT") {
                        set({ projects: [newRecord as Project, ...projects] });
                    } else if (eventType === "UPDATE") {
                        set({
                            projects: projects.map((p) => (p.id === newRecord.id ? (newRecord as Project) : p)),
                        });
                    } else if (eventType === "DELETE") {
                        set({ projects: projects.filter((p) => p.id !== oldRecord.id) });
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    },
}));
