import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ProgressMap, TaskStatus } from "../types";
import { collectAllTaskIds } from "../data/roadmap";
import {
  getInitialProgress,
  loadLocalProgress,
  mergeProgress,
  saveLocalProgress,
} from "../lib/progressStorage";
import { getSupabase } from "../lib/supabaseClient";
import { isSupabaseConfigured } from "../lib/env";
import { upsertAllTaskProgress } from "../lib/supabaseProgress";
import type { Session } from "@supabase/supabase-js";

const DEBOUNCE_MS = 900;

export function useRoadmapProgress() {
  const [progress, setProgress] = useState<ProgressMap>(() =>
    getInitialProgress(),
  );
  const [session, setSession] = useState<Session | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [realtimeConnected, setRealtimeConnected] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const supabaseReady = isSupabaseConfigured();
  const client = getSupabase();

  useEffect(() => {
    if (!client) return;
    void client.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
    });
    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_e, sess) => {
      setSession(sess);
    });
    return () => subscription.unsubscribe();
  }, [client]);

  const pullRemote = useCallback(async (sess: Session) => {
    if (!client) return;
    setSyncing(true);
    setSyncError(null);
    try {
      const { data, error } = await client
        .from("task_progress")
        .select("task_id, status");
      if (error) throw error;
      const remote: ProgressMap = {};
      for (const row of data ?? []) {
        remote[row.task_id as string] = row.status as TaskStatus;
      }
      const local = loadLocalProgress() ?? getInitialProgress();
      const merged = mergeProgress(local, remote);
      setProgress(merged);
      saveLocalProgress(merged);
      if (Object.keys(remote).length === 0) {
        await upsertAllTaskProgress(client, sess.user.id, merged);
      }
    } catch (e) {
      setSyncError(e instanceof Error ? e.message : "Erreur synchro");
    } finally {
      setSyncing(false);
    }
  }, [client]);

  useEffect(() => {
    if (!session || !client) return;
    void pullRemote(session);
  }, [session, client, pullRemote]);

  /** Reprendre les données quand tu reviens sur l’onglet ou que le réseau revient. */
  useEffect(() => {
    if (!session || !client) return;
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void pullRemote(session);
      }
    };
    const onOnline = () => void pullRemote(session);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", onOnline);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", onOnline);
    };
  }, [session, client, pullRemote]);

  /** Temps réel Supabase : même compte sur téléphone / tablette / PC reste aligné. */
  useEffect(() => {
    if (!session || !client) {
      setRealtimeConnected(false);
      return;
    }
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const debouncedPull = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        void pullRemote(session);
      }, 350);
    };

    const channel = client
      .channel(`task-progress:${session.user.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "task_progress",
          filter: `user_id=eq.${session.user.id}`,
        },
        () => {
          debouncedPull();
        },
      )
      .subscribe((status) => {
        setRealtimeConnected(status === "SUBSCRIBED");
      });

    return () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      setRealtimeConnected(false);
      void channel.unsubscribe();
    };
  }, [session, client, pullRemote]);

  const flushRemote = useCallback(
    async (map: ProgressMap) => {
      if (!client || !session) return;
      setSyncing(true);
      setSyncError(null);
      try {
        await upsertAllTaskProgress(client, session.user.id, map);
      } catch (e) {
        setSyncError(e instanceof Error ? e.message : "Erreur sauvegarde");
      } finally {
        setSyncing(false);
      }
    },
    [client, session],
  );

  const scheduleRemoteSave = useCallback(
    (map: ProgressMap) => {
      if (!session || !client) return;
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        void flushRemote(map);
      }, DEBOUNCE_MS);
    },
    [flushRemote, session, client],
  );

  const setTaskStatus = useCallback(
    (taskId: string, status: TaskStatus) => {
      setProgress((prev) => {
        const next = { ...prev, [taskId]: status };
        saveLocalProgress(next);
        scheduleRemoteSave(next);
        return next;
      });
    },
    [scheduleRemoteSave],
  );

  const cycleTaskStatus = useCallback(
    (taskId: string) => {
      setProgress((prev) => {
        const cur = prev[taskId] ?? "pending";
        const order: TaskStatus[] = [
          "pending",
          "in_progress",
          "done",
          "skipped",
        ];
        const idx = order.indexOf(cur);
        const nextStatus = order[(idx + 1) % order.length];
        const next = { ...prev, [taskId]: nextStatus };
        saveLocalProgress(next);
        scheduleRemoteSave(next);
        return next;
      });
    },
    [scheduleRemoteSave],
  );

  const stats = useMemo(() => {
    const ids = collectAllTaskIds();
    let done = 0;
    let ip = 0;
    for (const id of ids) {
      const s = progress[id] ?? "pending";
      if (s === "done") done++;
      if (s === "in_progress") ip++;
    }
    return {
      total: ids.length,
      done,
      inProgress: ip,
      pct: ids.length ? Math.round((done / ids.length) * 1000) / 10 : 0,
    };
  }, [progress]);

  return {
    progress,
    setTaskStatus,
    cycleTaskStatus,
    session,
    supabaseReady,
    client,
    syncing,
    syncError,
    realtimeConnected,
    stats,
    pullRemote,
    flushRemote,
  };
}
