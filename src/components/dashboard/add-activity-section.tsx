import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../api/client";
import toast from "react-hot-toast";

export function AddActivitySection() {
  const queryClient = useQueryClient()

  const addActivityMutation = useMutation({
    mutationFn: async (type: string) => {
      const response = await api.post("/activities", { type })
      return response.data
    },
    onSuccess: (data) => {
      toast.success(`+${data.xpEarned} XP gained! 🚀`);
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
    }
  })

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">
        Add Activity
      </h2>

      <div className="flex flex-wrap gap-3">
        {[
          "LeetCodeEasy",
          "LeetCodeMedium",
          "LeetCodeHard",
          "SystemDesign",
          "ProjectRefactor"
        ].map((type) => (
          <button
            key={type}
            onClick={() => addActivityMutation.mutate(type)}
            className="bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-500"
            disabled={addActivityMutation.isPending}
          >
            {type}
          </button>
        ))}
      </div>

      {addActivityMutation.isPending && (
        <p className="text-slate-400 mt-3">Adding activity...</p>
      )}
    </div>
  )
}