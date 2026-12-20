-- Public lock: remove old early-access wording from stored bot templates.
-- Not applied by this change. Apply only with explicit owner approval.
UPDATE public.platform_message_templates
SET draft_body = replace(draft_body, 'Join Early Access below', 'Get updates below'),
    published_body = CASE WHEN published_body IS NULL THEN NULL
      ELSE replace(published_body, 'Join Early Access below', 'Get updates below') END
WHERE draft_body LIKE '%Join Early Access below%'
   OR published_body LIKE '%Join Early Access below%';
