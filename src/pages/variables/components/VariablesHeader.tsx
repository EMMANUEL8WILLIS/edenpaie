
import React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { Plus } from "lucide-react";

interface VariablesHeaderProps {
  onOpenDialog: () => void;
  isDialogOpen: boolean;
}

export function VariablesHeader({ onOpenDialog, isDialogOpen }: VariablesHeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Variables</h1>
        <p className="text-gray-500 mt-1">Gérez les variables utilisées dans les formules de calcul</p>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={onOpenDialog}>
        <DialogTrigger asChild>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nouvelle Variable
          </Button>
        </DialogTrigger>
      </Dialog>
    </div>
  );
}
