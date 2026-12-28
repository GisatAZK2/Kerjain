import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Bell, Check, Moon, ShieldCheck, Smartphone, Zap } from 'lucide-react';
import { GuestLayout } from '@/layouts/guest-layout';
import { BrutCard, PriorityBadge } from '@/components/brut';

export default function Welcome() {
    const previewTasks = [
        { title: 'Kumpul laporan praktikum', priority: 'high' as const, due: 'Hari ini, 21:00', done: false },
        { title: 'Uji pengingat di Android', priority: 'medium' as const, due: 'Besok, 10:00', done: false },
        { title: 'Rapikan catatan kuliah', priority: 'low' as const, due: 'Selesai', done: true },
    ];

    const features = [
        {
            icon: Zap,
            title: 'Catat ≤ 10 detik',
            desc: 'Formulir ringkas, Enter langsung tersimpan. Fokus pada yang perlu dikerjakan.',
            tone: 'yellow' as const,
        },
        {
            icon: Bell,
            title: 'Pengingat Web Push',
            desc: 'Notifikasi sebelum tenggat langsung ke perangkat + kotak masuk cadangan.',
            tone: 'pink' as const,
        },
        {
            icon: Smartphone,
            title: 'Siap jadi PWA',
            desc: 'Pasang di layar utama ponsel atau laptop. Tetap ramah saat koneksi offline.',
            tone: 'green' as const,
        },
        {
            icon: Moon,
            title: 'Mode Gelap Pekat',
            desc: 'Latar hitam murni dengan bayangan kuning tegas. Nyaman dipakai malam hari.',
            tone: 'surface' as const,
        },
    ];

    return (
        <GuestLayout>
            <Head title="Catat Cepat, Diingatkan Tepat Waktu" />

            {/* Hero Section */}
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
                <div className="grid items-center gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-7 space-y-6">
                        <span className="inline-flex items-center gap-2 rounded-[4px] border-2 border-[#0A0A0A] bg-accent-yellow px-3 py-1 font-display text-xs font-bold uppercase tracking-wide text-[#0A0A0A] shadow-[3px_3px_0_0_var(--shadow-color)]">
                            <ShieldCheck className="h-4 w-4" />
                            Gratis • PWA • Bahasa Indonesia
                        </span>

                        <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                            Catat cepat.
                            <br />
                            <span className="inline-block mt-1 rounded-[4px] border-[3px] border-[#0A0A0A] bg-accent-pink px-2.5 py-0.5 text-[#0A0A0A] shadow-[4px_4px_0_0_var(--shadow-color)]">
                                Diingatkan
                            </span>{' '}
                            tepat waktu.
                        </h1>

                        <p className="max-w-xl text-base sm:text-lg text-fg-muted leading-relaxed">
                            Kerjain adalah task tracker pribadi untuk mahasiswa dan pekerja muda.
                            Lihat tugas hari ini, atur pengingat, simpan aman di database, dan akses dari ponsel maupun laptop.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Link
                                href="/register"
                                className="inline-flex min-h-[50px] items-center gap-2 rounded-[4px] border-[3px] border-[#0A0A0A] bg-accent-yellow px-6 py-3 font-display text-base font-bold text-[#0A0A0A] shadow-[4px_4px_0_0_var(--shadow-color)] brut-press"
                            >
                                Mulai Gratis
                                <ArrowRight className="h-5 w-5" />
                            </Link>
                            <Link
                                href="/login"
                                className="inline-flex min-h-[50px] items-center gap-2 rounded-[4px] border-[3px] border-border-strong bg-surface px-6 py-3 font-display text-base font-bold text-fg shadow-[4px_4px_0_0_var(--shadow-color)] brut-press"
                            >
                                Sudah punya akun
                            </Link>
                        </div>
                    </div>

                    {/* Kartu Pratinjau */}
                    <div className="lg:col-span-5">
                        <BrutCard className="p-0 overflow-hidden">
                            <div className="flex items-center justify-between border-b-[3px] border-border-strong bg-accent-blue px-4 py-3 text-[#0A0A0A]">
                                <span className="font-display text-sm font-bold">Pratinjau — Hari Ini</span>
                                <span className="rounded-[3px] border-2 border-[#0A0A0A] bg-accent-yellow px-2 py-0.5 text-xs font-bold">
                                    2 aktif
                                </span>
                            </div>
                            <div className="space-y-3 p-4">
                                {previewTasks.map((t) => (
                                    <div
                                        key={t.title}
                                        className="flex items-start gap-3 rounded-[4px] border-2 border-border-strong bg-surface-muted p-3"
                                    >
                                        <span
                                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px] border-2 border-border-strong ${
                                                t.done ? 'bg-accent-green text-[#0A0A0A]' : 'bg-surface'
                                            }`}
                                        >
                                            {t.done && <Check className="h-4 w-4" strokeWidth={3.5} />}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p
                                                className={`font-display text-sm font-bold ${
                                                    t.done ? 'line-through text-fg-muted' : ''
                                                }`}
                                            >
                                                {t.title}
                                            </p>
                                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                                <PriorityBadge priority={t.priority} />
                                                <span className="text-xs font-medium text-fg-muted">{t.due}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </BrutCard>
                    </div>
                </div>
            </section>

            {/* Fitur Singkat */}
            <section className="border-t-[3px] border-border-strong bg-surface-muted py-12 sm:py-16">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <h2 className="mb-8 font-display text-2xl font-bold sm:text-3xl">
                        Fokus pada empat hal penting.
                    </h2>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((item) => {
                            const Icon = item.icon;
                            return (
                                <BrutCard key={item.title} tone={item.tone} className="flex flex-col gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-[4px] border-2 border-[#0A0A0A] bg-surface text-fg">
                                        <Icon className="h-5 w-5" strokeWidth={2.5} />
                                    </div>
                                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                                    <p className="text-sm leading-relaxed opacity-90">{item.desc}</p>
                                </BrutCard>
                            );
                        })}
                    </div>
                </div>
            </section>
        </GuestLayout>
    );
}
