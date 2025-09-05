
import { useState } from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Calendar } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { ElementPaieEmploye } from '@/types/supabase';
import { UseFormWatch, UseFormSetValue } from 'react-hook-form';

interface DateRangeFieldsProps {
  watch: UseFormWatch<ElementPaieEmploye>;
  setValue: UseFormSetValue<ElementPaieEmploye>;
}

export function DateRangeFields({ watch, setValue }: DateRangeFieldsProps) {
  return (
    <>
      <div className="space-y-2">
        <Label>Début de validité</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal"
            >
              <Calendar className="mr-2 h-4 w-4" />
              {watch('debut_validite') ? (
                format(new Date(watch('debut_validite')), 'dd MMMM yyyy', { locale: fr })
              ) : (
                <span>Sélectionner une date</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <CalendarComponent
              mode="single"
              selected={watch('debut_validite') ? new Date(watch('debut_validite')) : undefined}
              onSelect={date => setValue('debut_validite', date ? format(date, 'yyyy-MM-dd') : '')}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
      
      <div className="space-y-2">
        <Label>Fin de validité (optionnel)</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal"
            >
              <Calendar className="mr-2 h-4 w-4" />
              {watch('fin_validite') ? (
                format(new Date(watch('fin_validite')), 'dd MMMM yyyy', { locale: fr })
              ) : (
                <span>Sélectionner une date</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <CalendarComponent
              mode="single"
              selected={watch('fin_validite') ? new Date(watch('fin_validite')) : undefined}
              onSelect={date => setValue('fin_validite', date ? format(date, 'yyyy-MM-dd') : '')}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
}
