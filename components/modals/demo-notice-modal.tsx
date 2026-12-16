"use client";

import { useEffect, useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { ArrowUpRight, Info } from "lucide-react";
import { useLanguage } from "@/providers/language-provider";
import { useLenisModal } from "@/hooks/use-lenis-modal";

const STORAGE_KEY = "demo-notice-dismissed";
// Preloader holds for 1200ms and exits over 900ms; open just after it clears.
const OPEN_DELAY_MS = 2300;

export function DemoNoticeModal() {
    const { dict } = useLanguage();
    const t = dict.demoNotice;
    const [open, setOpen] = useState(false);
    useLenisModal(open);

    useEffect(() => {
        if (sessionStorage.getItem(STORAGE_KEY)) return;
        const timer = setTimeout(() => setOpen(true), OPEN_DELAY_MS);
        return () => clearTimeout(timer);
    }, []);

    const handleOpenChange = (next: boolean) => {
        setOpen(next);
        if (!next) sessionStorage.setItem(STORAGE_KEY, "1");
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent
                showCloseButton={true}
                className="flex flex-col sm:max-w-[520px] max-h-[85vh] p-0 gap-0 border-border/50 bg-background/95 backdrop-blur-xl overflow-hidden"
            >
                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent z-10" />

                <div className="relative px-8 pt-8 pb-4 shrink-0">
                    <span className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border border-border/50 bg-secondary/20 text-[10px] font-mono tracking-[0.25em] uppercase text-muted-foreground">
                        <Info className="w-3 h-3" />
                        {t.badge}
                    </span>
                    <DialogHeader className="gap-3">
                        <DialogTitle className="text-2xl font-bold tracking-tight">
                            {t.title}
                        </DialogTitle>
                        <DialogDescription className="text-muted-foreground text-sm leading-relaxed">
                            {t.description}
                        </DialogDescription>
                    </DialogHeader>
                </div>

                <div className="overflow-y-auto px-8 pb-8 pt-2 flex-1" data-lenis-prevent="true">
                    <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5 marker:text-primary/60">
                        {t.points.map((point) => (
                            <li key={point}>{point}</li>
                        ))}
                    </ul>

                    <p className="mt-5 text-xs text-muted-foreground/80 leading-relaxed">
                        {t.disclaimer}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 mt-6">
                        <button
                            onClick={() => handleOpenChange(false)}
                            className="flex-1 h-11 px-5 rounded-full bg-foreground text-background text-xs tracking-widest uppercase font-medium hover:opacity-85 transition-opacity duration-300"
                        >
                            {t.continue}
                        </button>
                        <a
                            href={t.creatorUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex-1 h-11 px-5 rounded-full border border-border/50 bg-secondary/20 flex items-center justify-center gap-2 text-xs tracking-widest uppercase font-medium text-foreground hover:bg-secondary/40 transition-colors duration-300"
                        >
                            {t.creatorCta}
                            <ArrowUpRight className="w-3 h-3 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent z-10" />
            </DialogContent>
        </Dialog>
    );
}
