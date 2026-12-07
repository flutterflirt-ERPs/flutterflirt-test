"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  AlertTriangle,
  XCircle,
  Clock,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  X
} from "lucide-react";

export interface CronAlertItem {
  productId: string;
  productTitle: string;
  productBadge?: string;
  alertType: "failed" | "expired";
  cronTime: string;
  isEnabled: boolean;
  lastRunAt: string | null;
  reason: string;
}

interface CronAlertsBellProps {
  onSelectProduct?: (productId: string) => void;
  onAlertsLoaded?: (alerts: CronAlertItem[]) => void;
  align?: "left" | "right";
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const CronAlertsBell: React.FC<CronAlertsBellProps> = ({
  onSelectProduct,
  onAlertsLoaded,
  align = "right",
}) => {
  const router = useRouter();
  const [alerts, setAlerts] = useState<CronAlertItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const fetchAlerts = useCallback(async () => {
    const token = typeof window !== "undefined" ? sessionStorage.getItem("flutterflirt_admin_token") : null;
    if (!token) return;

    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/admin/cron-alerts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = await res.json();
      const list: CronAlertItem[] = Array.isArray(data.alerts) ? data.alerts : [];
      setAlerts(list);
      onAlertsLoaded?.(list);
    } catch (_) {
      // Non-fatal background check
    } finally {
      setLoading(false);
    }
  }, [onAlertsLoaded]);

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 60000);
    return () => clearInterval(interval);
  }, [fetchAlerts]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const hasAlerts = alerts.length > 0;

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        title={hasAlerts ? `${alerts.length} Cron Job Alert(s)` : "Cron Job Monitor (All Healthy)"}
        aria-label="Cron Job Alerts"
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl border transition-all cursor-pointer shadow-2xs ${
          hasAlerts
            ? "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
            : "border-[#cbe0fb] bg-white text-[#4a6382] hover:bg-[#edf5ff] hover:text-[#2563eb]"
        }`}
      >
        <Bell className={`h-4 w-4 ${hasAlerts ? "animate-[wiggle_1.8s_ease-in-out_infinite]" : ""}`} />
        {hasAlerts && (
          <span className="absolute -top-1.5 -right-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-extrabold text-white shadow-xs ring-2 ring-white">
            {alerts.length}
          </span>
        )}
      </button>

      {open && (
        <div
          className={`absolute top-11 z-50 w-80 sm:w-96 rounded-2xl border border-[#cbe0fb] bg-white shadow-2xl overflow-hidden ${
            align === "left" ? "left-0" : "right-0"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-[#f8fbff]">
            <div className="flex items-center gap-2">
              <Bell className={`h-4 w-4 ${hasAlerts ? "text-rose-600" : "text-[#2563eb]"}`} />
              <span className="text-xs font-bold text-[#10223d]">
                Cron Job Alerts
              </span>
              {hasAlerts && (
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                  {alerts.length} Issue{alerts.length > 1 ? "s" : ""}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={fetchAlerts}
                disabled={loading}
                title="Refresh Alerts"
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563eb] hover:bg-white transition cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white transition cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
            {!hasAlerts ? (
              <div className="p-6 text-center">
                <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-800">All Cron Jobs Healthy</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  No failed or expired database seed schedules detected.
                </p>
              </div>
            ) : (
              alerts.map((alert) => {
                const isFailed = alert.alertType === "failed";
                return (
                  <div
                    key={alert.productId}
                    className={`p-3.5 transition-colors hover:bg-slate-50/90 ${
                      isFailed ? "bg-rose-50/30" : "bg-amber-50/30"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${
                            isFailed
                              ? "bg-rose-100 text-rose-600"
                              : "bg-amber-100 text-amber-600"
                          }`}
                        >
                          {isFailed ? (
                            <XCircle className="h-4 w-4" />
                          ) : (
                            <AlertTriangle className="h-4 w-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <p className="text-xs font-bold text-[#10223d] truncate">
                              {alert.productTitle}
                            </p>
                            <span
                              className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                                isFailed
                                  ? "bg-rose-100 text-rose-700"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {isFailed ? "Cron Failed" : "Cron Expired"}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-700 mt-1 leading-relaxed break-words">
                            {alert.reason}
                          </p>
                          <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-400 font-medium">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {alert.lastRunAt
                                ? `Last run: ${new Date(alert.lastRunAt).toLocaleString()}`
                                : `Scheduled: ${alert.cronTime} UTC`}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          if (onSelectProduct) {
                            onSelectProduct(alert.productId);
                          } else {
                            router.push(`/flutterflirt-admin-login/products?cronAlert=${alert.productId}`);
                          }
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2563eb] hover:text-[#1d4ed8] cursor-pointer"
                      >
                        <span>Inspect Logs</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
