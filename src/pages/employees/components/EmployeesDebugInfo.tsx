
interface EmployeesDebugInfoProps {
  showDebug: boolean;
  onReload: () => void;
}

export function EmployeesDebugInfo({ showDebug, onReload }: EmployeesDebugInfoProps) {
  if (!showDebug) return null;

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
      <p className="text-yellow-800">
        <strong>Debug:</strong> Aucun employé trouvé. 
        Vérifiez que les données ont été correctement insérées dans la table t_personnel.
      </p>
      <button 
        onClick={onReload}
        className="mt-2 text-blue-600 underline"
      >
        Recharger les données
      </button>
    </div>
  );
}
