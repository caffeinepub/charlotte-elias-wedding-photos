import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { backendInterface as BackendAPI } from "../backend.d";
import { createActorWithConfig } from "../config";
import { useActor } from "./useActor";

export function useGetSubmissions(enabled: boolean) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["submissions"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as unknown as BackendAPI).getSubmissions();
    },
    enabled: enabled && !!actor && !isFetching,
    refetchInterval: enabled ? 30000 : false,
  });
}

export function useAddSubmission() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ name, link }: { name: string; link: string }) => {
      // Use cached actor or create a fresh one if unavailable
      const actorToUse =
        (actor as unknown as BackendAPI) ??
        ((await createActorWithConfig()) as unknown as BackendAPI);
      return actorToUse.addSubmission(name, link);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["submissions"] });
    },
  });
}
