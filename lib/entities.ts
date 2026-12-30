import type { Post } from "./posts"

// Curated medical/physiological entity list covering Solu's article topics.
// Used to populate Article JSON-LD "mentions" so AI search systems can
// resolve which named entities each article actually covers, per 2026 GEO
// "entity authorization" guidance (see .claude/seo-learnings.json).
const ENTITY_PATTERNS: { name: string; pattern: RegExp }[] = [
  { name: "Cortisol", pattern: /\bcortisol\b/i },
  { name: "Progesterone", pattern: /\bprogesterone\b/i },
  // Specific conditions sit before their parent hormone so a title match on
  // the condition becomes the article's primary "about" entity.
  { name: "Oestrogen Dominance", pattern: /\b(o|e)estrogen dominance\b/i },
  { name: "Low Oestrogen", pattern: /\blow (o|e)estrogen\b/i },
  { name: "Oestrogen", pattern: /\b(o|e)estrogen\b/i },
  { name: "Testosterone", pattern: /\btestosterone\b/i },
  { name: "Luteal Phase", pattern: /\bluteal phase\b/i },
  { name: "Follicular Phase", pattern: /\bfollicular phase\b/i },
  { name: "Ovulatory Phase", pattern: /\bovulatory phase\b/i },
  { name: "Menstrual Phase", pattern: /\bmenstrual phase\b/i },
  { name: "Ovulation", pattern: /\bovulation\b/i },
  { name: "Menstrual Cycle", pattern: /\bmenstrual cycle\b/i },
  { name: "Perimenopause", pattern: /\bperimenopause\b/i },
  { name: "Menopause", pattern: /\bmenopause\b/i },
  { name: "Hormone Replacement Therapy", pattern: /\bhormone replacement therapy\b|\bHRT\b/i },
  { name: "Fertility", pattern: /\bfertility\b/i },
  { name: "Libido", pattern: /\blibido\b/i },
  { name: "Premenstrual Syndrome", pattern: /\bpremenstrual syndrome\b|\bPMS\b/i },
  { name: "PCOS", pattern: /\bPCOS\b|\bpolycystic ovary syndrome\b/i },
  { name: "Hormonal Imbalance", pattern: /\bhormonal imbalance\b/i },
  { name: "Thyroid", pattern: /\bthyroid\b/i },
  { name: "Insulin", pattern: /\binsulin\b/i },
  { name: "Melatonin", pattern: /\bmelatonin\b/i },
  { name: "Sleep Quality", pattern: /\bsleep quality\b/i },
  { name: "Creatine", pattern: /\bcreatine\b/i },
  { name: "Strength Training", pattern: /\bstrength training\b/i },
  { name: "Muscle Growth", pattern: /\bmuscle growth\b/i },
  { name: "Cycle Syncing", pattern: /\bcycle syncing\b/i },
  { name: "Brain Fog", pattern: /\bbrain fog\b/i },
  { name: "HPA Axis", pattern: /\bHPA axis\b|\bhypothalamic-pituitary-adrenal axis\b/i },
  { name: "Free Sugars", pattern: /\bfree sugars?\b/i },
  { name: "Cardiovascular Health", pattern: /\bcardiovascular (health|disease|system)\b|\bheart health\b/i },
  { name: "Vitamins", pattern: /\bvitamins\b|\bmultivitamins?\b/i },
  { name: "Seed Cycling", pattern: /\bseed cycling\b/i },
  { name: "Premenstrual Fatigue", pattern: /\bpremenstrual (fatigue|tiredness)\b|\btired before (my|your|a) period\b/i },
  { name: "Premenstrual Anxiety", pattern: /\bpremenstrual anxiety\b|\banxious before (my|your|a) period\b/i },
  { name: "Sugar Cravings", pattern: /\bsugar cravings?\b|\bcrave sugar\b/i },
  { name: "Period Tracking App", pattern: /\bperiod track(ing|er) apps?\b/i },
  { name: "Women's Health Apps", pattern: /\b(health|fitness|ob-?gyn) apps?\b|\bhealth tracker\b|\bapp for (menstrual health|hormonal imbalance)\b|\bFlo alternatives\b/i },
  { name: "Hormone Tracking", pattern: /\btrack(ing)? (your )?hormones\b/i },
  { name: "Hormone Balance", pattern: /\bbalance hormones\b|\bhormone balance\b|\bhormones are off\b/i },
  { name: "Women's Fitness", pattern: /\bfemale-focused fitness\b|\bwomen's fitness\b/i },
  { name: "Exercise", pattern: /\bexercise\b|\bworking out\b|\bworkouts?\b/i },
  { name: "Fertile Window", pattern: /\bfertile\b|\bfertile window\b/i },
  { name: "Conception", pattern: /\bget pregnant\b|\bconception\b|\bconceive\b/i },
  { name: "Dietary Sugar", pattern: /\bsugar\b/i },
  { name: "Sleep Duration", pattern: /\bhow much sleep\b|\bsleep duration\b|\bhours of sleep\b/i },
  { name: "Mastalgia", pattern: /\bmastalgia\b|\bbreast (pain|tenderness)\b|\bbreasts hurt\b/i },
  { name: "Exercise Timing", pattern: /\btime of day to (work out|exercise)\b|\bexercise timing\b/i },
  { name: "Dysmenorrhoea", pattern: /\bdysmenorrh(o)?ea\b|\bperiod pain\b|\bmenstrual cramps\b/i },
  { name: "Dubai Fitness Challenge", pattern: /\bDubai Fitness Challenge\b/i },
  { name: "Anti-Müllerian Hormone", pattern: /\bAMH\b|\banti-m(u|ü)llerian hormone\b/i },
  { name: "Distance Running", pattern: /\b(5|10)K\b|\bdistance running\b/i },
  { name: "Exercise in the Heat", pattern: /\bin the heat\b|\bheat(stroke| stroke| exhaustion| illness)\b/i },
  { name: "Endometriosis", pattern: /\bendometriosis\b/i },
  { name: "Pre-Workout Nutrition", pattern: /\b(eat|eating|food) before a (morning )?workout\b|\bpre-workout (snack|meal|nutrition)\b|\bfasted (training|exercise)\b/i },
  { name: "Hydration", pattern: /\bhydration\b|\bhow much water\b|\bsweat rate\b/i },
  { name: "Post-Period Energy", pattern: /\bmore energy (the week )?after (my|your|a) period\b/i },
  { name: "Iron", pattern: /\biron\b/i },
  { name: "Mittelschmerz", pattern: /\bmittelschmerz\b|\bovulation pain\b|\bpain when (I|you) ovulate\b/i },
  { name: "Premenstrual Acne", pattern: /\bpremenstrual acne\b|\bbreak out before (my|your|a) period\b/i },
  { name: "Pilates", pattern: /\bpilates\b/i },
  { name: "Period Diarrhoea", pattern: /\bdiarrh(o)?ea (on|during) (my|your|a) period\b|\bperiod diarrh(o)?ea\b/i },
  { name: "Hypothalamic Amenorrhoea", pattern: /\bhypothalamic amenorrh(o)?ea\b|\bexercising too much\b/i },
  { name: "Period Cramps", pattern: /\bperiod cramps\b/i },
  { name: "Menstrual Migraine", pattern: /\bmenstrual migraines?\b|\bheadaches? before (my|your|a) period\b/i },
  { name: "Premenstrual Bloating", pattern: /\bpremenstrual bloating\b|\bbloated before (my|your|a) period\b/i },
  { name: "Delayed Onset Muscle Soreness", pattern: /\bmuscle soreness\b|\bDOMS\b|\bdelayed onset muscle soreness\b/i },
  { name: "Mental Health", pattern: /\bmental health\b/i },
  { name: "Heart Disease", pattern: /\bheart disease\b/i },
  { name: "Menstrual Clots", pattern: /\bblood clots on (my|your|a) period\b|\bperiod clots\b|\bmenstrual clots\b/i },
  { name: "Premenstrual Body Temperature", pattern: /\bhotter before (my|your|a) period\b|\bluteal (phase )?body temperature\b/i },
  { name: "Yoga", pattern: /\byoga\b/i },
  { name: "Melasma", pattern: /\bmelasma\b/i },
  { name: "Breast Self-Examination", pattern: /\bbreast (self-)?checks?\b|\bbreast self-exam(ination)?\b|\bcheck your breasts\b/i },
  { name: "Period Nausea", pattern: /\bsick on (my|your|a) period\b|\bperiod nausea\b|\bnausea (on|during) (my|your|a) period\b/i },
  { name: "Anovulation", pattern: /\banovulat(ion|ory)\b|\bwithout ovulating\b/i },
  { name: "Perimenstrual Asthma", pattern: /\bperimenstrual asthma\b|\basthma (worse )?before (my|your|a) period\b/i },
  { name: "Breathwork", pattern: /\bbreathwork\b|\bbreathing exercises?\b/i },
  { name: "Swimming", pattern: /\bswim(ming)?\b/i },
  { name: "Exercise Adherence", pattern: /\bkeep exercising\b|\bexercise (habits?|adherence)\b/i },
  { name: "Dietary Protein", pattern: /\bprotein\b/i },
  { name: "Vitamin D", pattern: /\bvitamin D\b/i },
  { name: "Menstrual Blood Loss", pattern: /\bmenstrual blood loss\b|\bblood do (I|you) lose\b/i },
  { name: "Resting Metabolic Rate", pattern: /\bresting metabolic rate\b|\bburn more calories\b/i },
  { name: "Meditation", pattern: /\bmeditation\b|\bmindfulness\b/i },
  { name: "Knee Health", pattern: /\bknee (pain|health|osteoarthritis)\b|\bfor your knees\b/i },
  { name: "Vaginal Laser Therapy", pattern: /\bvaginal lasers?\b|\bvaginal laser therapy\b/i },
  { name: "Cervical Screening", pattern: /\bpap (smears?|tests?)\b|\bcervical screening\b/i },
  { name: "Gut Microbiome", pattern: /\bgut (health|microbiome|microbiota|bacteria)\b/i },
  { name: "Period Dizziness", pattern: /\bdizzy (on|during) (my|your|a) period\b|\bperiod dizziness\b/i },
  { name: "Premenstrual Irritability", pattern: /\bpremenstrual (anger|irritability)\b|\bangry before (my|your|a) period\b/i },
  { name: "Cold Water Immersion", pattern: /\bice baths?\b|\bcold[- ]water immersion\b|\bcold plung(e|es|ing)\b/i },
  { name: "Hiking", pattern: /\bhik(e|es|ing)\b/i },
  { name: "Gynaecologist Consultation", pattern: /\bsee a gyna?ecologist\b|\bgyna?ecologist (visit|consultation|appointment)s?\b/i },
  { name: "GLP-1 Medicines", pattern: /\bGLP-1\b|\bweight loss injections?\b|\bsemaglutide\b|\btirzepatide\b/i },
  { name: "Period Fatigue", pattern: /\btired (on|during) (my|your|a) period\b|\bperiod (fatigue|tiredness)\b/i },
  { name: "Multiple Ovulation", pattern: /\bovulate twice\b|\b(multiple|double) ovulation\b|\bhyperovulation\b/i },
  { name: "Premenstrual Constipation", pattern: /\bconstipat(ed|ion) before (my|your|a) period\b|\bpremenstrual constipation\b/i },
  { name: "Journaling", pattern: /\bjournal(l)?ing\b|\bexpressive writing\b/i },
]

const MIN_ENTITIES = 2
const MAX_ENTITIES = 4

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ")
}

export function getArticleEntities(post: Post): { "@type": "DefinedTerm"; name: string }[] {
  const haystack = `${post.title} ${post.excerpt} ${stripHtml(post.content)}`
  const matched = ENTITY_PATTERNS.filter((entity) => entity.pattern.test(haystack))
  if (matched.length < MIN_ENTITIES) return []
  // Title-matched entities first so the first result is the article's primary topic.
  const inTitle = matched.filter((entity) => entity.pattern.test(post.title))
  const ordered = [...inTitle, ...matched.filter((entity) => !inTitle.includes(entity))]
  return ordered.slice(0, MAX_ENTITIES).map(({ name }) => ({ "@type": "DefinedTerm", name }))
}
