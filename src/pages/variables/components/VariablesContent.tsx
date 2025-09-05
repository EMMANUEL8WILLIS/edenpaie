
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { VariablesSearch } from "./VariablesSearch";
import { VariablesList } from "./VariablesList";
import { Variable } from "@/types/supabase";

interface VariablesContentProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filteredVariables: Variable[];
}

export function VariablesContent({ searchTerm, onSearchChange, filteredVariables }: VariablesContentProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Liste des variables</CardTitle>
            <CardDescription>
              {filteredVariables.length} variable(s) trouvée(s)
            </CardDescription>
          </div>
          <VariablesSearch 
            searchTerm={searchTerm} 
            onSearchChange={onSearchChange} 
          />
        </div>
      </CardHeader>
      <CardContent>
        <VariablesList variables={filteredVariables} />
      </CardContent>
    </Card>
  );
}
