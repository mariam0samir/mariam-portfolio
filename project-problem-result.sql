-- Run once in Supabase → SQL Editor
-- Recruiter feedback: problem / result line for each project
alter table public.projects add column if not exists problem text;
alter table public.projects add column if not exists result text;
