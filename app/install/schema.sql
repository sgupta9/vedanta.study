-- Sopānam — schema (MySQL / MariaDB, utf8mb4)

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(120) DEFAULT NULL,
  full_name VARCHAR(100) DEFAULT NULL,
  reminder_time VARCHAR(10) DEFAULT '21:00',
  default_pers_view VARCHAR(30) DEFAULT 'v_donut',
  pass_hash VARCHAR(255) NOT NULL,
  quest_start_date DATE NOT NULL,
  email_verified TINYINT(1) NOT NULL DEFAULT 0,
  verify_token CHAR(64) DEFAULT NULL,
  verify_token_expires DATETIME DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS activity_logs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  action VARCHAR(64) NOT NULL,
  details TEXT NULL,
  ip_address VARCHAR(45) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user_act (user_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One row per calendar day. `data` holds the full form JSON; numeric columns
-- are derived on save for fast dashboards. Latest save overwrites (merge).
CREATE TABLE IF NOT EXISTS daily_entries (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  entry_date DATE NOT NULL,
  data JSON NOT NULL,
  sleep_pct TINYINT UNSIGNED DEFAULT 0,
  study_minutes SMALLINT UNSIGNED DEFAULT 0,
  reflection_pct TINYINT UNSIGNED DEFAULT 0,
  mind_pct TINYINT UNSIGNED DEFAULT 0,
  intellect_pct TINYINT UNSIGNED DEFAULT 0,
  shift_pct TINYINT UNSIGNED DEFAULT 0,
  overall_pct TINYINT UNSIGNED DEFAULT 0,
  svadharma_pct TINYINT UNSIGNED DEFAULT 0,
  kama_pct TINYINT UNSIGNED DEFAULT 0,
  avoidance_pct TINYINT UNSIGNED DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_user_date (user_id, entry_date),
  CONSTRAINT fk_entry_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Monthly personality chart: Gita XVIII sevenfold, each rated as a
-- Sattvik/Rajasik/Tamasik split (summing to 10) rather than a single score.
-- Guna proportions (g_sattva/g_rajas/g_tamas) are DERIVED server-side from
-- param_scores, not entered directly: sum each guna's 7 sub-scores, divide
-- by 7, multiply by 10 -- giving three percentages that sum to ~100.
CREATE TABLE IF NOT EXISTS personality_charts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  chart_date DATE NOT NULL,
  param_scores JSON NOT NULL,
  g_sattva TINYINT UNSIGNED DEFAULT 34,
  g_rajas TINYINT UNSIGNED DEFAULT 33,
  g_tamas TINYINT UNSIGNED DEFAULT 33,
  note TEXT,
  UNIQUE KEY uniq_user_chart (user_id, chart_date),
  CONSTRAINT fk_chart_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Ladder of Fall incidents (BG 2.62-63): dhyana->sanga->kama->krodha->
-- sammoha->smriti-vibhrama->buddhi-nasha->pranashyati. depth 0-7, recovery in minutes.
CREATE TABLE IF NOT EXISTS ladder_incidents (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  entry_date DATE NOT NULL,
  trigger_tag VARCHAR(80),
  situation TEXT,
  depth TINYINT UNSIGNED DEFAULT 0,
  recovery_minutes SMALLINT UNSIGNED DEFAULT NULL,
  clinging_to VARCHAR(120),
  tapa_traya ENUM('adhyatmika','adhibhautika','adhidaivika') DEFAULT NULL,
  resolution TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_ladder_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Puruṣārtha allocation (quarterly/6-monthly self-rating)
CREATE TABLE IF NOT EXISTS purushartha_ratings (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  rating_date DATE NOT NULL,
  dharma_pct TINYINT UNSIGNED DEFAULT 25,
  artha_pct TINYINT UNSIGNED DEFAULT 25,
  kama_pct TINYINT UNSIGNED DEFAULT 25,
  moksha_pct TINYINT UNSIGNED DEFAULT 25,
  UNIQUE KEY uniq_user_rating (user_id, rating_date),
  CONSTRAINT fk_purushartha_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sadhana Catushtaya / Shat-sampatti (quarterly, 9 items 0-10)
CREATE TABLE IF NOT EXISTS catushtaya_ratings (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  rating_date DATE NOT NULL,
  viveka TINYINT UNSIGNED DEFAULT 0,
  vairagya TINYINT UNSIGNED DEFAULT 0,
  shama TINYINT UNSIGNED DEFAULT 0,
  dama TINYINT UNSIGNED DEFAULT 0,
  uparati TINYINT UNSIGNED DEFAULT 0,
  titiksha TINYINT UNSIGNED DEFAULT 0,
  shraddha TINYINT UNSIGNED DEFAULT 0,
  samadhana TINYINT UNSIGNED DEFAULT 0,
  mumukshutva TINYINT UNSIGNED DEFAULT 0,
  UNIQUE KEY uniq_user_catushtaya (user_id, rating_date),
  CONSTRAINT fk_catushtaya_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Half-yearly Qualities instrument: an 8-item subset of the 35 Bhakta / 20
-- Jnani qualities, chosen automatically by the seeker's current level
-- (Bhakta = relational qualities for Sadhaka-Viveki; Jnani = discriminative
-- qualities for Vairagi-Jnani). scores is a flat {key: 0-10} JSON object.
CREATE TABLE IF NOT EXISTS quality_ratings (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  rating_date DATE NOT NULL,
  subset ENUM('bhakta','jnani') NOT NULL,
  scores JSON NOT NULL,
  UNIQUE KEY uniq_user_quality (user_id, rating_date),
  CONSTRAINT fk_quality_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Per-user dashboard tile visibility (customize which parameters show)
CREATE TABLE IF NOT EXISTS user_prefs (
  user_id INT UNSIGNED NOT NULL PRIMARY KEY,
  visible_params JSON NOT NULL,
  CONSTRAINT fk_prefs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Thought for the day — sequential curriculum, ordinal 1..366 (Day 1 = basics,
-- Day 366 = Brahman). Each user's Day 1 is their own quest_start_date.
CREATE TABLE IF NOT EXISTS thoughts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ordinal SMALLINT UNSIGNED NOT NULL UNIQUE,
  month TINYINT UNSIGNED NOT NULL,
  day TINYINT UNSIGNED NOT NULL,
  theme VARCHAR(120),
  main_category VARCHAR(160),
  sub_category VARCHAR(160),
  topic VARCHAR(200),
  thought TEXT NOT NULL,
  reference VARCHAR(255),
  video_url VARCHAR(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Reasoning / clarity knowledge base (from GD data): Q&A tagged by concept
CREATE TABLE IF NOT EXISTS reasoning_concepts (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  description TEXT,
  sort_order SMALLINT UNSIGNED DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS reasoning_qa (
  id VARCHAR(20) PRIMARY KEY,
  concept_id VARCHAR(40),
  question TEXT NOT NULL,
  answer MEDIUMTEXT NOT NULL,
  tags JSON,
  reference VARCHAR(255),
  sources JSON,
  CONSTRAINT fk_qa_concept FOREIGN KEY (concept_id) REFERENCES reasoning_concepts(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Log of reasoning sessions (agitation / clarity walk-throughs), feeds the
-- vasana ledger review without the seeker doing extra data entry.
CREATE TABLE IF NOT EXISTS reasoning_sessions (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  session_date DATE NOT NULL,
  concept_id VARCHAR(40),
  situation TEXT,
  qa_ids JSON,
  conclusion TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_session_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Annual Ch. XVI inventory: ten trait-pairs, each a single 0-10 scale from
-- the demoniac pole (0) to the divine pole (10) — simpler than tracking
-- both poles separately, and honest about it being one spectrum per trait.
CREATE TABLE IF NOT EXISTS divine_demoniac_ratings (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  rating_date DATE NOT NULL,
  scores JSON NOT NULL,
  UNIQUE KEY uniq_user_dd (user_id, rating_date),
  CONSTRAINT fk_dd_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Post-Year-1: open-ended practice milestones (1yr, 2yr..., curriculum
-- cycles completed), separate from the capped 6-level system so recognition
-- keeps growing for as long as someone keeps showing up.
CREATE TABLE IF NOT EXISTS practice_milestones (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  milestone_key VARCHAR(40) NOT NULL,
  earned_date DATE NOT NULL,
  UNIQUE KEY uniq_user_milestone (user_id, milestone_key),
  CONSTRAINT fk_milestone_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
