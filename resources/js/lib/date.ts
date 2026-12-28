export function formatDueDate(
    dueAtIso: string | null,
    dueHasTime: boolean,
    timezone: string
): string {
    if (!dueAtIso) {
        return 'Tanpa tenggat';
    }

    const date = new Date(dueAtIso);
    const datePart = new Intl.DateTimeFormat('id-ID', {
        timeZone: timezone,
        day: 'numeric',
        month: 'short',
    }).format(date);

    if (!dueHasTime) {
        return datePart;
    }

    const timePart = new Intl.DateTimeFormat('id-ID', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    }).format(date);

    return `${datePart}, ${timePart}`;
}

export function formatRelativeDateTime(iso: string | null, timezone: string): string {
    if (!iso) {
        return '';
    }
    return new Intl.DateTimeFormat('id-ID', {
        timeZone: timezone,
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    }).format(new Date(iso));
}

export const COMMON_TIMEZONES = [
    { value: 'Asia/Jakarta', label: 'WIB — Asia/Jakarta (UTC+7)' },
    { value: 'Asia/Makassar', label: 'WITA — Asia/Makassar (UTC+8)' },
    { value: 'Asia/Jayapura', label: 'WIT — Asia/Jayapura (UTC+9)' },
    { value: 'Asia/Singapore', label: 'Asia/Singapore (UTC+8)' },
    { value: 'Asia/Tokyo', label: 'Asia/Tokyo (UTC+9)' },
    { value: 'UTC', label: 'UTC (UTC+0)' },
    { value: 'Europe/London', label: 'Europe/London' },
    { value: 'America/New_York', label: 'America/New_York' },
];
