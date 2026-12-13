-- The website no longer takes bookings: people reach Shaun by WhatsApp, phone or socials.
-- Applied 13 Dec 2026. The Notion "Consultation Bookings" database was moved to Notion's Trash the same day.
drop trigger if exists "notify-telegram-booking" on public.consultation_bookings;
drop trigger if exists "sync-booking-to-notion" on public.consultation_bookings;
drop function if exists public.create_consultation_booking(date, text, text, text, text);
drop function if exists public.create_consultation_booking(date, text, text, text, text, text, text);
drop function if exists public.get_booking_availability(date, date);
drop table if exists public.consultation_bookings;
drop table if exists public.booking_settings;
-- The Market Update page is gone too, so the public can no longer read it.
revoke execute on function public.get_published_market_update() from public, anon, authenticated;
