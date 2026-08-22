-- ============================================================
--  Sopānam — security tables
--  Run once in phpMyAdmin against vedamurn_spiritualityapp_v1
-- ============================================================

CREATE TABLE IF NOT EXISTS `rate_limits` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `bucket`     VARCHAR(64)  NOT NULL,
  `ident`      VARCHAR(190) NOT NULL,
  `created_at` DATETIME     NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_bucket_ident_time` (`bucket`, `ident`, `created_at`),
  KEY `idx_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `security_log` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `event`      VARCHAR(64)  NOT NULL,
  `detail`     VARCHAR(500) DEFAULT NULL,
  `ip`         VARCHAR(45)  DEFAULT NULL,
  `ua`         VARCHAR(255) DEFAULT NULL,
  `created_at` DATETIME     NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_event_time` (`event`, `created_at`),
  KEY `idx_ip` (`ip`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Make sure usernames really are unique (register.php relies on it)
-- If this errors with "Duplicate entry", clean duplicates first.
ALTER TABLE `users` ADD UNIQUE KEY `uniq_username` (`username`);

-- ── Password reset tokens ──────────────────────────────────
-- Only a HASH of the token is stored, so a database leak cannot be
-- used to reset anyone's password.
CREATE TABLE IF NOT EXISTS `password_resets` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id`    INT UNSIGNED NOT NULL,
  `token_hash` CHAR(64)     NOT NULL,
  `expires_at` DATETIME     NOT NULL,
  `used_at`    DATETIME     DEFAULT NULL,
  `ip`         VARCHAR(45)  DEFAULT NULL,
  `created_at` DATETIME     NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_token` (`token_hash`),
  KEY `idx_user` (`user_id`),
  KEY `idx_expires` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
