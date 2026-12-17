-- Adds the personal-detail fields collected by the volunteer form (VolunteerPage.jsx).
-- Run this in the Supabase SQL editor BEFORE deploying the new form, otherwise
-- submissions fail with "Could not find the 'gender' column".
-- Columns are nullable so existing applications stay valid.

alter table public.volunteer_applications
  add column if not exists gender        text,
  add column if not exists date_of_birth date,
  add column if not exists occupation    text,
  add column if not exists organisation  text;

alter table public.volunteer_applications
  drop constraint if exists volunteer_applications_gender_check,
  add  constraint volunteer_applications_gender_check
    check (gender is null or gender in ('female', 'male', 'other', 'prefer_not_to_say')),
  drop constraint if exists volunteer_applications_occupation_check,
  add  constraint volunteer_applications_occupation_check
    check (occupation is null or occupation in ('student', 'employed', 'self_employed', 'homemaker', 'retired', 'other')),
  drop constraint if exists volunteer_applications_organisation_length,
  add  constraint volunteer_applications_organisation_length
    check (organisation is null or char_length(organisation) <= 160),
  drop constraint if exists volunteer_applications_dob_check,
  add  constraint volunteer_applications_dob_check
    check (date_of_birth is null or date_of_birth <= (current_date - interval '12 years'));
