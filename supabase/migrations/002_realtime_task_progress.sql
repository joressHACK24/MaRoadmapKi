-- Temps réel : permet à tous tes appareils connectés de recevoir les mises à jour
-- immédiatement après un clic sur « Fait » sur un autre appareil.
-- Exécute ce script dans Supabase SQL Editor après la migration 001.

alter publication supabase_realtime add table public.task_progress;
