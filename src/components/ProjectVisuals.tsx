import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArchiveRestore,
  Database,
  Globe,
  KeyRound,
  Lock,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*  PROJECT 01: Interactive Inventory Architecture Schematic                   */
/* -------------------------------------------------------------------------- */

const rolePermissions = {
  admin: {
    label: 'Admin Role',
    badge: 'Full Access',
    capabilities: [
      { label: 'Inventory CRUD & Stock Control', allowed: true },
      { label: 'Restore Soft-Deleted Records', allowed: true },
      { label: 'Activate / Deactivate Users', allowed: true },
      { label: 'Role-Based Access Policies', allowed: true },
    ],
  },
  employee: {
    label: 'Employee Role',
    badge: 'Scoped Access',
    capabilities: [
      { label: 'Inventory Operations (Scoped)', allowed: true },
      { label: 'Authenticated Session Required', allowed: true },
      { label: 'User Activation Controls', allowed: false },
      { label: 'Permanent Record Deletion', allowed: false },
    ],
  },
};

export function InventoryVisual() {
  const [role, setRole] = useState<'admin' | 'employee'>('admin');
  const activeRole = rolePermissions[role];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#000000]/90 p-5 sm:p-6">
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#D4A017]/20 blur-[70px]"
      />

      <div className="relative z-10">
        {/* Top chrome header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4A017]/40 bg-[#D4A017]/15 text-[#D4A017]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wider text-white uppercase">
                RBAC Architecture
              </p>
              <p className="font-mono text-[10px] text-[#A0AEC0]">
                Interactive permission preview
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0B1114] px-3 py-1 font-mono text-[10px] text-[#D4A017]">
            <Globe className="h-3 w-3 text-[#D4A017]" />
            RTL Ready
          </span>
        </div>

        {/* Role toggle switcher */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#0B1114]/80 p-1.5">
          {(['admin', 'employee'] as const).map((item) => {
            const isActive = role === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setRole(item)}
                className={`relative rounded-lg px-3 py-2 font-mono text-xs font-medium capitalize transition-colors ${
                  isActive ? 'text-white' : 'text-[#A0AEC0] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="inventoryRoleToggle"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-lg border border-[#D4A017]/55 bg-[#D4A017]/25"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {item === 'admin' ? (
                    <ShieldCheck className="h-3.5 w-3.5" />
                  ) : (
                    <Users className="h-3.5 w-3.5" />
                  )}
                  {item}
                </span>
              </button>
            );
          })}
        </div>

        {/* Permission state display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-5 rounded-xl border border-white/10 bg-[#0B1114]/60 p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-white">
                {activeRole.label}
              </span>
              <span className="rounded-md border border-[#D4A017]/35 bg-[#D4A017]/15 px-2 py-0.5 font-mono text-[10px] text-[#D4A017]">
                {activeRole.badge}
              </span>
            </div>
            <ul className="space-y-2.5">
              {activeRole.capabilities.map((cap) => (
                <li
                  key={cap.label}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <span
                    className={
                      cap.allowed ? 'text-[#E2E8F0]' : 'text-[#A0AEC0]/60'
                    }
                  >
                    {cap.label}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] ${
                      cap.allowed
                        ? 'border border-[#D4A017]/40 bg-[#D4A017]/15 text-[#D4A017]'
                        : 'border border-white/10 bg-white/5 text-[#A0AEC0]/60'
                    }`}
                  >
                    {cap.allowed ? 'ALLOW' : 'DENY'}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom schema pillars */}
      <div className="relative z-10 mt-5 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-4">
        <div className="rounded-xl border border-white/8 bg-[#0B1114]/75 p-2.5 text-center transition-all duration-250 hover:-translate-y-0.5 hover:border-[#D4A017]/50 hover:bg-[#D4A017]/12">
          <ArchiveRestore className="mx-auto mb-1 h-4 w-4 text-[#D4A017]" />
          <p className="font-mono text-[10px] text-[#E2E8F0]">Soft Deletes</p>
        </div>
        <div className="rounded-xl border border-white/8 bg-[#0B1114]/75 p-2.5 text-center transition-all duration-250 hover:-translate-y-0.5 hover:border-[#D4A017]/50 hover:bg-[#D4A017]/12">
          <UserCheck className="mx-auto mb-1 h-4 w-4 text-[#D4A017]" />
          <p className="font-mono text-[10px] text-[#E2E8F0]">User Status</p>
        </div>
        <div className="rounded-xl border border-white/8 bg-[#0B1114]/75 p-2.5 text-center transition-all duration-250 hover:-translate-y-0.5 hover:border-[#D4A017]/50 hover:bg-[#D4A017]/12">
          <Database className="mx-auto mb-1 h-4 w-4 text-[#D4A017]" />
          <p className="font-mono text-[10px] text-[#E2E8F0]">Relations</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  PROJECT 02: Interactive REST API Endpoint Explorer Visual                  */
/* -------------------------------------------------------------------------- */

interface EndpointSpec {
  id: string;
  method: 'GET' | 'POST';
  path: string;
  auth: boolean;
  summary: string;
  response: string;
}

const API_ENDPOINTS: EndpointSpec[] = [
  {
    id: 'login',
    method: 'POST',
    path: '/api/login',
    auth: false,
    summary: 'Sanctum Token Auth',
    response: `{
  "status": "success",
  "auth": "Laravel Sanctum",
  "data": {
    "role": "admin | employee",
    "token_type": "Bearer"
  }
}`,
  },
  {
    id: 'tasks',
    method: 'GET',
    path: '/api/tasks',
    auth: true,
    summary: 'Tasks & Assignees',
    response: `{
  "status": "success",
  "data": {
    "resource": "tasks",
    "includes": ["assignees", "subtasks"],
    "validation": "FormRequest"
  }
}`,
  },
  {
    id: 'assign',
    method: 'POST',
    path: '/api/tasks/{id}/assignees',
    auth: true,
    summary: 'Multiple Assignees',
    response: `{
  "status": "success",
  "relation": "belongsToMany",
  "action": "sync multiple employees",
  "access": "authorized role"
}`,
  },
  {
    id: 'subtasks',
    method: 'GET',
    path: '/api/tasks/{id}/subtasks',
    auth: true,
    summary: 'Subtask Management',
    response: `{
  "status": "success",
  "relation": "hasMany(Subtask::class)",
  "format": "JSON API Resource",
  "scoped": true
}`,
  },
];

export function TaskFlowVisual() {
  const [selectedId, setSelectedId] = useState<string>('tasks');
  const activeEndpoint =
    API_ENDPOINTS.find((ep) => ep.id === selectedId) ?? API_ENDPOINTS[0];

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#000000]/90 p-5 sm:p-6">
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#D4A017]/20 blur-[70px]"
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          {/* Top chrome header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4A017]/40 bg-[#D4A017]/15 text-[#D4A017]">
                <KeyRound className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-white uppercase">
                  REST API Explorer
                </p>
                <p className="font-mono text-[10px] text-[#A0AEC0]">
                  Illustrative endpoint architecture
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A017]/35 bg-[#D4A017]/12 px-3 py-1 font-mono text-[10px] text-[#D4A017]">
              <Lock className="h-3 w-3 text-[#D4A017]" />
              Sanctum
            </span>
          </div>

          {/* Endpoint selector list */}
          <div className="mt-4 space-y-2">
            {API_ENDPOINTS.map((endpoint) => {
              const isSelected = endpoint.id === selectedId;
              return (
                <button
                  key={endpoint.id}
                  type="button"
                  onClick={() => setSelectedId(endpoint.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left font-mono text-xs transition-all duration-200 ${
                    isSelected
                      ? 'border-[#D4A017]/55 bg-[#D4A017]/18 text-white shadow-[0_0_20px_-8px_rgba(212, 160, 23,0.8)]'
                      : 'border-white/8 bg-[#0B1114]/60 text-[#A0AEC0] hover:border-white/20 hover:text-white'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                        endpoint.method === 'POST'
                          ? 'bg-[#D4A017]/25 text-[#D4A017]'
                          : 'bg-white/10 text-white'
                      }`}
                    >
                      {endpoint.method}
                    </span>
                    <span className="truncate">{endpoint.path}</span>
                  </span>
                  {endpoint.auth && (
                    <Lock className="h-3 w-3 shrink-0 text-[#D4A017]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* JSON response preview */}
        <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#080B0D]/95">
          <div className="flex items-center justify-between border-b border-white/8 px-3.5 py-2 font-mono text-[10px] text-[#A0AEC0]">
            <span>{activeEndpoint.summary}</span>
            <span className="text-[#D4A017]">application/json</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.pre
              key={activeEndpoint.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="overflow-x-auto p-3.5 font-mono text-[11px] leading-5 text-[#D1D5DB] sm:text-xs"
            >
              <code>{activeEndpoint.response}</code>
            </motion.pre>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
