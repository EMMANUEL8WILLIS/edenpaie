
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Control } from "react-hook-form";
import { EmployeeSchemaType } from "./EmployeeFormSchema";

interface PayrollTabProps {
  control: Control<EmployeeSchemaType>;
}

export function PayrollTab({ control }: PayrollTabProps) {
  return (
    <div className="space-y-4 mt-4">
      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={control}
          name="m_salbas"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Salaire de base (F CFA)</FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  placeholder="Ex: 150000" 
                  {...field}
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value === "" ? undefined : Number(value));
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="c_categorie"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Catégorie</FormLabel>
              <FormControl>
                <Input placeholder="Ex: A, B, C..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={control}
          name="c_echelon"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Échelon</FormLabel>
              <FormControl>
                <Input placeholder="Ex: 1, 2, 3..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
