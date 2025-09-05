
interface FormHeaderProps {
  isAdding: boolean;
}

export function FormHeader({ isAdding }: FormHeaderProps) {
  return (
    <h3 className="font-medium text-lg mb-4">
      {isAdding ? 'Ajouter un élément' : 'Modifier un élément'}
    </h3>
  );
}
