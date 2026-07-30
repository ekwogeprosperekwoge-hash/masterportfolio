"use client";

import { Phone } from "lucide-react";

export default function AdminContactsPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
          <Phone className="h-6 w-6 text-purple-400" />
        </div>
        <h2 className="text-white font-display text-lg font-semibold mb-1">Contacts</h2>
        <p className="text-gray-500 text-sm max-w-xs">Contact management is coming soon. You&apos;ll be able to manage your contact list here.</p>
      </div>
    </div>
  );
}
