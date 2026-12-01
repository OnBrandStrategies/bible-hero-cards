import { hasSupabase } from "@/lib/config";
import { localRepository } from "@/lib/db/local";
import { supabaseRepository } from "@/lib/db/supabase";
import type { CardRepository } from "@/lib/db/types";

export function cards(): CardRepository {
  return hasSupabase() ? supabaseRepository : localRepository;
}

export type { CardPatch } from "@/lib/db/types";
