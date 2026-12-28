-- V1: baseline extensions and the Oriental Orthodox tradition reference list.
-- See docs/03-data-model.md. Arabic names are pending community review.

CREATE EXTENSION IF NOT EXISTS citext;

CREATE TABLE traditions (
    id          uuid PRIMARY KEY,
    code        text        NOT NULL UNIQUE CHECK (code ~ '^[A-Z_]+$'),
    names       jsonb       NOT NULL CHECK (names ? 'en'),
    position    smallint    NOT NULL UNIQUE,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

INSERT INTO traditions (id, code, names, position) VALUES
  ('0193f000-0000-7000-8000-000000000001', 'COPTIC',
   '{"en": "Coptic Orthodox Church", "ar": "الكنيسة القبطية الأرثوذكسية"}', 1),
  ('0193f000-0000-7000-8000-000000000002', 'SYRIAC',
   '{"en": "Syriac Orthodox Church", "ar": "الكنيسة السريانية الأرثوذكسية"}', 2),
  ('0193f000-0000-7000-8000-000000000003', 'ARMENIAN',
   '{"en": "Armenian Apostolic Church", "ar": "الكنيسة الأرمنية الرسولية"}', 3),
  ('0193f000-0000-7000-8000-000000000004', 'ETHIOPIAN',
   '{"en": "Ethiopian Orthodox Tewahedo Church", "ar": "الكنيسة الإثيوبية الأرثوذكسية التوحيدية"}', 4),
  ('0193f000-0000-7000-8000-000000000005', 'ERITREAN',
   '{"en": "Eritrean Orthodox Tewahedo Church", "ar": "الكنيسة الإريترية الأرثوذكسية التوحيدية"}', 5),
  ('0193f000-0000-7000-8000-000000000006', 'MALANKARA',
   '{"en": "Malankara Orthodox Syrian Church", "ar": "كنيسة ملنكارا السريانية الأرثوذكسية"}', 6);
