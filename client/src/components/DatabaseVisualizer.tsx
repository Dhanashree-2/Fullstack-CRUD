import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { db, User } from '@/lib/mock-db';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

export function DatabaseVisualizer() {
  const { data: users, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: db.find,
    refetchInterval: 1000, // Poll to keep in sync with "frontend" changes
  });

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-300 font-mono text-sm border-l border-slate-800">
      <div className="p-4 border-b border-slate-800 bg-slate-900 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
          <span className="font-semibold text-slate-100">MongoDB Atlas</span>
          <span className="text-xs text-slate-500 px-2 py-0.5 rounded bg-slate-800">Cluster0</span>
        </div>
        <Badge variant="outline" className="border-slate-700 text-slate-400">
          test.users
        </Badge>
      </div>

      <ScrollArea className="flex-1 p-4">
        {isLoading ? (
          <div className="text-slate-500 italic">Connecting to cluster...</div>
        ) : (
          <div className="space-y-1">
            <div className="text-slate-500 mb-2">{'// Collection: users'}</div>
            <pre className="text-xs leading-relaxed">
              {JSON.stringify(users, null, 2)}
            </pre>
          </div>
        )}
      </ScrollArea>
      
      <div className="p-3 bg-slate-900 border-t border-slate-800 text-xs text-slate-500 flex justify-between">
        <span>STATUS: ONLINE</span>
        <span>{users?.length || 0} DOCUMENTS</span>
      </div>
    </div>
  );
}
