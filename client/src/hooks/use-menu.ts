import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { mockMenuItems } from "@/lib/mockData";

export function useMenu() {
  return useQuery({
    queryKey: [api.menu.list.path],
    queryFn: async () => {
      // Using mock data for disconnected frontend
      return mockMenuItems;
    },
  });
}

export function useMenuItem(id: number) {
  return useQuery({
    queryKey: [api.menu.get.path, id],
    queryFn: async () => {
      // Using mock data for disconnected frontend
      const item = mockMenuItems.find(item => item.id === id);
      return item || null;
    },
    enabled: !!id,
  });
}
