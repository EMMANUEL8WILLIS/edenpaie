
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface VariablesSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export function VariablesSearch({ searchTerm, onSearchChange }: VariablesSearchProps) {
  return (
    <div className="flex gap-2">
      <div className="relative w-64">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Rechercher..."
          className="w-full pl-8"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon">
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Filtrer par</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Source: Employé</DropdownMenuItem>
          <DropdownMenuItem>Source: Période</DropdownMenuItem>
          <DropdownMenuItem>Source: Calculé</DropdownMenuItem>
          <DropdownMenuItem>Source: Constante</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Toutes les sources</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
