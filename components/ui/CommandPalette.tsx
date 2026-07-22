"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { 
  Search, 
  UtensilsCrossed, 
  BookOpen, 
  Settings, 
  LogOut, 
  LayoutDashboard 
} from "lucide-react";
import { signOut } from "next-auth/react";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] sm:pt-[20vh]">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={() => setOpen(false)}
      />

      {/* Command Dialog */}
      <div className="relative z-50 w-full max-w-xl mx-4 overflow-hidden rounded-2xl bg-white/90 dark:bg-zinc-900/90 shadow-2xl ring-1 ring-black/5 dark:ring-white/10 backdrop-blur-xl">
        <Command 
          label="Global Command Menu"
          className="flex flex-col"
          loop
        >
          <div className="flex items-center px-4 border-b border-zinc-200 dark:border-zinc-800">
            <Search className="w-5 h-5 text-zinc-500 shrink-0" />
            <Command.Input 
              autoFocus
              placeholder="Type a command or search..."
              className="w-full px-3 py-4 text-base bg-transparent border-0 outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
            />
            <div className="flex items-center gap-1 shrink-0">
              <kbd className="px-2 py-1 text-xs font-semibold text-zinc-500 bg-zinc-100 dark:bg-zinc-800 rounded">ESC</kbd>
            </div>
          </div>

          <Command.List className="max-h-[300px] overflow-y-auto p-2 scroll-smooth">
            <Command.Empty className="py-6 text-sm text-center text-zinc-500">
              No results found.
            </Command.Empty>

            <Command.Group heading="Navigation" className="px-2 py-3 text-xs font-medium text-zinc-500">
              <Command.Item 
                onSelect={() => { router.push('/'); setOpen(false); }}
                className="flex items-center px-3 py-2.5 mt-1 text-sm text-zinc-700 dark:text-zinc-200 rounded-lg cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800 aria-selected:bg-zinc-100 dark:aria-selected:bg-zinc-800 aria-selected:text-zinc-900 dark:aria-selected:text-white transition-colors"
              >
                <LayoutDashboard className="w-4 h-4 mr-3" />
                Home Dashboard
              </Command.Item>
              <Command.Item 
                onSelect={() => { router.push('/batch'); setOpen(false); }}
                className="flex items-center px-3 py-2.5 mt-1 text-sm text-zinc-700 dark:text-zinc-200 rounded-lg cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800 aria-selected:bg-zinc-100 dark:aria-selected:bg-zinc-800 aria-selected:text-zinc-900 dark:aria-selected:text-white transition-colors"
              >
                <UtensilsCrossed className="w-4 h-4 mr-3" />
                Batch Meal Planner
              </Command.Item>
              <Command.Item 
                onSelect={() => { router.push('/cookbook'); setOpen(false); }}
                className="flex items-center px-3 py-2.5 mt-1 text-sm text-zinc-700 dark:text-zinc-200 rounded-lg cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800 aria-selected:bg-zinc-100 dark:aria-selected:bg-zinc-800 aria-selected:text-zinc-900 dark:aria-selected:text-white transition-colors"
              >
                <BookOpen className="w-4 h-4 mr-3" />
                My Cookbook
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Account" className="px-2 py-3 text-xs font-medium text-zinc-500 border-t border-zinc-200 dark:border-zinc-800 mt-2">
              <Command.Item 
                onSelect={() => { router.push('/settings'); setOpen(false); }}
                className="flex items-center px-3 py-2.5 mt-1 text-sm text-zinc-700 dark:text-zinc-200 rounded-lg cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800 aria-selected:bg-zinc-100 dark:aria-selected:bg-zinc-800 aria-selected:text-zinc-900 dark:aria-selected:text-white transition-colors"
              >
                <Settings className="w-4 h-4 mr-3" />
                Preferences & Settings
              </Command.Item>
              <Command.Item 
                onSelect={async () => { await signOut(); setOpen(false); }}
                className="flex items-center px-3 py-2.5 mt-1 text-sm text-red-600 dark:text-red-400 rounded-lg cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/30 aria-selected:bg-red-50 dark:aria-selected:bg-red-900/30 transition-colors"
              >
                <LogOut className="w-4 h-4 mr-3" />
                Sign Out
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
