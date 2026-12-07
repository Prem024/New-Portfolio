import React from 'react';
import {
  Server,
  RefreshCw,
  HardDrive,
  ShieldCheck,
  Cpu,
  Package,
  AlertTriangle,
  BookOpen,
  MessageSquare,
  Activity,
  Database,
  FileCheck2,
  Clock,
  Landmark,
} from 'lucide-react';

interface ProjectMockupProps {
  type: 'finance' | 'loan-lead' | 'grocery-stock' | 'techtales' | 'estate-ai';
  title?: string;
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({ type }) => {
  if (type === 'finance') {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-[#F8FAFC] dark:bg-[#0c0d11] rounded-xl border border-[#E2E8F0] dark:border-white/[0.08] p-4 flex flex-col justify-between overflow-hidden group">
        {/* Subtle grid & ambient glass glow */}
        <div className="absolute inset-0 bg-grid-pattern opacity-60 dark:opacity-25 pointer-events-none" />
        <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-emerald-500/[0.08] dark:bg-emerald-500/[0.07] blur-3xl pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-70" />
        <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-cyan-500/[0.06] blur-3xl pointer-events-none" />

        {/* Minimal Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#E2E8F0] dark:border-white/[0.06] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#FFFFFF] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/[0.08] flex items-center justify-center">
              <Landmark className="w-3.5 h-3.5 text-[#059669] dark:text-emerald-400" />
            </div>
            <span className="text-[11px] font-mono text-[#475569] dark:text-zinc-400 tracking-tight">
              trk_finance.system/ledger
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#059669] dark:text-emerald-400 bg-[#059669]/10 dark:bg-emerald-500/[0.08] backdrop-blur-md px-2.5 py-0.5 rounded-full border border-[#059669]/20 dark:border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669] dark:bg-emerald-400 animate-pulse" />
            REDIS 12ms
          </div>
        </div>

        {/* Minimalist Bento Metrics Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-2.5 my-3.5">
          {/* Primary Glass Tile: Loan Lifecycle */}
          <div className="sm:col-span-7 p-3 rounded-xl bg-[#FFFFFF] dark:bg-white/[0.03] backdrop-blur-md border border-[#E2E8F0] dark:border-white/[0.07] hover:border-[#059669]/40 dark:hover:border-emerald-500/30 dark:hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between gap-2.5 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#475569] dark:text-zinc-400 flex items-center gap-1.5">
                <Activity className="w-3 h-3 text-[#059669] dark:text-emerald-400" />
                Loan Pipeline
              </span>
              <span className="text-[9px] font-mono text-[#059669] dark:text-emerald-400 bg-[#059669]/10 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded border border-[#059669]/20 dark:border-emerald-500/20">
                ACTIVE
              </span>
            </div>
            <div>
              <p className="text-base font-semibold tracking-tight text-[#0F172A] dark:text-white">
                End-to-End Lifecycle
              </p>
              <div className="mt-2 h-1 w-full rounded-full bg-[#E2E8F0] dark:bg-white/[0.06] overflow-hidden flex gap-0.5">
                <span className="h-full w-[45%] rounded-full bg-[#059669] dark:bg-emerald-400/80" />
                <span className="h-full w-[32%] rounded-full bg-cyan-500/80 dark:bg-cyan-400/70" />
                <span className="h-full w-[23%] rounded-full bg-slate-400/70 dark:bg-zinc-500/60" />
              </div>
              <p className="mt-1.5 text-[10px] font-mono text-[#475569] dark:text-zinc-400">
                Origination · EMI · Settlement
              </p>
            </div>
          </div>

          {/* Secondary Glass Tile: Amortization */}
          <div className="sm:col-span-5 p-3 rounded-xl bg-[#FFFFFF] dark:bg-white/[0.03] backdrop-blur-md border border-[#E2E8F0] dark:border-white/[0.07] hover:border-cyan-500/40 dark:hover:border-cyan-500/30 dark:hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between gap-2 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#475569] dark:text-zinc-400">
                EMI Engine
              </span>
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            </div>
            <div>
              <p className="text-lg font-bold font-mono text-[#059669] dark:text-emerald-400 tracking-tight">
                0.00%
              </p>
              <p className="text-[10px] text-[#475569] dark:text-zinc-400 mt-0.5">
                Ledger discrepancy
              </p>
            </div>
          </div>

          {/* Bottom-Left Tile: ACID Storage */}
          <div className="sm:col-span-5 p-3 rounded-xl bg-[#FFFFFF] dark:bg-white/[0.025] backdrop-blur-md border border-[#E2E8F0] dark:border-white/[0.07] hover:border-[#CBD5E1] dark:hover:border-white/20 dark:hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between gap-2 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#475569] dark:text-zinc-400 flex items-center gap-1.5">
                <Database className="w-3 h-3 text-[#0F172A] dark:text-zinc-300" />
                Database
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold font-mono text-[#0F172A] dark:text-white">
                PostgreSQL ACID
              </p>
              <p className="text-[10px] text-[#475569] dark:text-zinc-400 mt-0.5">
                Sequelize ORM
              </p>
            </div>
          </div>

          {/* Bottom-Right Tile: Background Jobs */}
          <div className="sm:col-span-7 p-3 rounded-xl bg-[#FFFFFF] dark:bg-white/[0.025] backdrop-blur-md border border-[#E2E8F0] dark:border-white/[0.07] hover:border-[#CBD5E1] dark:hover:border-white/20 dark:hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between gap-2 shadow-sm dark:shadow-none">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#475569] dark:text-zinc-400">
              Automated Daemons
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="px-2 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-black/30 border border-[#E2E8F0] dark:border-white/[0.05] flex items-center gap-1.5">
                <FileCheck2 className="w-3 h-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-mono text-[#0F172A] dark:text-zinc-200 truncate">Puppeteer</p>
                  <p className="text-[9px] font-mono text-cyan-700 dark:text-cyan-400">PDF Ready</p>
                </div>
              </div>
              <div className="px-2 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-black/30 border border-[#E2E8F0] dark:border-white/[0.05] flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-[#059669] dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-mono text-[#0F172A] dark:text-zinc-200 truncate">Node-Cron</p>
                  <p className="text-[9px] font-mono text-[#059669] dark:text-emerald-400">Scheduled</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Footer Status */}
        <div className="relative z-10 flex items-center justify-between pt-2.5 border-t border-[#E2E8F0] dark:border-white/[0.06] font-mono text-[10px] text-[#475569] dark:text-zinc-400">
          <span>Recovery Recon · Synced</span>
          <span className="text-[#059669] dark:text-emerald-400 font-medium">RBAC Protected</span>
        </div>
      </div>
    );
  }

  if (type === 'loan-lead') {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-[#F8FAFC] dark:bg-[#0c0d11] rounded-xl border border-[#E2E8F0] dark:border-white/[0.08] p-4 flex flex-col justify-between overflow-hidden group">
        <div className="absolute inset-0 bg-dot-pattern opacity-60 dark:opacity-30 pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#E2E8F0] dark:border-white/[0.06] pb-3">
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span className="text-[11px] font-mono text-[#475569] dark:text-zinc-400">lead_underwriting_stream.ts</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-200 dark:border-cyan-500/20">
            <RefreshCw className="w-3 h-3 animate-spin text-cyan-600 dark:text-cyan-400" />
            node-cron: ACTIVE
          </div>
        </div>

        {/* Workflow steps */}
        <div className="relative z-10 space-y-2 my-3">
          <div className="flex items-center justify-between p-2 rounded-lg bg-[#FFFFFF] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.05] text-xs shadow-sm dark:shadow-none">
            <span className="font-mono text-[#0F172A] dark:text-zinc-300 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#059669] dark:text-emerald-400" />
              Applicant Verification Link
            </span>
            <span className="text-[10px] font-mono text-[#059669] dark:text-emerald-400 bg-[#059669]/10 dark:bg-emerald-500/10 px-2 py-0.5 rounded">
              VERIFIED
            </span>
          </div>

          <div className="flex items-center justify-between p-2 rounded-lg bg-[#FFFFFF] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.05] text-xs shadow-sm dark:shadow-none">
            <span className="font-mono text-[#0F172A] dark:text-zinc-300 flex items-center gap-2">
              <Server className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              Google Drive Cloud Folder
            </span>
            <span className="text-[10px] font-mono text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 px-2 py-0.5 rounded">
              AUTO-CREATED
            </span>
          </div>

          <div className="flex items-center justify-between p-2 rounded-lg bg-[#FFFFFF] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.05] text-xs shadow-sm dark:shadow-none">
            <span className="font-mono text-[#0F172A] dark:text-zinc-300 flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              Scheduled Reminder Daemon
            </span>
            <span className="text-[10px] font-mono text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-2 py-0.5 rounded">
              ALTERNATE-DAY RUN
            </span>
          </div>
        </div>

        {/* Footer log */}
        <div className="relative z-10 font-mono text-[10px] text-[#475569] dark:text-zinc-400 flex items-center justify-between bg-[#FFFFFF] dark:bg-black/40 p-2 rounded border border-[#E2E8F0] dark:border-white/[0.04]">
          <span>Audit Status: Document Approved</span>
          <span className="text-[#059669] dark:text-emerald-400 font-medium">Nodemailer Dispatched</span>
        </div>
      </div>
    );
  }

  if (type === 'grocery-stock') {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-[#F8FAFC] dark:bg-[#0c0d11] rounded-xl border border-[#E2E8F0] dark:border-white/[0.08] p-4 flex flex-col justify-between overflow-hidden group">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 dark:opacity-30 pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#E2E8F0] dark:border-white/[0.06] pb-3">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-[#059669] dark:text-emerald-400" />
            <span className="text-[11px] font-mono text-[#475569] dark:text-zinc-400">grocery_inventory_engine</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#059669] dark:text-emerald-400 bg-[#059669]/10 dark:bg-emerald-500/10 px-2 py-0.5 rounded border border-[#059669]/20 dark:border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669] dark:bg-emerald-400 animate-pulse" />
            REDUX: SYNCED
          </div>
        </div>

        {/* Inventory Metrics */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2 my-3">
          <div className="p-2.5 rounded-lg bg-[#FFFFFF] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.06] shadow-sm dark:shadow-none min-w-0">
            <p className="text-[10px] font-mono text-[#475569] dark:text-zinc-400">STOCK IN/OUT</p>
            <p className="text-sm sm:text-base font-bold font-mono text-[#0F172A] dark:text-white mt-0.5 truncate">AUTO-ADJUST</p>
            <span className="text-[9px] text-[#059669] dark:text-emerald-400 font-medium">Atomic Mutation</span>
          </div>
          <div className="p-2.5 rounded-lg bg-[#FFFFFF] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.06] shadow-sm dark:shadow-none min-w-0">
            <p className="text-[10px] font-mono text-[#475569] dark:text-zinc-400">LOW-STOCK ALERT</p>
            <p className="text-sm sm:text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-0.5 truncate">MONITORED</p>
            <span className="text-[9px] text-[#475569] dark:text-zinc-400">Threshold: 15 units</span>
          </div>
          <div className="p-2.5 rounded-lg bg-[#FFFFFF] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.06] shadow-sm dark:shadow-none min-w-0">
            <p className="text-[10px] font-mono text-[#475569] dark:text-zinc-400">SUPPLIER SYNC</p>
            <p className="text-sm sm:text-base font-bold font-mono text-cyan-700 dark:text-cyan-400 mt-0.5 truncate">CONNECTED</p>
            <span className="text-[9px] text-[#475569] dark:text-zinc-400">CRUD Active</span>
          </div>
        </div>

        {/* Live Transaction Stream */}
        <div className="relative z-10 bg-[#FFFFFF] dark:bg-black/40 rounded-lg p-2.5 border border-[#E2E8F0] dark:border-white/[0.04] font-mono text-[11px] space-y-1.5 text-[#475569] dark:text-zinc-400 shadow-sm dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#475569] dark:text-zinc-400">
            <span>[API: Express / MongoDB Mongoose]</span>
            <span className="text-[#059669] dark:text-emerald-400 font-medium">200 OK</span>
          </div>
          <div className="text-[#0F172A] dark:text-zinc-300 break-all sm:break-normal">
            POST /api/stock/transaction {"{ type: 'stock_out', qty: 24 }"}
          </div>
          <div className="text-[10px] text-[#475569] dark:text-zinc-400 flex flex-wrap items-center justify-between gap-1">
            <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-3 h-3" /> Auto reorder trigger active
            </span>
            <span className="text-[#475569] dark:text-zinc-400">JWT Admin Auth Guard</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'techtales') {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-[#F8FAFC] dark:bg-[#0c0d11] rounded-xl border border-[#E2E8F0] dark:border-white/[0.08] p-4 flex flex-col justify-between overflow-hidden group">
        <div className="absolute inset-0 bg-dot-pattern opacity-60 dark:opacity-30 pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#E2E8F0] dark:border-white/[0.06] pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span className="text-[11px] font-mono text-[#475569] dark:text-zinc-400">techtales_author_studio</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-200 dark:border-cyan-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-400 animate-pulse" />
            LIVE ON VERCEL
          </div>
        </div>

        {/* Blog Post Flow */}
        <div className="relative z-10 space-y-2 my-3">
          <div className="flex items-center justify-between p-2 rounded-lg bg-[#FFFFFF] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.05] text-xs shadow-sm dark:shadow-none">
            <span className="font-mono text-[#0F172A] dark:text-zinc-300">
              Article: &quot;Building Scalable MERN Systems&quot;
            </span>
            <span className="text-[10px] font-mono text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 px-2 py-0.5 rounded">
              SLUG GENERATED
            </span>
          </div>

          <div className="flex items-center justify-between p-2 rounded-lg bg-[#FFFFFF] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.05] text-xs shadow-sm dark:shadow-none">
            <span className="font-mono text-[#0F172A] dark:text-zinc-300 flex items-center gap-2">
              <MessageSquare className="w-3.5 h-3.5 text-[#059669] dark:text-[#10b981]" />
              Reader Comment Thread
            </span>
            <span className="text-[10px] font-mono text-[#059669] dark:text-emerald-400 bg-[#059669]/10 dark:bg-emerald-500/10 px-2 py-0.5 rounded">
              NESTED CRUD
            </span>
          </div>

          <div className="flex items-center justify-between p-2 rounded-lg bg-[#FFFFFF] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.05] text-xs shadow-sm dark:shadow-none">
            <span className="font-mono text-[#0F172A] dark:text-zinc-300">
              JWT &amp; bcrypt Secure Session
            </span>
            <span className="text-[10px] font-mono text-[#475569] dark:text-zinc-300 bg-[#F1F5F9] dark:bg-white/5 px-2 py-0.5 rounded">
              AUTHENTICATED
            </span>
          </div>
        </div>

        {/* Footer log */}
        <div className="relative z-10 font-mono text-[10px] text-[#475569] dark:text-zinc-400 flex items-center justify-between bg-[#FFFFFF] dark:bg-black/40 p-2 rounded border border-[#E2E8F0] dark:border-white/[0.04]">
          <span>Redux Toolkit Global Store</span>
          <span className="text-cyan-700 dark:text-cyan-400 font-medium">Vite Fast HMR</span>
        </div>
      </div>
    );
  }

  // estate-ai
  return (
    <div className="relative w-full h-full min-h-[280px] bg-[#F8FAFC] dark:bg-[#0c0d11] rounded-xl border border-[#E2E8F0] dark:border-white/[0.08] p-4 flex flex-col justify-between overflow-hidden group">
      <div className="absolute inset-0 bg-grid-pattern opacity-60 dark:opacity-40 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#E2E8F0] dark:border-white/[0.06] pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <span className="text-[11px] font-mono text-[#475569] dark:text-zinc-400">estate_ai_inference_v1</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-500/10 px-2 py-0.5 rounded border border-purple-200 dark:border-purple-500/20">
          CONCEPT PROTOTYPE
        </div>
      </div>

      {/* Prompt & Prediction Box */}
      <div className="relative z-10 space-y-2.5 my-3">
        <div className="p-2.5 rounded-lg bg-[#FFFFFF] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.06] text-xs shadow-sm dark:shadow-none">
          <p className="text-[10px] font-mono text-[#475569] dark:text-zinc-400">QUERY PARSER</p>
          <p className="font-mono text-[#0F172A] dark:text-zinc-200 mt-0.5 text-[11px]">
            &quot;3BHK in Ahmedabad near SG Highway under budget with high ROI&quot;
          </p>
        </div>

        <div className="p-2.5 rounded-lg bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-500/20 text-xs">
          <div className="flex items-center justify-between text-[10px] font-mono text-purple-700 dark:text-purple-400">
            <span>SEMANTIC EMBEDDING MATCH</span>
            <span>SCORE: 96.4%</span>
          </div>
          <p className="text-[11px] text-[#475569] dark:text-zinc-300 mt-1">
            Top property match identified with projected 11.2% rental yield.
          </p>
        </div>
      </div>

      {/* Tech badges */}
      <div className="relative z-10 font-mono text-[10px] text-[#475569] dark:text-zinc-400 flex items-center justify-between bg-[#FFFFFF] dark:bg-black/40 p-2 rounded border border-[#E2E8F0] dark:border-white/[0.04]">
        <span>Vector Search Pipeline</span>
        <span className="text-purple-700 dark:text-purple-400 font-medium">MongoDB Documents</span>
      </div>
    </div>
  );
};
