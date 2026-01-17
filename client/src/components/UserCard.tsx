import React from 'react';
import { User, db } from '@/lib/mock-db';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit2, Trash2, User as UserIcon, Shield, Lock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
}

export function UserCard({ user, onEdit }: UserCardProps) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: db.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success("User deleted");
    },
    onError: () => toast.error("Failed to delete user"),
  });

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return <Shield className="w-3 h-3 mr-1" />;
      case 'guest': return <Lock className="w-3 h-3 mr-1" />;
      default: return <UserIcon className="w-3 h-3 mr-1" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'default'; // primary
      case 'guest': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardHeader className="flex flex-row justify-between items-start pb-2">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-lg">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-sm">{user.name}</h3>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <Badge variant={getRoleColor(user.role) as any} className="flex items-center px-2 py-0.5 text-xs font-normal">
          {getRoleIcon(user.role)}
          {user.role}
        </Badge>
      </CardHeader>
      
      <CardContent className="pb-2">
        <div className="text-xs text-muted-foreground flex gap-4">
           <div>
             <span className="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">ID</span>
             <span className="font-mono text-[10px] bg-slate-50 px-1 py-0.5 rounded">{user._id}</span>
           </div>
           <div>
             <span className="block font-mono text-[10px] text-slate-400 uppercase tracking-wider">Created</span>
             <span>{formatDistanceToNow(new Date(user.createdAt))} ago</span>
           </div>
        </div>
      </CardContent>

      <CardFooter className="pt-2 flex justify-end gap-2">
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => onEdit(user)}>
          <Edit2 className="w-4 h-4 text-slate-500" />
        </Button>
        
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:text-destructive hover:bg-destructive/10">
              <Trash2 className="w-4 h-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete User?</AlertDialogTitle>
              <AlertDialogDescription>
                This action will permanently delete <strong>{user.name}</strong> from the database.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction 
                onClick={() => deleteMutation.mutate(user._id)}
                className="bg-destructive hover:bg-destructive/90"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
