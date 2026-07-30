"use client";

import { Mail } from "lucide-react";

export default function AdminNewsletterPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
          <Mail className="h-6 w-6 text-purple-400" />
        </div>
        <h2 className="text-white font-display text-lg font-semibold mb-1">Newsletter</h2>
        <p className="text-gray-500 text-sm max-w-xs">Newsletter management is coming soon. You&apos;ll be able to manage subscribers and send campaigns here.</p>
      </div>
    </div>
  );
}
