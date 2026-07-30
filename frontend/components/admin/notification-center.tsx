"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAdminStore } from "@/store/admin-store";
import { Bell, CheckCheck, X } from "lucide-react";

export function NotificationCenter() {
  const { notificationCenterOpen, setNotificationCenterOpen, notifications, markNotificationRead, markAllNotificationsRead } = useAdminStore();

  return (
    <AnimatePresence>
      {notificationCenterOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            onClick={() => setNotificationCenterOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.95 }}
            className="fixed right-4 top-14 z-50 w-80 sm:w-96 rounded-xl bg-[#0a0a0f] border border-purple-500/20 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-purple-500/10">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-purple-400" />
                <span className="text-white text-sm font-medium">Notifications</span>
              </div>
              <button
                onClick={markAllNotificationsRead}
                className="text-[10px] text-purple-400 hover:text-purple-300 transition-all flex items-center gap-1"
              >
                <CheckCheck className="h-3 w-3" />
                Mark all read
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className="text-center py-8 text-sm text-gray-500">No notifications</p>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`px-4 py-3 border-b border-purple-500/5 hover:bg-purple-500/5 transition-all cursor-pointer ${
                      !n.read ? "border-l-2 border-l-purple-500" : ""
                    }`}
                    onClick={() => markNotificationRead(n.id)}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-white text-xs font-medium">{n.title}</p>
                        <p className="text-gray-500 text-[11px] mt-0.5 line-clamp-2">{n.description}</p>
                      </div>
                      <span className="text-[9px] text-gray-600 shrink-0">{n.time}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
