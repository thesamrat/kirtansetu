-- KirtanSetu: temple kirtan & silent meditation directory.
--
-- Access model
--   * Anyone (anon) can read temples, events, Dharmaguru visits, RSVP counts and the seva ledger.
--   * Signed-in users can register temples, edit temple details and seva needs, add events and
--     Dharmaguru visits, RSVP, report stale listings and restore reported ones.
--   * Only admins (public.has_role(auth.uid(), 'admin')) can delete temples, events or visits.
--   * Every row records who created it, and temples record who last edited them.
--   * The seva ledger is read-only to clients. Only verified payments, written by a server
--     (service role, e.g. a UPI webhook), may add rows. Demo donations never reach it.
--
-- Column-level GRANTs limit which fields clients may write, so a signed-in user cannot set
-- equip_raised, created_by or a listing's removal state directly.

-- ── Temples ─────────────────────────────────────────────────────────────────
CREATE TABLE public.kirtansetu_temples (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  spiritual_city TEXT NOT NULL DEFAULT 'global' CHECK (spiritual_city IN (
    'kashi','vrindavan','ayodhya','kanpur','rishikesh-haridwar','mayapur','ujjain','puri','tiruvannamalai','global')),
  name_hi TEXT NOT NULL CHECK (char_length(name_hi) BETWEEN 1 AND 200),
  name_en TEXT NOT NULL CHECK (char_length(name_en) BETWEEN 1 AND 200),
  city_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(city_hi) <= 120),
  city_en TEXT NOT NULL DEFAULT '' CHECK (char_length(city_en) <= 120),
  country_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(country_hi) <= 80),
  country_en TEXT NOT NULL DEFAULT '' CHECK (char_length(country_en) <= 80),
  lat DOUBLE PRECISION NOT NULL CHECK (lat BETWEEN -90 AND 90),
  lng DOUBLE PRECISION NOT NULL CHECK (lng BETWEEN -180 AND 180),
  mode TEXT NOT NULL CHECK (mode IN ('kirtan','meditation','both')),
  deity_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(deity_hi) <= 200),
  deity_en TEXT NOT NULL DEFAULT '' CHECK (char_length(deity_en) <= 200),
  timings TEXT NOT NULL DEFAULT '' CHECK (char_length(timings) <= 120),
  schedule_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(schedule_hi) <= 500),
  schedule_en TEXT NOT NULL DEFAULT '' CHECK (char_length(schedule_en) <= 500),
  significance_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(significance_hi) <= 4000),
  significance_en TEXT NOT NULL DEFAULT '' CHECK (char_length(significance_en) <= 4000),
  dos_hi TEXT[] NOT NULL DEFAULT '{}' CHECK (cardinality(dos_hi) <= 20),
  dos_en TEXT[] NOT NULL DEFAULT '{}' CHECK (cardinality(dos_en) <= 20),
  donts_hi TEXT[] NOT NULL DEFAULT '{}' CHECK (cardinality(donts_hi) <= 20),
  donts_en TEXT[] NOT NULL DEFAULT '{}' CHECK (cardinality(donts_en) <= 20),
  equip_need_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(equip_need_hi) <= 500),
  equip_need_en TEXT NOT NULL DEFAULT '' CHECK (char_length(equip_need_en) <= 500),
  equip_raised INTEGER NOT NULL DEFAULT 0 CHECK (equip_raised >= 0),
  equip_target INTEGER NOT NULL DEFAULT 0 CHECK (equip_target BETWEEN 0 AND 10000000),
  image TEXT NOT NULL DEFAULT 'hero' CHECK (image IN ('hero','kirtan','meditation')),
  -- Self-declared "Name (Pujari)" label shown on the freshness bar; updated_by is the audited account.
  updated_by_label TEXT CHECK (char_length(updated_by_label) <= 120),
  created_by UUID DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Special events ──────────────────────────────────────────────────────────
CREATE TABLE public.kirtansetu_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  temple_id TEXT NOT NULL REFERENCES public.kirtansetu_temples(id) ON DELETE CASCADE,
  title_hi TEXT NOT NULL CHECK (char_length(title_hi) BETWEEN 1 AND 200),
  title_en TEXT NOT NULL CHECK (char_length(title_en) BETWEEN 1 AND 200),
  -- Free text such as "Saturday, Nov 28, 2026 • 6:30 PM – 8:30 PM", as in the prototype.
  date_hi TEXT NOT NULL CHECK (char_length(date_hi) BETWEEN 1 AND 200),
  date_en TEXT NOT NULL CHECK (char_length(date_en) BETWEEN 1 AND 200),
  mode TEXT NOT NULL CHECK (mode IN ('kirtan','meditation','both')),
  organizer_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(organizer_hi) <= 200),
  organizer_en TEXT NOT NULL DEFAULT '' CHECK (char_length(organizer_en) <= 200),
  lat DOUBLE PRECISION CHECK (lat BETWEEN -90 AND 90),
  lng DOUBLE PRECISION CHECK (lng BETWEEN -180 AND 180),
  removed_at TIMESTAMPTZ,
  removed_reason TEXT CHECK (removed_reason IN ('ended','not_found','cancelled')),
  removed_note TEXT CHECK (char_length(removed_note) <= 200),
  created_by UUID DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX kirtansetu_events_temple_idx ON public.kirtansetu_events (temple_id);

-- ── Dharmaguru visits ───────────────────────────────────────────────────────
CREATE TABLE public.kirtansetu_guru_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guru_hi TEXT NOT NULL CHECK (char_length(guru_hi) BETWEEN 1 AND 200),
  guru_en TEXT NOT NULL CHECK (char_length(guru_en) BETWEEN 1 AND 200),
  peeth_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(peeth_hi) <= 200),
  peeth_en TEXT NOT NULL DEFAULT '' CHECK (char_length(peeth_en) <= 200),
  visit_title_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(visit_title_hi) <= 300),
  visit_title_en TEXT NOT NULL DEFAULT '' CHECK (char_length(visit_title_en) <= 300),
  venue_hi TEXT NOT NULL CHECK (char_length(venue_hi) BETWEEN 1 AND 300),
  venue_en TEXT NOT NULL CHECK (char_length(venue_en) BETWEEN 1 AND 300),
  lat DOUBLE PRECISION CHECK (lat BETWEEN -90 AND 90),
  lng DOUBLE PRECISION CHECK (lng BETWEEN -180 AND 180),
  type TEXT NOT NULL CHECK (type IN ('darshan','pravachan','jigyasa')),
  dates_hi TEXT NOT NULL CHECK (char_length(dates_hi) BETWEEN 1 AND 200),
  dates_en TEXT NOT NULL CHECK (char_length(dates_en) BETWEEN 1 AND 200),
  topic_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(topic_hi) <= 500),
  topic_en TEXT NOT NULL DEFAULT '' CHECK (char_length(topic_en) <= 500),
  etiquette_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(etiquette_hi) <= 500),
  etiquette_en TEXT NOT NULL DEFAULT '' CHECK (char_length(etiquette_en) <= 500),
  removed_at TIMESTAMPTZ,
  removed_reason TEXT CHECK (removed_reason IN ('ended','not_found','cancelled')),
  removed_note TEXT CHECK (char_length(removed_note) <= 200),
  created_by UUID DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── RSVPs (one per user per event/visit) ────────────────────────────────────
CREATE TABLE public.kirtansetu_rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES public.kirtansetu_events(id) ON DELETE CASCADE,
  guru_visit_id UUID REFERENCES public.kirtansetu_guru_visits(id) ON DELETE CASCADE,
  user_id UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (num_nonnulls(event_id, guru_visit_id) = 1)
);
CREATE UNIQUE INDEX kirtansetu_rsvps_event_user ON public.kirtansetu_rsvps (event_id, user_id) WHERE event_id IS NOT NULL;
CREATE UNIQUE INDEX kirtansetu_rsvps_guru_user ON public.kirtansetu_rsvps (guru_visit_id, user_id) WHERE guru_visit_id IS NOT NULL;

-- ── Reports ("ended / not found / cancelled"; two different users hide a listing) ──
CREATE TABLE public.kirtansetu_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES public.kirtansetu_events(id) ON DELETE CASCADE,
  guru_visit_id UUID REFERENCES public.kirtansetu_guru_visits(id) ON DELETE CASCADE,
  user_id UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  reason TEXT NOT NULL CHECK (reason IN ('ended','not_found','cancelled')),
  note TEXT NOT NULL DEFAULT '' CHECK (char_length(note) <= 200),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (num_nonnulls(event_id, guru_visit_id) = 1)
);
CREATE UNIQUE INDEX kirtansetu_reports_event_user ON public.kirtansetu_reports (event_id, user_id) WHERE event_id IS NOT NULL;
CREATE UNIQUE INDEX kirtansetu_reports_guru_user ON public.kirtansetu_reports (guru_visit_id, user_id) WHERE guru_visit_id IS NOT NULL;

-- ── Seva ledger (verified payments only) ────────────────────────────────────
CREATE TABLE public.kirtansetu_seva_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  temple_id TEXT REFERENCES public.kirtansetu_temples(id) ON DELETE SET NULL,
  direction TEXT NOT NULL CHECK (direction IN ('in','out')),
  amount INTEGER NOT NULL CHECK (amount > 0),
  -- Part of an incoming seva credited to the temple's equipment goal (80% in the prototype).
  temple_share INTEGER NOT NULL DEFAULT 0 CHECK (temple_share >= 0 AND temple_share <= amount),
  actor TEXT NOT NULL DEFAULT '' CHECK (char_length(actor) <= 120),
  purpose_hi TEXT NOT NULL DEFAULT '' CHECK (char_length(purpose_hi) <= 300),
  purpose_en TEXT NOT NULL DEFAULT '' CHECK (char_length(purpose_en) <= 300),
  -- Payment gateway / UPI transaction reference; unique so a webhook retry cannot double-count.
  payment_ref TEXT NOT NULL UNIQUE,
  verified_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX kirtansetu_seva_ledger_temple_idx ON public.kirtansetu_seva_ledger (temple_id);

-- ── Triggers ────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.kirtansetu_touch_temple()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at := now();
  NEW.updated_by := COALESCE(auth.uid(), NEW.updated_by);
  RETURN NEW;
END;
$$;

CREATE TRIGGER kirtansetu_temples_touch
BEFORE UPDATE ON public.kirtansetu_temples
FOR EACH ROW EXECUTE FUNCTION public.kirtansetu_touch_temple();

-- Hide an event or visit once two different users have reported it.
CREATE OR REPLACE FUNCTION public.kirtansetu_apply_report()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  n INTEGER;
BEGIN
  IF NEW.event_id IS NOT NULL THEN
    SELECT count(*) INTO n FROM public.kirtansetu_reports WHERE event_id = NEW.event_id;
    IF n >= 2 THEN
      UPDATE public.kirtansetu_events
         SET removed_at = now(), removed_reason = NEW.reason, removed_note = NULLIF(NEW.note, '')
       WHERE id = NEW.event_id AND removed_at IS NULL;
    END IF;
  ELSE
    SELECT count(*) INTO n FROM public.kirtansetu_reports WHERE guru_visit_id = NEW.guru_visit_id;
    IF n >= 2 THEN
      UPDATE public.kirtansetu_guru_visits
         SET removed_at = now(), removed_reason = NEW.reason, removed_note = NULLIF(NEW.note, '')
       WHERE id = NEW.guru_visit_id AND removed_at IS NULL;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER kirtansetu_reports_apply
AFTER INSERT ON public.kirtansetu_reports
FOR EACH ROW EXECUTE FUNCTION public.kirtansetu_apply_report();

-- Credit verified seva to the temple's equipment goal.
CREATE OR REPLACE FUNCTION public.kirtansetu_credit_seva()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.direction = 'in' AND NEW.temple_id IS NOT NULL AND NEW.temple_share > 0 THEN
    UPDATE public.kirtansetu_temples
       SET equip_raised = equip_raised + NEW.temple_share
     WHERE id = NEW.temple_id;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER kirtansetu_seva_ledger_credit
AFTER INSERT ON public.kirtansetu_seva_ledger
FOR EACH ROW EXECUTE FUNCTION public.kirtansetu_credit_seva();

-- ── RPCs ────────────────────────────────────────────────────────────────────
-- Public RSVP counts without exposing who RSVPed.
CREATE OR REPLACE FUNCTION public.kirtansetu_rsvp_counts()
RETURNS TABLE (event_id UUID, guru_visit_id UUID, n INTEGER)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT r.event_id, r.guru_visit_id, count(*)::int
    FROM public.kirtansetu_rsvps r
   GROUP BY r.event_id, r.guru_visit_id;
$$;

-- Bring a reported event or visit back and clear its reports. Signed-in users only.
CREATE OR REPLACE FUNCTION public.kirtansetu_restore(_kind TEXT, _id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Sign in to restore listings' USING ERRCODE = '42501';
  END IF;
  IF _kind = 'event' THEN
    UPDATE public.kirtansetu_events SET removed_at = NULL, removed_reason = NULL, removed_note = NULL WHERE id = _id;
    DELETE FROM public.kirtansetu_reports WHERE event_id = _id;
  ELSIF _kind = 'guru' THEN
    UPDATE public.kirtansetu_guru_visits SET removed_at = NULL, removed_reason = NULL, removed_note = NULL WHERE id = _id;
    DELETE FROM public.kirtansetu_reports WHERE guru_visit_id = _id;
  ELSE
    RAISE EXCEPTION 'Unknown kind %', _kind USING ERRCODE = '22023';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.kirtansetu_restore(TEXT, UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.kirtansetu_restore(TEXT, UUID) TO authenticated;
REVOKE ALL ON FUNCTION public.kirtansetu_rsvp_counts() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.kirtansetu_rsvp_counts() TO anon, authenticated;
REVOKE ALL ON FUNCTION public.kirtansetu_apply_report() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.kirtansetu_credit_seva() FROM PUBLIC, anon, authenticated;

-- ── Privileges (column-level) ───────────────────────────────────────────────
REVOKE ALL ON public.kirtansetu_temples, public.kirtansetu_events, public.kirtansetu_guru_visits,
              public.kirtansetu_rsvps, public.kirtansetu_reports, public.kirtansetu_seva_ledger
  FROM anon, authenticated;

GRANT SELECT ON public.kirtansetu_temples, public.kirtansetu_events, public.kirtansetu_guru_visits,
                public.kirtansetu_seva_ledger
  TO anon, authenticated;

GRANT INSERT (spiritual_city, name_hi, name_en, city_hi, city_en, country_hi, country_en, lat, lng, mode,
              deity_hi, deity_en, timings, schedule_hi, schedule_en, significance_hi, significance_en,
              dos_hi, dos_en, donts_hi, donts_en, equip_need_hi, equip_need_en, equip_target, image,
              updated_by_label)
  ON public.kirtansetu_temples TO authenticated;
GRANT UPDATE (name_hi, name_en, mode, timings, schedule_hi, schedule_en, dos_hi, dos_en, donts_hi, donts_en,
              lat, lng, equip_need_hi, equip_need_en, equip_target, image, updated_by_label)
  ON public.kirtansetu_temples TO authenticated;
GRANT DELETE ON public.kirtansetu_temples TO authenticated;

GRANT INSERT (temple_id, title_hi, title_en, date_hi, date_en, mode, organizer_hi, organizer_en, lat, lng)
  ON public.kirtansetu_events TO authenticated;
GRANT DELETE ON public.kirtansetu_events TO authenticated;

GRANT INSERT (guru_hi, guru_en, peeth_hi, peeth_en, visit_title_hi, visit_title_en, venue_hi, venue_en, lat, lng,
              type, dates_hi, dates_en, topic_hi, topic_en, etiquette_hi, etiquette_en)
  ON public.kirtansetu_guru_visits TO authenticated;
GRANT DELETE ON public.kirtansetu_guru_visits TO authenticated;

GRANT SELECT (id, event_id, guru_visit_id, created_at), INSERT (event_id, guru_visit_id), DELETE
  ON public.kirtansetu_rsvps TO authenticated;

-- Report reasons and notes are shown to the next reporter; who reported stays private.
GRANT SELECT (id, event_id, guru_visit_id, reason, note, created_at) ON public.kirtansetu_reports TO anon, authenticated;
GRANT INSERT (event_id, guru_visit_id, reason, note) ON public.kirtansetu_reports TO authenticated;

-- ── Row-level security ──────────────────────────────────────────────────────
ALTER TABLE public.kirtansetu_temples ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kirtansetu_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kirtansetu_guru_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kirtansetu_rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kirtansetu_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kirtansetu_seva_ledger ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view KirtanSetu temples" ON public.kirtansetu_temples FOR SELECT USING (true);
CREATE POLICY "Signed-in users can register temples" ON public.kirtansetu_temples FOR INSERT TO authenticated
  WITH CHECK (created_by = auth.uid() AND updated_by = auth.uid());
CREATE POLICY "Signed-in users can update temples" ON public.kirtansetu_temples FOR UPDATE TO authenticated
  USING (true) WITH CHECK (true);
CREATE POLICY "Admins can delete temples" ON public.kirtansetu_temples FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can view KirtanSetu events" ON public.kirtansetu_events FOR SELECT USING (true);
CREATE POLICY "Signed-in users can add events" ON public.kirtansetu_events FOR INSERT TO authenticated
  WITH CHECK (created_by = auth.uid());
CREATE POLICY "Admins can delete events" ON public.kirtansetu_events FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can view Dharmaguru visits" ON public.kirtansetu_guru_visits FOR SELECT USING (true);
CREATE POLICY "Signed-in users can add Dharmaguru visits" ON public.kirtansetu_guru_visits FOR INSERT TO authenticated
  WITH CHECK (created_by = auth.uid());
CREATE POLICY "Admins can delete Dharmaguru visits" ON public.kirtansetu_guru_visits FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users see their own RSVPs" ON public.kirtansetu_rsvps FOR SELECT TO authenticated
  USING (user_id = auth.uid());
CREATE POLICY "Users RSVP as themselves" ON public.kirtansetu_rsvps FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users withdraw their own RSVPs" ON public.kirtansetu_rsvps FOR DELETE TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Anyone can view report reasons" ON public.kirtansetu_reports FOR SELECT USING (true);
CREATE POLICY "Users report as themselves" ON public.kirtansetu_reports FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

-- No insert/update/delete policies: only the service role (verified payment webhook) writes here.
CREATE POLICY "Anyone can view the seva ledger" ON public.kirtansetu_seva_ledger FOR SELECT USING (true);

-- ── Seed: the 21 temples curated in the KirtanSetu prototype ───────────────
-- equip_raised starts at 0; only verified seva in kirtansetu_seva_ledger raises it.
-- updated_at keeps the prototype's last-checked date so the freshness bar stays honest.
INSERT INTO public.kirtansetu_temples (id, spiritual_city, name_hi, name_en, city_hi, city_en, country_hi, country_en, lat, lng, mode, deity_hi, deity_en, timings, schedule_hi, schedule_en, significance_hi, significance_en, dos_hi, dos_en, donts_hi, donts_en, equip_need_hi, equip_need_en, equip_raised, equip_target, image, updated_by_label, updated_at) VALUES
  ('sankat-mochan-kashi', 'kashi', 'श्री संकट मोचन हनुमान मंदिर', 'Sankat Mochan Hanuman Temple', 'काशी (वाराणसी)', 'Kashi (Varanasi)', 'भारत', 'India', 25.2821, 83, 'kirtan', 'श्री संकट मोचन हनुमान जी', 'Lord Hanuman (Sankat Mochan)', '5:00 AM – 10:00 PM', 'प्रातः व संध्या सुंदरकांड, हनुमान चालीसा व मंगल-शनि महासंकीर्तन', 'Daily Sundarkand, Hanuman Chalisa & vibrant Tue/Sat Sankirtan', '16वीं शताब्दी में गोस्वामी तुलसीदास जी द्वारा अस्सी नदी के निकट स्थापित। मान्यता है कि यहीं तुलसीदास जी को भगवान हनुमान के प्रत्यक्ष दर्शन हुए थे। यहाँ की अनूठी विशेषता यह है कि श्री हनुमान जी अपने आराध्य प्रभु श्रीराम के ठीक सम्मुख विराजमान हैं। बेसन के लड्डू का विशेष प्रसाद अर्पित होता है।', 'Established in the early 16th century by saint-poet Goswami Tulsidas near the Assi River, where he had a divine vision of Lord Hanuman. Uniquely, Lord Hanuman faces Lord Rama directly. Besan ke ladoo is offered as prasad.', ARRAY['मंगलवार व शनिवार को कीर्तन मंडली के साथ खुलकर ताली बजाएँ और सुंदरकांड गाएँ', 'कोई वाद्ययंत्र न हो तो भाव से ताली बजाकर संकीर्तन में सहभागी बनें', 'परिसर की स्वच्छता बनाए रखें और शांत कतार में दर्शन करें']::text[], ARRAY['Join the kirtan mandali wholeheartedly with clapping and Sundarkand chanting', 'Even without an instrument, clap rhythmically and sing along in devotion', 'Keep the courtyard clean and follow the darshan queue patiently']::text[], ARRAY['मोबाइल फोन व कैमरा मंदिर के मुख्य परिसर में ले जाना वर्जित है', 'परिसर के वानरों को छेड़ें नहीं और प्रसाद सुरक्षित रखें']::text[], ARRAY['Mobile phones and cameras are strictly prohibited inside the main premises', 'Do not tease monkeys around the courtyard; keep prasad covered']::text[], 'नई शीशम ढोलक, 4 जोड़ी पीतल मंजीरा व पोर्टेबल साउंड माइक', 'New Sheesham Dholak, 4 pairs brass manjeera & portable mic', 0, 4000, 'kirtan', 'कीर्तन मंडली (काशी)', '2026-11-25 12:00:00+05:30'),
  ('kashi-vishwanath-kashi', 'kashi', 'श्री काशी विश्वनाथ ज्योतिर्लिंग मंदिर', 'Shri Kashi Vishwanath Temple', 'काशी (वाराणसी)', 'Kashi (Varanasi)', 'भारत', 'India', 25.3108, 83.0106, 'both', 'बाबा श्री काशी विश्वनाथ (द्वादश ज्योतिर्लिंग)', 'Lord Vishwanath (Shiva Jyotirlinga)', '3:00 AM – 11:00 PM', 'मंगला आरती 3:30 AM, भोग आरती 12:00 PM, सप्तर्षि आरती 7:30 PM व शृंगार आरती 11:00 PM', 'Mangala Aarti 3:30 AM, Bhog 12:00 PM, Saptarishi Aarti 7:30 PM, Shringar 11:00 PM', 'स्कंद पुराण के काशी खंड में वर्णित द्वादश ज्योतिर्लिंगों में प्रमुख। वर्तमान भव्य मंदिर का पुनर्निर्माण 1780 में महारानी अहिल्याबाई होलकर ने कराया और 1835 में महाराजा रणजीत सिंह ने शिखर पर स्वर्ण पत्र चढ़वाया। 2021 में काशी विश्वनाथ धाम कॉरिडोर से इसे सीधे माँ गंगा से जोड़ा गया।', 'One of the twelve sacred Jyotirlingas celebrated in the Kashi Khanda of the Skanda Purana. Rebuilt in 1780 by Maharani Ahilyabai Holkar and gold-plated in 1835 by Maharaja Ranjit Singh, with the Ganga-connecting Dham Corridor inaugurated in 2021.', ARRAY['सप्तर्षि आरती के समय वैदिक मंत्रोच्चार व डमरू नाद का श्रद्धापूर्वक श्रवण करें', 'विश्वनाथ धाम चौक में शांत मन से शिव पंचाक्षरी मंत्र (''ॐ नमः शिवाय'') का जप करें', 'मुख्य दर्शन से पूर्व मोबाइल व इलेक्ट्रॉनिक सामान लॉकर में जमा करें']::text[], ARRAY['Experience the Vedic Saptarishi Aarti and sacred damru resonance reverently', 'Chant ''Om Namah Shivaya'' calmly in the Kashi Vishwanath Dham courtyard', 'Deposit mobile phones and electronics at the cloakroom before entry']::text[], ARRAY['गर्भगृह के भीतर अत्यधिक शोर, धक्का-मुक्की या फोटोग्राफी बिल्कुल न करें', 'कतार तोड़कर आगे बढ़ने का प्रयास न करें']::text[], ARRAY['Do not crowd, shout loudly, or attempt photography inside the sanctum', 'Do not break the darshan queue']::text[], 'संध्या शिव स्तुति मंडली हेतु पारंपरिक डमरू व शंख सेट', 'Traditional damru & conch set for evening Shiva stuti mandali', 0, 3500, 'hero', NULL, '2026-11-26 12:00:00+05:30'),
  ('tulsi-manas-kashi', 'kashi', 'तुलसी मानस मंदिर', 'Tulsi Manas Mandir', 'काशी (वाराणसी)', 'Kashi (Varanasi)', 'भारत', 'India', 25.2872, 83.0004, 'kirtan', 'प्रभु श्रीराम, माता सीता, लक्ष्मण व हनुमान जी', 'Lord Rama, Mata Sita & Goswami Tulsidas Heritage', '5:30 AM – 12:00 PM, 3:30 PM – 9:00 PM', 'नियमित श्रीरामचरितमानस चौपाई पाठ एवं सायंकालीन रामनाम संकीर्तन', 'Daily Ramcharitmanas chaupai recitation & evening Ram-Naam kirtan', 'यह वही पावन स्थान है जहाँ 16वीं शताब्दी में गोस्वामी तुलसीदास जी ने अवधी भाषा में ''श्रीरामचरितमानस'' महाकाव्य की रचना की थी। वर्ष 1964 में सुरेका परिवार द्वारा निर्मित इस श्वेत संगमरमर मंदिर की भीतरी दीवारों पर संपूर्ण रामचरितमानस की चौपाइयाँ उत्कीर्ण हैं।', 'Built in 1964 at the exact sacred spot where Goswami Tulsidas composed the Ramcharitmanas in the 16th century. The entire text of the Ramcharitmanas is engraved across its white marble inner walls.', ARRAY['दीवारों पर उत्कीर्ण रामचरितमानस की चौपाइयों का लयबद्ध पाठ व कीर्तन करें', 'संध्या मानस गायन में ताली बजाकर मधुर स्वर में सम्मिलित हों']::text[], ARRAY['Recite the engraved Ramcharitmanas verses and join evening Ram-Naam kirtan', 'Participate gently with rhythmic clapping during collective Manas singing']::text[], ARRAY['संगमरमर की उत्कीर्ण दीवारों को स्पर्श कर गंदा न करें', 'प्रदर्शनी कक्ष में शांति भंग न करें']::text[], ARRAY['Do not touch or mark the engraved marble scripture walls', 'Maintain decorum in the upper diorama gallery']::text[], 'मानस पाठ मंडली हेतु हारमोनियम, ढोलक व रामचरितमानस प्रतियाँ', 'Harmonium, dholak & Ramcharitmanas copies for chanting group', 0, 2800, 'kirtan', NULL, '2026-11-26 12:00:00+05:30'),
  ('dashashwamedh-ghat-kashi', 'kashi', 'दशाश्वमेध घाट (संध्या गंगा आरती)', 'Dashashwamedh Ghat (Ganga Aarti)', 'काशी (वाराणसी)', 'Kashi (Varanasi)', 'भारत', 'India', 25.3072, 83.0103, 'kirtan', 'माँ गंगा एवं बाबा विश्वनाथ', 'Maa Ganga & Kashi Heritage', '24 घंटे खुला • संध्या गंगा आरती सूर्यास्त पर (6:00–7:00 PM)', 'प्रतिदिन संध्या भव्य गंगा आरती, शंखनाद, घंटा-घड़ियाल व सामूहिक भजन', 'Daily dusk Maha Ganga Aarti, conch resonance & collective devotional chanting', 'काशी का सबसे प्राचीन व जीवंत घाट। पौराणिक मान्यता है कि भगवान ब्रह्मा ने यहाँ भगवान शिव के स्वागत हेतु दस अश्वमेध यज्ञ (दशाश्वमेध) किए थे। प्रतिदिन संध्या समय यहाँ हजारों श्रद्धालु एक स्वर में माँ गंगा की आरती व संकीर्तन में सहभागी होते हैं।', 'Varanasi''s most iconic riverfront ghat, believed to be where Lord Brahma performed the ten-horse Dashashwamedha Yajna to welcome Lord Shiva. Every evening at dusk, priests lead the famous multi-tiered Ganga Aarti with thousands chanting together.', ARRAY['आरती से 45 मिनट पूर्व स्थान ग्रहण करें और सामूहिक भजन-ताली में जुड़ें', 'आरती के समय शंखनाद और गंगा स्तुति में पूरे उत्साह से भाग लें']::text[], ARRAY['Arrive 45 minutes before sunset and join the collective clapping and Ganga hymns', 'Sing along wholeheartedly with the rhythmic bells and evening chants']::text[], ARRAY['गंगा जल में प्लास्टिक, पॉलीथिन या कचरा कदापि न फेंकें', 'भीड़भाड़ वाली सीढ़ियों पर धक्का-मुक्की से बचें']::text[], ARRAY['Never litter or throw plastic into the sacred Ganga', 'Avoid pushing on the crowded stone steps during dusk']::text[], 'घाट भजन मंडली हेतु पीतल झांझ, मंजीरा व बैकअप बैटरी स्पीकर', 'Brass jhanjh, manjeera & backup speaker for ghat bhajan group', 0, 3500, 'hero', NULL, '2026-11-26 12:00:00+05:30'),
  ('assi-ghat-kashi', 'kashi', 'अस्सी घाट (सुबह-ए-बनारस)', 'Assi Ghat (Subah-e-Banaras)', 'काशी (वाराणसी)', 'Kashi (Varanasi)', 'भारत', 'India', 25.2886, 83.0068, 'both', 'माँ गंगा, अस्सी संगम एवं वैदिक प्रभात साधना', 'Maa Ganga, Assi Confluence & Vedic Dawn', '24 घंटे खुला • सुबह-ए-बनारस प्रातः 5:00 AM से', 'प्रातः 5:00 AM वैदिक मंत्रोच्चार, यज्ञ, शास्त्रीय राग-भजन व ध्यान-योग; संध्या आरती', '5:00 AM Subah-e-Banaras Vedic chanting, yagna, classical morning raga & yoga', 'वाराणसी का सबसे दक्षिणी घाट, जहाँ अस्सी और गंगा नदी का संगम होता है। मान्यता है कि यहीं संत गोस्वामी तुलसीदास जी ने अपनी देह त्यागकर परमधाम प्राप्त किया था। वर्ष 2014 से प्रतिदिन सूर्योदय से पूर्व ''सुबह-ए-बनारस'' में वैदिक पाठ, शास्त्रीय संगीत व ध्यान का निःशुल्क आयोजन होता है।', 'Varanasi''s southernmost ghat at the confluence of the Assi and Ganga rivers, where Goswami Tulsidas left for his heavenly abode. Since 2014, it hosts the free daily dawn ''Subah-e-Banaras'' featuring Vedic recitation, yagna, classical ragas, and meditation.', ARRAY['प्रातः 5:00 बजे शांत भाव से बैठकर वैदिक मंत्रोच्चार, शास्त्रीय भजन व ध्यान का अनुभव करें', 'संध्या गंगा आरती के समय सामूहिक कीर्तन में ताली बजाकर जुड़ें']::text[], ARRAY['Arrive at 5:00 AM for peaceful Vedic chanting, morning ragas, and sunrise meditation', 'Join the joyful evening aarti and kirtan with rhythmic clapping']::text[], ARRAY['प्रातःकालीन वैदिक पाठ व शास्त्रीय गायन के समय ऊँची बातचीत न करें', 'घाट की सीढ़ियों पर गंदगी न फैलाएँ']::text[], ARRAY['Avoid loud conversation during the dawn Vedic recitation and classical music', 'Keep the historic ghat steps clean']::text[], 'प्रातः शास्त्रीय भजन मंच हेतु तानपूरा, तबला व माइक स्टैंड', 'Tanpura, tabla & mic stand for dawn devotional music circle', 0, 2600, 'meditation', NULL, '2026-11-26 12:00:00+05:30'),
  ('iskcon-vrindavan', 'vrindavan', 'इस्कॉन श्री श्री कृष्ण बलराम मंदिर (24x7 अखंड कीर्तन)', 'ISKCON Sri Krishna Balaram Mandir (24-Hr Kirtan)', 'वृंदावन', 'Vrindavan', 'भारत', 'India', 27.5724, 77.6778, 'kirtan', 'श्री श्री कृष्ण बलराम, श्री राधा श्यामसुंदर एवं गौर-निताई', 'Sri Sri Krishna Balaram, Radha Shyamsundar & Gaura Nitai', '4:10 AM – 12:45 PM, 4:00 PM – 8:45 PM (कीर्तन 24 घंटे)', '24 घंटे अखंड ''हरे कृष्ण महामंत्र'' कीर्तन — मृदंग, करताल व सामूहिक नृत्य-संकीर्तन', 'Non-stop 24-Hour Hare Krishna Mahamantra Kirtan with mridanga & kartals', '20 अप्रैल 1975 (रामनवमी) को श्रील ए.सी. भक्तिवेदांत स्वामी प्रभुपाद द्वारा रमण रेती, वृंदावन में स्थापित। वर्ष 1986 में श्रीपाद ऐन्द्र प्रभु द्वारा पुनर्जीवित यहाँ का 24 घंटे का अखंड कीर्तन विश्व भर के कीर्तन प्रेमियों का प्रमुख केंद्र है।', 'Inaugurated on Ram Navami (April 20, 1975) by Srila A.C. Bhaktivedanta Swami Prabhupada in Raman Reti, Vrindavan. Revitalized by Sripad Aindra Prabhu in 1986, its continuous 24-hour kirtan attracts devotees globally.', ARRAY['मुख्य कीर्तन हॉल में खुलकर हाथ उठाकर ताली बजाएँ और महामंत्र गाएँ', 'मृदंग व करताल की लय के साथ सामूहिक संकीर्तन में सहभागी बनें', 'श्रील प्रभुपाद समाधि स्थल पर शांत प्रणाम करें']::text[], ARRAY['Clap joyfully and sing the Hare Krishna Mahamantra in the main kirtan hall', 'Join the rhythmic 24-hour kirtan circle with full devotion', 'Pay peaceful respects at Srila Prabhupada''s Samadhi Mandir']::text[], ARRAY['कीर्तन हॉल में खड़े होकर फोन पर बात न करें', 'आरती के समय मुख्य गलियारे का मार्ग अवरुद्ध न करें']::text[], ARRAY['Do not talk on phones inside the kirtan hall', 'Keep main walkways clear during crowded evening arati']::text[], 'अखंड कीर्तन मंडली हेतु 2 मृदंग, 6 जोड़ी करताल व हारमोनियम मरम्मत', '2 mridangas, 6 pairs kartals & harmonium servicing for 24-hr kirtan', 0, 4500, 'kirtan', NULL, '2026-11-26 12:00:00+05:30'),
  ('banke-bihari-vrindavan', 'vrindavan', 'श्री बांके बिहारी मंदिर', 'Banke Bihari Temple', 'वृंदावन', 'Vrindavan', 'भारत', 'India', 27.5798, 77.6905, 'kirtan', 'ठाकुर श्री बांके बिहारी जी (राधा-कृष्ण युगल स्वरूप)', 'Thakur Shri Banke Bihari Ji', 'प्रातः व संध्या दर्शन (ऋतु अनुसार)', 'निरंतर ''राधे-राधे'' व ''बांके बिहारी लाल की जय'' संकीर्तन', 'Continuous ''Radhe Radhe'' chanting & festive Pad-Gayan', '16वीं शताब्दी के महान संगीतज्ञ संत स्वामी हरिदास जी को निधिवन में श्री राधा-कृष्ण का संयुक्त विग्रह ''कुंज बिहारी'' रूप में प्रकट हुआ था। त्रिभंगी मुद्रा के कारण भक्त इन्हें ''बांके बिहारी'' कहते हैं। वर्तमान मंदिर लगभग 1864 में निर्मित हुआ और यहाँ की फूल बंगला सेवा व बिहार पंचमी प्रसिद्ध हैं।', 'The self-manifested united form of Radha-Krishna in Tribhanga posture appeared to 16th-century musician-saint Swami Haridas at Nidhivan. Moved to the present temple around 1864, it is celebrated for Phool Bangla Seva and Bihar Panchami.', ARRAY['भक्ति भाव से ''राधे-राधे'' व बिहारी जी के संकीर्तन में ताली बजाकर जुड़ें', 'झांकी दर्शन (पर्दा खुलने-बंद होने की परंपरा) का सम्मान करें']::text[], ARRAY['Chant ''Radhe Radhe'' joyfully with clapping during darshan', 'Respect the traditional Jhanki curtain darshan intervals']::text[], ARRAY['दर्शन के समय एकटक घूरने के बजाय संक्षिप्त दर्शन कर आगे बढ़ें', 'चश्मा व कीमती सामान संकरी गलियों में सुरक्षित रखें']::text[], ARRAY['Keep moving smoothly after brief darshan so all devotees get a view', 'Secure eyeglasses and valuables carefully in the old kunj lanes']::text[], 'ब्रज कीर्तन मंडली हेतु पखावज, करताल व हैंडहेल्ड साउंड सिस्टम', 'Pakhawaj, kartal & portable sound unit for Braj kirtan group', 0, 5500, 'kirtan', 'श्रद्धालु सत्यापन', '2026-11-23 12:00:00+05:30'),
  ('prem-mandir-vrindavan', 'vrindavan', 'प्रेम मंदिर, वृंदावन', 'Prem Mandir, Vrindavan', 'वृंदावन', 'Vrindavan', 'भारत', 'India', 27.5725, 77.6725, 'kirtan', 'श्री राधा-कृष्ण (प्रथम तल) एवं श्री सीताराम (द्वितीय तल)', 'Shri Radha-Krishna & Shri Sita-Ram', '8:30 AM – 12:00 PM, 4:30 PM – 8:30 PM', 'दैनिक राधे-राधे संकीर्तन, संध्या आरती एवं संगीतमय फव्वारा', 'Daily Radhe-Radhe sankirtan, evening aarti & musical fountain', 'जगद्गुरु श्री कृपालु जी महाराज द्वारा स्थापित और 17 फरवरी 2012 को लोकार्पित। सफेद इटैलियन करारा संगमरमर से 11 वर्षों में निर्मित इस भव्य मंदिर के प्रथम तल पर श्री राधा-कृष्ण और द्वितीय तल पर श्री सीताराम जी विराजमान हैं।', 'Established by Jagadguru Shri Kripalu Ji Maharaj and inaugurated on February 17, 2012. Carved from white Italian Carrara marble over 11 years, it enshrines Radha-Krishna on the first level and Sita-Ram on the second.', ARRAY['मंदिर प्रांगण में मधुर राधे-राधे संकीर्तन व आरती में ताली के साथ जुड़ें', 'प्रथम व द्वितीय दोनों तलों के दर्शन शांतिपूर्वक करें']::text[], ARRAY['Join the melodious Radhe-Radhe sankirtan and evening aarti', 'Visit both the Radha-Krishna and Sita-Ram shrine levels reverently']::text[], ARRAY['संध्या प्रकाश प्रदर्शनी के दौरान लॉन या सजावट को नुकसान न पहुँचाएँ', 'दर्शन कक्ष में धक्का-मुक्की न करें']::text[], ARRAY['Do not step on manicured gardens during evening illumination', 'Avoid crowding inside the marble sanctum']::text[], 'सत्संग मंडली हेतु वायरलेस माइक व पीतल मंजीरा सेट', 'Wireless mic & brass manjeera set for satsang kirtan group', 0, 3000, 'hero', 'मंदिर आयोजक (कानपुर)', '2026-11-24 12:00:00+05:30'),
  ('hanuman-garhi-ayodhya', 'ayodhya', 'श्री हनुमान गढ़ी मंदिर, अयोध्या', 'Hanuman Garhi Temple, Ayodhya', 'अयोध्या', 'Ayodhya', 'भारत', 'India', 26.7956, 82.2016, 'kirtan', 'बाल हनुमान जी (माता अंजनी की गोद में विराजमान)', 'Lord Hanuman (with Mata Anjani)', '4:00 AM – 10:00 PM', 'निरंतर हनुमान चालीसा, सुंदरकांड पाठ व ''जय श्री राम / जय बजरंगबली'' संकीर्तन', 'Continuous Hanuman Chalisa, Sundarkand & vibrant devotional chanting', 'अयोध्या के मध्य स्थित 10वीं शताब्दी का ऐतिहासिक दुर्ग-शैली मंदिर। मान्यता है कि लंका विजय के बाद भगवान श्रीराम के साथ लौटने पर हनुमान जी यहीं निवास कर रामकोट की रक्षा करते थे। परंपरा के अनुसार राम मंदिर दर्शन से पूर्व हनुमान गढ़ी के दर्शन किए जाते हैं।', 'A 10th-century hilltop fortress-style shrine in central Ayodhya where Lord Hanuman is believed to guard Ramkot, enshrined in the lap of Mata Anjani. Traditionally visited before Ram Janmabhoomi darshan.', ARRAY['भक्ति भाव से हनुमान चालीसा व कीर्तन गाते हुए 76 सीढ़ियाँ चढ़ें', 'मंगलवार-शनिवार को स्थानीय मंडली के साथ ताली बजाकर सुंदरकांड में जुड़ें']::text[], ARRAY['Chant Hanuman Chalisa joyfully while ascending the 76 steps', 'Join local mandalis for clapping Sundarkand kirtan on Tue/Sat']::text[], ARRAY['सीढ़ियों पर रुककर भीड़ अवरुद्ध न करें', 'प्रसाद चढ़ाते समय धैर्य रखें व स्वच्छता बनाए रखें']::text[], ARRAY['Do not block the narrow stairs during peak hours', 'Maintain cleanliness while offering prasad']::text[], 'हनुमान गढ़ी संकीर्तन मंडली हेतु 2 ढोलक, झांझ व लाउडस्पीकर यूनिट', '2 dholaks, jhanjh & PA unit for Hanuman Garhi kirtan mandali', 0, 3600, 'kirtan', NULL, '2026-11-26 12:00:00+05:30'),
  ('ram-mandir-ayodhya', 'ayodhya', 'श्री राम जन्मभूमि मंदिर, अयोध्या', 'Shri Ram Janmabhoomi Mandir', 'अयोध्या', 'Ayodhya', 'भारत', 'India', 26.7956, 82.1943, 'both', 'प्रभु श्री रामलला सरकार', 'Prabhu Shri Ram Lalla', '7:00 AM – 10:00 PM', 'श्रृंगार, भोग एवं संध्या आरती; शांत व अनुशासित रामनाम स्मरण', 'Shringar, Bhog & Sandhya Aarti with reverent Ram-Naam chanting', 'सप्तपुरियों में प्रथम पवित्र अयोध्या धाम में भगवान श्रीराम की जन्मभूमि पर नागर शैली में निर्मित भव्य मंदिर। 22 जनवरी 2024 को श्री रामलला की प्राण-प्रतिष्ठा संपन्न हुई। यह सनातन आस्था, मर्यादा और भक्ति का वैश्विक केंद्र है।', 'Built in classical Nagara architecture at Lord Rama''s birthplace in Ayodhya (first among the seven Sapta Puri cities) and consecrated on January 22, 2024 as a global center of Ram Bhakti.', ARRAY['गर्भगृह में शांत भाव से प्रभु रामलला का दर्शन व मानसिक नाम-जप करें', 'परिसर के निर्धारित मार्ग व सुरक्षा निर्देशों का पूर्ण पालन करें']::text[], ARRAY['Observe serene, focused darshan and gentle Ram-Naam remembrance inside', 'Follow the designated darshan pathways and volunteer guidance']::text[], ARRAY['मोबाइल फोन, कैमरा, स्मार्टवॉच या बड़े बैग अंदर ले जाना पूर्णतः प्रतिबंधित है', 'दर्शन मार्ग पर रुककर नारेबाजी या भीड़ न लगाएँ']::text[], ARRAY['Phones, cameras, smartwatches, and bags are strictly prohibited inside', 'Do not halt or shout along the moving darshan corridor']::text[], 'अयोध्या परिक्रमा मार्ग कीर्तन मंडली हेतु पोर्टेबल हारमोनियम व मंजीरा', 'Portable harmonium & manjeera for Ayodhya Parikrama kirtan group', 0, 4000, 'hero', NULL, '2026-11-26 12:00:00+05:30'),
  ('kanak-bhawan-ayodhya', 'ayodhya', 'कनक भवन मंदिर, अयोध्या', 'Kanak Bhawan Temple, Ayodhya', 'अयोध्या', 'Ayodhya', 'भारत', 'India', 26.7981, 82.1992, 'kirtan', 'श्री सीताराम जी (तीन युगल विग्रह)', 'Shri Sita-Ram (Three Sacred Pairs)', '8:00 AM – 12:00 PM, 4:30 PM – 9:45 PM', 'प्रातः व संध्या मधुर अवधी सीताराम भजन, बधाई गीत व संकीर्तन', 'Morning & evening Awadhi Sita-Ram bhajans, badhai songs & kirtan', 'रामकोट के उत्तर-पूर्व में स्थित ''स्वर्ण महल''। पौराणिक मान्यता है कि माता कैकेयी ने विवाह उपरांत माता सीता को यह भवन मुँह-दिखाई में भेंट किया था। द्वापर में श्रीकृष्ण व मध्यकाल में महाराज विक्रमादित्य द्वारा जीर्णोद्धार के पश्चात वर्तमान भव्य रूप महारानी वृषभानु कुँवरि ने बनवाया।', 'Known as the ''Golden Palace'' northeast of Ramkot, believed to have been gifted by Queen Kaikeyi to Mata Sita after her marriage. Renovated across eras including by Maharani Vrishabhanu Kunwari, enshrining three sacred pairs of Rama and Sita.', ARRAY['प्रांगण में बैठकर मधुर ''सीताराम-सीताराम'' भजन व ताली संकीर्तन में शामिल हों', 'अवधी भक्ति संगीत व आरती का शांत आनंद लें']::text[], ARRAY['Sit in the courtyard and join the melodious ''Sitaram'' bhajan & clapping', 'Enjoy traditional Awadhi devotional songs during evening aarti']::text[], ARRAY['गर्भगृह के बिल्कुल समीप अत्यधिक शोर न करें', 'भवन की नक्काशी व दीवारों को हानि न पहुँचाएँ']::text[], ARRAY['Avoid loud noise directly in front of the sanctum', 'Respect the historic palace carvings and courtyard']::text[], 'अवधी भजन मंडली हेतु नई ढोलक, मंजीरा व ध्वनि विस्तारक', 'New dholak, manjeera & sound box for Awadhi bhajan group', 0, 2500, 'kirtan', NULL, '2026-11-26 12:00:00+05:30'),
  ('jk-temple-kanpur', 'kanpur', 'श्री राधाकृष्ण मंदिर (जे.के. मंदिर)', 'Shri Radhakrishna Temple (JK Temple)', 'कानपुर', 'Kanpur', 'भारत', 'India', 26.4738, 80.3062, 'both', 'श्री राधाकृष्ण, श्री लक्ष्मीनारायण व श्री अर्धनारीश्वर', 'Shri Radhakrishna & Pancha-Shrine Deities', '6:00 AM – 12:00 PM, 4:30 PM – 9:00 PM', 'प्रातः शांत ध्यान एवं संध्या 7:00 PM मधुर भजन-आरती', 'Morning quiet meditation & 7:00 PM devotional evening bhajan-aarti', '1960 में जे.के. ट्रस्ट द्वारा सर्वोदय नगर, कानपुर में निर्मित यह मंदिर प्राचीन और आधुनिक स्थापत्य कला का अद्वितीय संगम है। इसके ऊँचे व समतल छत वाले मंडपों में प्राकृतिक वायु व प्रकाश का सुंदर प्रवाह रहता है, जो इसे कानपुर के सबसे शांत आध्यात्मिक केंद्रों में से एक बनाता है।', 'Built in 1960 by the JK Trust in Sarvodaya Nagar, Kanpur, blending ancient and modern temple architecture. Its airy mandaps and landscaped lawns make it ideal for both bhajan and quiet reflection.', ARRAY['संध्या आरती में मधुर स्वर में भजन व ताली के साथ भाग लें', 'प्रातःकाल के शांत मंडप व उद्यान में ध्यान एवं नाम-जप करें', 'जूते-चप्पल निर्धारित स्टैंड पर रखें']::text[], ARRAY['Participate gently in evening aarti and devotional bhajans', 'Use the airy morning mandap and lawns for quiet japa and meditation', 'Deposit footwear neatly at the designated stand']::text[], ARRAY['गर्भगृह के सामने अत्यधिक शोर या धक्का-मुक्की न करें', 'मुख्य दर्शन कक्ष के भीतर फ्लैश फोटोग्राफी से बचें']::text[], ARRAY['Avoid loud shouting or crowding in front of the sanctum', 'Avoid flash photography inside the main prayer hall']::text[], 'संध्या भजन हेतु हारमोनियम ट्यूनिंग व 2 पीतल झाल सेट', 'Harmonium tuning & 2 brass jhaal sets for evening bhajans', 0, 3000, 'hero', NULL, '2026-11-26 12:00:00+05:30'),
  ('panki-hanuman-kanpur', 'kanpur', 'पनकी पंचमुखी हनुमान मंदिर', 'Panki Panchmukhi Hanuman Mandir', 'कानपुर', 'Kanpur', 'भारत', 'India', 26.4691, 80.2379, 'kirtan', 'श्री पंचमुखी बजरंगबली हनुमान जी', 'Lord Panchmukhi Hanuman', '5:00 AM – 12:00 PM, 2:00 PM – 10:00 PM (मंगलवार 4:00 AM से)', 'मंगलवार-शनिवार व बुढ़वा मंगल पर अखंड सुंदरकांड, हनुमान चालीसा व ढोलक-मंजीरा संकीर्तन', 'Tuesday/Saturday & Budhwa Mangal continuous Sundarkand & vibrant kirtan', 'लगभग 400 वर्ष प्राचीन इस सिद्ध मंदिर की स्थापना श्री 1008 महंत पुरुषोत्तम दास जी ने चित्रकूट से लौटते समय स्वयंभू हनुमान स्वरूप शिला के दर्शन के बाद की थी। बुढ़वा मंगल और हर मंगलवार यहाँ कानपुर के सबसे बड़े हनुमान कीर्तन का आयोजन होता है।', 'Around 400 years old, believed to be established by Shri 1008 Mahant Purushottam Das Ji upon discovering a sacred Hanuman-form rock while returning from Chitrakoot. Famous across Kanpur for Tuesday and Budhwa Mangal kirtans.', ARRAY['मंगलवार व शनिवार को भक्त मंडली के साथ ज़ोरदार ताली बजाकर सुंदरकांड व कीर्तन गाएँ', 'प्रांगण में सामूहिक हनुमान चालीसा पाठ में सहभागी बनें']::text[], ARRAY['Join Tuesday/Saturday Sundarkand and kirtan with wholehearted clapping', 'Participate in collective Hanuman Chalisa recitations in the courtyard']::text[], ARRAY['बुढ़वा मंगल की भारी भीड़ में धक्का-मुक्की न करें', 'मंदिर परिसर में पॉलीथिन या कचरा न छोड़ें']::text[], ARRAY['Stay patient in queues during heavy Budhwa Mangal crowds', 'Keep the courtyard free of plastic litter']::text[], 'मंगलवार सुंदरकांड मंडली हेतु 2 ढोलक, झाल व कॉर्डलेस माइक', '2 dholaks, jhaal & cordless mic for Tuesday Sundarkand mandali', 0, 2800, 'kirtan', NULL, '2026-11-26 12:00:00+05:30'),
  ('parmarth-niketan-rishikesh', 'rishikesh-haridwar', 'परमार्थ निकेतन आश्रम (गंगा घाट)', 'Parmarth Niketan Ashram', 'ऋषिकेश', 'Rishikesh', 'भारत', 'India', 30.1192, 78.3122, 'both', 'माँ गंगा, भगवान शिव एवं सार्वभौमिक प्रार्थना', 'Maa Ganga & Universal Prayer', '8:00 AM – 10:00 PM', 'प्रातः योग-ध्यान तथा सूर्यास्त पर विश्व प्रसिद्ध संध्या गंगा आरती (5:00–6:30 PM)', 'Morning yoga-meditation & daily sunset Ganga Aarti (5:00–6:30 PM)', '1942 में पूज्य स्वामी शुकदेवानंद जी महाराज द्वारा स्वर्ग आश्रम, गंगा तट पर स्थापित यह ऋषिकेश का सबसे बड़ा आश्रम है। वर्ष 1997 से यहाँ प्रतिदिन संध्या समय हवन, वैदिक मंत्रोच्चार और सामूहिक गंगा आरती का आयोजन होता है।', 'Founded in 1942 by Pujya Swami Shukdevanandji Maharaj on the Ganga banks in Swarg Ashram, it is Rishikesh''s largest ashram. Since 1997, its daily sunset Ganga Aarti, yagna, and meditation welcome seekers worldwide.', ARRAY['संध्या गंगा आरती से 30 मिनट पूर्व पहुँचें और आरती-कीर्तन में ताली के साथ भाग लें', 'प्रातःकाल गंगा तट पर मौन ध्यान व प्राणायाम का लाभ लें']::text[], ARRAY['Arrive 30 minutes before sunset to join the Ganga Aarti & rhythmic bhajans', 'Enjoy silent morning meditation and pranayama along the riverfront']::text[], ARRAY['माँ गंगा में प्लास्टिक या कोई अपशिष्ट न डालें', 'संध्या हवन और शांति पाठ के दौरान अनावश्यक शोर न करें']::text[], ARRAY['Never litter or dispose of plastic near or into the Ganga River', 'Avoid distracting chatter during the sacred yagna and peace prayers']::text[], 'घाट संकीर्तन हेतु वेदरप्रूफ स्पीकर, हारमोनियम व पीतल आरती दीप', 'Weatherproof ghat speakers, harmonium & brass aarti lamps', 0, 5000, 'hero', 'गंगा आरती टीम', '2026-11-25 12:00:00+05:30'),
  ('har-ki-pauri-haridwar', 'rishikesh-haridwar', 'हर की पौड़ी (ब्रह्मकुंड गंगा आरती)', 'Har Ki Pauri, Haridwar', 'हरिद्वार', 'Haridwar', 'भारत', 'India', 29.9567, 78.1708, 'kirtan', 'माँ गंगा एवं भगवान श्रीहरि विष्णु (चरण चिह्न)', 'Maa Ganga & Lord Vishnu''s Footprints', '24 घंटे खुला • प्रातः व संध्या गंगा आरती (सूर्योदय एवं सूर्यास्त)', 'प्रतिदिन प्रातः व संध्या ''ॐ जय गंगे माता'' सामूहिक आरती व भजन-कीर्तन', 'Daily sunrise & sunset collective ''Om Jai Gange Mata'' Aarti & bhajans', 'सप्तपुरियों में एक हरिद्वार का सबसे पावन घाट, जहाँ माँ गंगा हिमालय से उतरकर मैदानी क्षेत्र में प्रवेश करती हैं। ब्रह्मकुंड पर समुद्र मंथन के अमृत की बूँद गिरने और भगवान विष्णु के चरण चिह्न की मान्यता है।', 'The sacred heart of Haridwar (one of the seven Sapta Puri cities) where the Ganga enters the plains, home to Brahmakund and revered for Lord Vishnu''s footprints and its iconic daily Ganga Aarti.', ARRAY['संध्या आरती में हजारों श्रद्धालुओं के साथ एक स्वर में गंगा स्तुति व ताली कीर्तन गाएँ', 'पत्तों के दीपदान के साथ माँ गंगा की स्वच्छता का संकल्प लें']::text[], ARRAY['Sing ''Om Jai Gange Mata'' in unison with thousands of devotees at sunset', 'Use biodegradable leaf diyas and honor river cleanliness']::text[], ARRAY['गंगा जल में साबुन, प्लास्टिक या अपशिष्ट बिल्कुल न डालें', 'घाट की सीढ़ियों पर फिसलन से सावधान रहें']::text[], ARRAY['Never use soap or throw plastic into the sacred river', 'Watch your step on wet stone steps near the fast current']::text[], 'घाट भजन मंडली हेतु पीतल घंटियाँ, झांझ व पोर्टेबल एम्पलीफायर', 'Brass bells, cymbals & portable amplifier for ghat bhajan group', 0, 3200, 'hero', NULL, '2026-11-26 12:00:00+05:30'),
  ('iskcon-mayapur', 'mayapur', 'श्री मायापुर चंद्रोदय मंदिर (इस्कॉन / वैदिक तारामंडल)', 'ISKCON Mayapur (Chandrodaya Mandir / TOVP)', 'मायापुर, नदिया', 'Mayapur, West Bengal', 'भारत', 'India', 23.4248, 88.3888, 'kirtan', 'श्री श्री राधा माधव, पंचतत्व एवं श्री नृसिंहदेव', 'Sri Sri Radha Madhava, Pancha Tattva & Narasimhadeva', '4:30 AM – 1:00 PM, 4:00 PM – 8:30 PM', 'विश्व प्रसिद्ध गौर-निताई महासंकीर्तन, मृदंग-करताल के साथ दैनिक नगर संकीर्तन', 'World-renowned Gaura-Nitai Mahasankirtan with mridangas, kartals & dance', 'गंगा और जलंगी नदी के संगम पर स्थित श्री चैतन्य महाप्रभु की जन्मभूमि (1894 में श्रील भक्तिविनोद ठाकुर द्वारा चिह्नित)। यहीं से महाप्रभु ने सार्वजनिक हरिनाम संकीर्तन आंदोलन का विश्वव्यापी प्रसार किया। यहाँ भव्य वैदिक तारामंडल मंदिर (TOVP) स्थित है।', 'Located at the confluence of the Ganga and Jalangi rivers in Nadia, birthplace of Sri Chaitanya Mahaprabhu who pioneered ecstatic public sankirtan. Home to the Radha Madhava Mandir and the grand Temple of the Vedic Planetarium.', ARRAY['पंचतत्व व राधा माधव के समक्ष पूरे भाव से हाथ उठाकर कीर्तन व नृत्य में शामिल हों', 'शाम की गौर आरती में मृदंग व करताल के साथ खुलकर ताली बजाएँ']::text[], ARRAY['Raise your hands, clap, and sing wholeheartedly during Gaura Arati', 'Join the ecstatic Pancha Tattva sankirtan in the main temple hall']::text[], ARRAY['मुख्य दर्शन के समय वेदी के बहुत करीब फोटोग्राफी न करें', 'परिसर में सात्विक व शांत आचरण बनाए रखें']::text[], ARRAY['Respect photography restrictions near the main deity altars', 'Maintain sattvic conduct throughout the dham campus']::text[], 'मायापुर नगर संकीर्तन हेतु बंगाल खोल (मृदंग) व 8 जोड़ी करताल', 'Bengal khol (mridangas) & 8 pairs kartals for Mayapur nagar sankirtan', 0, 3800, 'kirtan', NULL, '2026-11-26 12:00:00+05:30'),
  ('mahakaleshwar-ujjain', 'ujjain', 'श्री महाकालेश्वर ज्योतिर्लिंग मंदिर', 'Shri Mahakaleshwar Jyotirlinga', 'उज्जैन', 'Ujjain', 'भारत', 'India', 23.1828, 75.7772, 'both', 'बाबा श्री महाकालेश्वर (दक्षिणमुखी स्वयंभू ज्योतिर्लिंग)', 'Lord Mahakaleshwar (Svayambhu Jyotirlinga)', '4:00 AM – 11:00 PM', 'प्रातः भस्म आरती, वैदिक रुद्राभिषेक एवं संध्या महाकाल शृंगार आरती', 'Pre-dawn Bhasma Aarti, Vedic Rudrabhishek & evening Shringar Aarti', 'प्राचीन अवंतिका नगरी (सप्तपुरियों में प्रमुख) में रुद्रसागर झील के तट पर स्थित द्वादश ज्योतिर्लिंगों में एकमात्र दक्षिणमुखी स्वयंभू ज्योतिर्लिंग। यहाँ की प्रातःकालीन भस्म आरती और गर्भगृह की छत पर स्थित श्री यंत्र अद्वितीय आध्यात्मिक महत्व रखते हैं।', 'Situated beside Rudra Sagar Lake in ancient Avanti (one of the seven Sapta Puris), it is the only south-facing (Dakshinamukhi) Svayambhu shrine among the twelve Jyotirlingas, famed for its sacred Bhasma Aarti.', ARRAY['भस्म आरती व संध्या आरती में वैदिक मंत्रोच्चार व झांझ-डमरू के साथ एकाग्र रहें', 'महाकाल लोक परिसर में शांत भाव से शिव स्तुति व जप करें']::text[], ARRAY['Stay absorbed in Vedic hymns and sacred bells during Bhasma & Sandhya Aarti', 'Observe reverent Shiva japa in the Mahakal Lok corridor']::text[], ARRAY['भस्म आरती के लिए बिना पूर्व पंजीकरण व पारंपरिक वस्त्र के प्रवेश संभव नहीं', 'गर्भगृह के सामने शोर या वीडियो रिकॉर्डिंग न करें']::text[], ARRAY['Bhasma Aarti requires advance registration and traditional attire', 'Do not shout or record video in front of the sanctum']::text[], 'संध्या शिव तांडव स्तोत्र मंडली हेतु डमरू, नगाड़ा व पीतल झांझ', 'Damru, nagada & brass cymbals for evening Shiva Stotram mandali', 0, 3200, 'hero', NULL, '2026-11-26 12:00:00+05:30'),
  ('jagannath-puri', 'puri', 'श्री जगन्नाथ मंदिर, पुरी (चार धाम)', 'Shree Jagannath Temple, Puri', 'पुरी', 'Puri', 'भारत', 'India', 19.8047, 85.8183, 'kirtan', 'महाप्रभु श्री जगन्नाथ, श्री बलभद्र एवं देवी सुभद्रा', 'Lord Jagannath, Balabhadra & Devi Subhadra', '5:00 AM – 11:00 PM', 'नियमित मंगला आरती, संध्या धूप एवं सिंहद्वार प्रांगण में हरिनाम संकीर्तन', 'Daily Mangala Alati, Sandhya Dhupa & traditional Harinaam Sankirtan', '12वीं शताब्दी (1161 ई.) में कलिंग स्थापत्य शैली में निर्मित यह पवित्र मंदिर भारत के चार धामों में से एक है। विश्व प्रसिद्ध रथ यात्रा, महाप्रसाद (आनंद बाज़ार) और श्री चैतन्य महाप्रभु की संकीर्तन परंपरा का यह प्रमुख केंद्र है।', 'Built in 1161 CE in classic Kalinga architecture, Shree Jagannath Dham is one of India''s four sacred Char Dhams — renowned for the annual Rath Yatra, Mahaprasad, and centuries of devotional sankirtan.', ARRAY['सिंहद्वार व बाहरी प्रांगण में ''जय जगन्नाथ'' और हरिनाम संकीर्तन में ताली के साथ जुड़ें', 'पारंपरिक व शालीन वस्त्र धारण कर दर्शन करें']::text[], ARRAY['Join ''Jai Jagannath'' and Harinaam Sankirtan around the outer courtyard', 'Wear modest traditional attire for temple entry']::text[], ARRAY['मंदिर परिसर के भीतर मोबाइल फोन, कैमरा और चमड़े की वस्तुएँ पूर्णतः वर्जित हैं', 'महाप्रसाद का अनादर या अपव्यय न करें']::text[], ARRAY['Phones, cameras, and leather items are strictly prohibited inside', 'Respect the sacred Mahaprasad and temple traditions']::text[], 'सिंहद्वार संकीर्तन मंडली हेतु ओडिसी मर्दल (मृदंग) व गिनी (मंजीरा)', 'Odissi mardala & gini (cymbals) for Singhadwara sankirtan mandali', 0, 3400, 'kirtan', NULL, '2026-11-26 12:00:00+05:30'),
  ('ramanasramam-tiruvannamalai', 'tiruvannamalai', 'श्री रमणाश्रमम् (अरुणाचल)', 'Sri Ramanasramam', 'तिरुवन्नमलाई', 'Tiruvannamalai', 'भारत', 'India', 12.2236, 79.0567, 'meditation', 'भगवान श्री रमण महर्षि समाधि एवं अरुणाचल शिव', 'Bhagavan Sri Ramana Maharshi Samadhi & Arunachala', 'आश्रम 5:00 AM – 12:30 PM, 2:00 PM – 9:00 PM (ध्यान कक्ष 4:00 AM से)', 'निरंतर मौन ध्यान व निर्धारित समय पर वेद पारायण', 'All-day silent meditation & scheduled Veda Parayana', '28 दिसंबर 1922 को पवित्र अरुणाचल पर्वत की तलहटी में स्थापित। यह 20वीं सदी के महान अद्वैत वेदांत संत भगवान श्री रमण महर्षि (1879–1950) की साधना भूमि है। उनका ''मैं कौन हूँ?'' (आत्म-विचार) और मौन उपदेश विश्व भर के साधकों को गहन आंतरिक शांति प्रदान करता है।', 'Established on December 28, 1922 at the foot of sacred Arunachala Hill, Sri Ramanasramam preserves the silent spiritual presence of sage Bhagavan Sri Ramana Maharshi (1879–1950), revered worldwide for Advaita Vedanta and Self-Enquiry.', ARRAY['ओल्ड हॉल और समाधि कक्ष में पूर्ण मौन (Silence) रखकर आत्म-विचार व ध्यान करें', 'आश्रम की सादगी व शांत वातावरण के अनुरूप शालीन वस्त्र पहनें', 'वेद पारायण के समय शांत भाव से बैठकर श्रवण करें']::text[], ARRAY['Maintain complete silence inside the Old Hall and Samadhi Meditation Hall', 'Dress modestly in harmony with the serene ashram atmosphere', 'Listen quietly during scheduled Veda Parayana chanting']::text[], ARRAY['यहाँ ज़ोर से जयकारा लगाना, ताली बजाना या समूह में ऊँचे स्वर में कीर्तन करना सख्त वर्जित है', 'ध्यान कक्ष में मोबाइल की घंटी, बातचीत या फोटोग्राफी बिल्कुल न करें']::text[], ARRAY['Loud slogans (jaikara), clapping, or vocal group kirtan are strictly prohibited here', 'Do not talk, take photos, or leave phone ringers on inside meditation halls']::text[], 'साधकों हेतु सूती ध्यान आसन व पुस्तकालय वैदिक ग्रंथ संरक्षण', 'Cotton meditation mats & Vedic library preservation', 0, 3200, 'meditation', 'आश्रम साधक', '2026-11-22 12:00:00+05:30'),
  ('baps-neasden-london', 'global', 'बीएपीएस श्री स्वामीनारायण मंदिर (नेस्डेन)', 'BAPS Shri Swaminarayan Mandir (Neasden)', 'लंदन', 'London', 'यूनाइटेड किंगडम', 'United Kingdom', 51.5475, -0.2617, 'meditation', 'भगवान स्वामीनारायण, श्री राधा-कृष्ण, श्री सीताराम व श्री शिव-पार्वती', 'Bhagwan Swaminarayan, Radha-Krishna & Vedic Shrines', '9:00 AM – 6:00 PM', 'शांत गर्भगृह दर्शन, मध्याह्न आरती एवं सप्ताहांत संकीर्तन सभा', 'Quiet sanctum darshan, daily arti & weekend kirtan assembly', '1995 में प्रमुख स्वामी महाराज द्वारा उद्घाटित यह ब्रिटेन का पहला प्रामाणिक हिंदू मंदिर और यूरोप का पहला पारंपरिक पत्थर का हिंदू मंदिर है। बल्गेरियाई चूना पत्थर और भारतीय-इतालवी संगमरमर पर भारत में नक्काशी कर इसे लंदन में स्थापित किया गया।', 'Inaugurated in 1995 by Pramukh Swami Maharaj, Neasden Temple is Britain''s first authentic traditional Hindu mandir and Europe''s first traditional stone Hindu temple, hand-carved from Bulgarian limestone and marble.', ARRAY['मुख्य पत्थर मंदिर कक्ष में शांत स्वर व विनम्रता बनाए रखें', 'सप्ताहांत की हवेली सभा में भक्ति-कीर्तन का आनंद लें', 'कंधे व घुटने ढकने वाले शालीन वस्त्र धारण करें']::text[], ARRAY['Maintain hushed reverence and peaceful reflection inside the stone sanctum', 'Join the weekend Haveli assembly for community devotional kirtan', 'Wear modest attire covering shoulders and knees']::text[], ARRAY['गर्भगृह के अंदर ऊँचे स्वर में नारे या फोटोग्राफी न करें', 'परिसर में बाहरी भोजन या बड़े बैग अंदर न ले जाएँ']::text[], ARRAY['Do not shout slogans or take photographs inside the main sanctum', 'Avoid bringing outside food or large backpacks inside the prayer hall']::text[], 'युवा कीर्तन मंडली हेतु तबला जोड़ी व हारमोनियम कवर', 'Tabla pair & harmonium case for youth kirtan mandali', 0, 4000, 'meditation', 'लंदन भक्ति मंडली', '2026-11-20 12:00:00+05:30'),
  ('akshardham-robbinsville-usa', 'global', 'बीएपीएस स्वामीनारायण अक्षरधाम', 'BAPS Swaminarayan Akshardham', 'रॉबिंसविल, न्यूज़र्सी', 'Robbinsville, New Jersey', 'अमेरिका', 'USA', 40.2542, -74.5778, 'meditation', 'भगवान स्वामीनारायण एवं सनातन परंपरा के विग्रह', 'Bhagwan Swaminarayan & Classical Shrines', '9:00 AM – 7:30 PM (मंगलवार बंद)', 'शांत दर्शन, नीलकंठ अभिषेक एवं संध्या आरती प्रार्थना', 'Serene darshan, Nilkanth abhishek & evening arti prayers', '8 अक्टूबर 2023 को महंत स्वामी महाराज द्वारा प्रतिष्ठित यह पश्चिमी गोलार्ध का सबसे बड़ा हिंदू मंदिर है। वास्तु शास्त्र और पांचरात्र शास्त्र के अनुरूप 12,500 से अधिक स्वयंसेवकों की निस्वार्थ सेवा से निर्मित। इसके परिसर में भारत की 108 पवित्र नदियों के जल से युक्त पारंपरिक बावड़ी स्थित है।', 'Consecrated on October 8, 2023 by Mahant Swami Maharaj, this is the largest Hindu mandir in the Western Hemisphere. Built by over 12,500 volunteers following Vastu and Pancharatra Shastras, it features a traditional stepwell filled with water from 108 sacred rivers.', ARRAY['महामंदिर परिसर में शांत चिंतन व आध्यात्मिक एकाग्रता का अनुभव करें', 'स्वयंसेवकों के निर्देशों का पालन करें और जूते निर्धारित स्थान पर रखें']::text[], ARRAY['Experience quiet contemplation and spiritual stillness inside the Mahamandir', 'Follow volunteer guidance and leave footwear in the heated entry cloakroom']::text[], ARRAY['महामंदिर के भीतर ज़ोर से बात करना, जयकारा लगाना या मोबाइल उपयोग न करें', 'मंगलवार को मंदिर बंद रहता है, यात्रा से पूर्व समय अवश्य जांचें']::text[], ARRAY['Do not talk loudly, chant loudly, or use phones inside the Mahamandir', 'Closed on Tuesdays — plan your visit accordingly']::text[], 'संध्या भजन मंडली हेतु वायरलेस माइक्रोफोन व मंजीरा सेट', 'Wireless microphone & manjeera set for evening bhajan group', 0, 4500, 'meditation', 'स्वयंसेवक डेस्क', '2026-11-21 12:00:00+05:30')
ON CONFLICT (id) DO NOTHING;
