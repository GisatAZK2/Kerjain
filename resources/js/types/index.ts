export type ThemeMode = 'system' | 'light' | 'dark';
export type TaskStatus = 'todo' | 'doing' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface AuthUser {
    id: number;
    name: string | null;
    email: string;
    timezone: string;
    theme: ThemeMode;
    onboarded: boolean;
}

export interface TaskReminderItem {
    id: number;
    remind_at: string;
    remind_local: string;
    offset_minutes: number | null;
}

export interface TaskItem {
    id: number;
    title: string;
    notes: string | null;
    status: TaskStatus;
    priority: TaskPriority;
    label: string | null;
    due_at: string | null;
    due_date: string | null;
    due_time: string | null;
    due_has_time: boolean;
    is_overdue: boolean;
    completed_at: string | null;
    reminders: TaskReminderItem[];
    created_at: string | null;
}

export interface TaskFilters {
    range: string;
    status: string;
    priority: string;
    q: string;
    sort: string;
    from: string;
    to: string;
}

export interface NotificationItem {
    id: string;
    title: string;
    body: string;
    url: string;
    read_at: string | null;
    created_at: string | null;
}

export interface SharedProps {
    appName: string;
    auth: {
        user: AuthUser | null;
    };
    unreadNotificationsCount: number;
    vapidPublicKey: string | null;
    flash: {
        success: string | null;
        error: string | null;
        undoTaskId: number | null;
    };
    [key: string]: unknown;
}
