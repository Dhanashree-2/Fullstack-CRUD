import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { db, User } from '@/lib/mock-db';
import { DatabaseVisualizer } from '@/components/DatabaseVisualizer';
import { UserForm } from '@/components/UserForm';
import { UserCard } from '@/components/UserCard';
import { Button } from '@/components/ui/button';
import { Plus, Database, LayoutTemplate, RefreshCcw } from 'lucide-react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const { data: users, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['users'],
    queryFn: db.find,
  });

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setEditingUser(null);
  };

  return (
    <div className="h-screen w-full bg-background overflow-hidden flex flex-col">
      {/* Header */}
      <header className="h-14 border-b px-4 flex items-center justify-between bg-white z-10 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
            <Database className="w-5 h-5" />
          </div>
          <h1 className="font-semibold text-lg tracking-tight">LearnDB</h1>
          <span className="text-xs text-muted-foreground ml-2 hidden sm:inline-block border px-2 py-0.5 rounded-full">
            MERN Stack Simulator
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => refetch()} className="hidden sm:flex" disabled={isRefetching}>
            <RefreshCcw className={`w-4 h-4 mr-2 ${isRefetching ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button size="sm" onClick={handleAddNew}>
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>
      </header>

      {/* Main Content - Split View */}
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal">
          
          {/* Left Panel: Frontend UI */}
          <ResizablePanel defaultSize={60} minSize={30}>
            <div className="h-full flex flex-col bg-slate-50/50">
              <div className="p-4 border-b bg-white flex justify-between items-center">
                <h2 className="font-medium flex items-center gap-2 text-sm text-slate-500 uppercase tracking-wide">
                  <LayoutTemplate className="w-4 h-4" />
                  Frontend Application
                </h2>
                <span className="text-xs text-slate-400">localhost:3000</span>
              </div>
              
              <ScrollArea className="flex-1 p-6">
                <div className="max-w-4xl mx-auto">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">User Management</h2>
                    <p className="text-slate-500">Manage system users and their permissions.</p>
                  </div>

                  {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-32 rounded-xl bg-white border p-4 space-y-3">
                          <div className="flex gap-3">
                             <Skeleton className="h-10 w-10 rounded-full" />
                             <div className="space-y-1">
                               <Skeleton className="h-4 w-24" />
                               <Skeleton className="h-3 w-32" />
                             </div>
                          </div>
                          <Skeleton className="h-3 w-16" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                      {users?.map((user) => (
                        <UserCard key={user._id} user={user} onEdit={handleEdit} />
                      ))}
                      
                      {/* Empty State Add Button */}
                      <button 
                        onClick={handleAddNew}
                        className="h-full min-h-[140px] rounded-xl border-2 border-dashed border-slate-200 hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-2 text-slate-400 hover:text-primary group"
                      >
                        <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-white flex items-center justify-center transition-colors">
                          <Plus className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-sm">Add New User</span>
                      </button>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Right Panel: Backend DB */}
          <ResizablePanel defaultSize={40} minSize={20}>
            <DatabaseVisualizer />
          </ResizablePanel>

        </ResizablePanelGroup>
      </div>

      {/* Edit/Create Sheet */}
      <Sheet open={isFormOpen} onOpenChange={setIsFormOpen}>
        <SheetContent className="sm:max-w-[440px]">
          <SheetHeader className="mb-6">
            <SheetTitle>{editingUser ? 'Edit User' : 'Create User'}</SheetTitle>
            <SheetDescription>
              {editingUser 
                ? `Update details for ${editingUser.name}. Changes will be synced to the database.` 
                : "Add a new user to the system. This will create a new document in MongoDB."}
            </SheetDescription>
          </SheetHeader>
          <UserForm 
            initialData={editingUser || undefined} 
            onSuccess={handleFormSuccess}
            onCancel={() => setIsFormOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}
