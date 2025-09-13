import { useApp } from "../../context/AppContext";
import { X } from "lucide-react";

export default function Toast() {
  const { toasts, removeToast } = useApp();

  if (toasts?.length === 0) return null;
   
  return (
    <div className="fixed top-4 right-4 space-y-2 z-50">
      {toasts?.map((toast) => (
        <div
          key={toast.id}
          className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-md flex items-center justify-between min-w-[220px]"
        >
          <span>{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="ml-3 text-white font-bold"
          >
            <X className="w-4 h-4 stroke-white" />
          </button>
        </div>
      ))}
    </div>
  );
}
