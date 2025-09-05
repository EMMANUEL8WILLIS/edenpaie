
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Edit, MoreHorizontal, Trash2 } from "lucide-react";
import { Variable } from "@/types/supabase";

interface VariablesListProps {
  variables: Variable[];
}

export function VariablesList({ variables }: VariablesListProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Code</TableHead>
          <TableHead>Libellé</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Source</TableHead>
          <TableHead>Description</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {variables.map((variable) => (
          <TableRow key={variable.id}>
            <TableCell className="font-medium">{variable.code}</TableCell>
            <TableCell>{variable.libelle}</TableCell>
            <TableCell>
              <Badge variant={
                variable.type === "monetaire" ? "default" : 
                variable.type === "numerique" ? "outline" :
                variable.type === "pourcentage" ? "secondary" : "destructive"
              }>
                {variable.type === "monetaire" ? `${variable.type} (F CFA)` : variable.type}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge variant="outline" className={
                variable.source === "employe" ? "border-blue-500 text-blue-700" :
                variable.source === "periode" ? "border-green-500 text-green-700" :
                variable.source === "calcule" ? "border-purple-500 text-purple-700" :
                "border-orange-500 text-orange-700"
              }>
                {variable.source}
              </Badge>
            </TableCell>
            <TableCell className="max-w-xs truncate" title={variable.description}>
              {variable.description}
            </TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="flex items-center gap-2">
                    <Edit className="h-4 w-4" /> Modifier
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="flex items-center gap-2 text-destructive">
                    <Trash2 className="h-4 w-4" /> Supprimer
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
