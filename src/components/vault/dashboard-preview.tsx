import { Film, FolderPlus, Globe, Link2, LoaderCircle, Play, Search, Upload } from "lucide-react";

const box = "rounded-xl border border-[#E5E7EB] bg-white";

function Tag({ children }: { children: string }) {
  return (
    <span
      className="absolute -top-1.5 right-2 z-10 inline-flex items-center gap-1 rounded-r-sm bg-indigo-500 py-1 pl-2.5 pr-2 text-[10px] font-bold uppercase tracking-wider leading-none text-white shadow-[0_2px_10px_rgba(99,102,241,0.55)]"
      style={{ clipPath: "polygon(8px 0%, 100% 0%, 100% 100%, 8px 100%, 0% 50%)" }}
    >
      <span className="size-1 shrink-0 rounded-full bg-white/95" />
      {children}
    </span>
  );
}

export function DashboardPreview() {
  return (
    <div
      role="img"
      aria-label="Preview of the Super Vault workspace"
      className="space-y-3 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] p-3 text-left text-xs text-[#71717A] shadow-xl shadow-zinc-200/60 sm:p-5"
    >
      <div className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-white p-4 text-center text-[#52525B]">
        <Upload className="size-4 shrink-0" aria-hidden /> Drag &amp; drop links, photos, videos, files, docs, or PDFs here
      </div>
      <div className="grid gap-2 md:grid-cols-[1fr_1.4fr_auto_auto]">
        <div className={`${box} flex items-center gap-2 px-3 py-2`}>
          <Search className="size-3.5 shrink-0" aria-hidden /> Search your vault...
        </div>
        <div className={`${box} flex items-center gap-2 px-3 py-2`}>
          <Link2 className="size-3.5 shrink-0" aria-hidden /> Paste URL (YouTube, Drive, Site)...
        </div>
        <div className="rounded-xl bg-[#18181B] px-3 py-2 text-center font-medium text-white">
          Save Link
        </div>
        <div className={`${box} flex items-center justify-center gap-1.5 px-3 py-2 font-medium text-[#18181B]`}>
          <FolderPlus className="size-3.5 shrink-0" aria-hidden /> New Folder
        </div>
      </div>
      <p className="flex items-center justify-center gap-1.5 text-[#52525B] motion-safe:animate-pulse">
        <LoaderCircle className="size-3 motion-safe:animate-spin" aria-hidden /> Processing 1 item...
      </p>
      <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2">
        <div className="space-y-3">
          <div className={`${box} relative`}>
            <Tag>MERN</Tag>
            <div className="grid aspect-video place-items-center overflow-hidden rounded-t-xl bg-zinc-100">
              <Play className="size-6 text-zinc-700" aria-hidden />
            </div>
            <p className="p-2.5 font-medium text-[#18181B]">
              MERN auth tutorial
              <span className="block font-normal text-[#71717A]">youtube.com</span>
            </p>
          </div>
          <div className={`${box} flex gap-2 p-2.5`}>
            <Globe className="size-4 shrink-0 text-cyan-700" aria-hidden />
            <p className="min-w-0 font-medium text-[#18181B]">
              Tailwind CSS docs
              <span className="block truncate font-normal text-[#71717A]">tailwindcss.com</span>
            </p>
          </div>
        </div>
        <div className={`${box} overflow-hidden p-2`}>
          <div className="relative grid aspect-[3/4] place-items-center rounded-lg bg-gradient-to-b from-zinc-200 to-zinc-100">
            <span className="absolute left-2 top-2 rounded bg-[#18181B] px-1.5 py-0.5 text-[10px] font-semibold text-white">
              REEL
            </span>
            <Film className="size-7 text-zinc-600" aria-hidden />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-1">
            <p className="font-medium text-[#18181B]">Desk setup ideas</p>
            <span className="rounded-md border border-[#E5E7EB] px-2 py-1 text-[#52525B]">
              Move to
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
