-- ============================================================================
-- CUPT Multi-Destination Mobility Portal (Production MySQL/MariaDB Schema)
-- Ready to import into phpMyAdmin / MySQL Server
-- ============================================================================

CREATE TABLE IF NOT EXISTS `users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'student',
  `university_abbr` VARCHAR(32) NULL,
  `passport_no` VARCHAR(64) NULL,
  `email_verified_at` TIMESTAMP NULL DEFAULT NULL,
  `password` VARCHAR(255) NOT NULL,
  `remember_token` VARCHAR(100) NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sessions` (
  `id` VARCHAR(255) NOT NULL,
  `user_id` BIGINT UNSIGNED NULL,
  `ip_address` VARCHAR(45) NULL,
  `user_agent` TEXT NULL,
  `payload` LONGTEXT NOT NULL,
  `last_activity` INT NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `programs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code` VARCHAR(64) NOT NULL,
  `title` VARCHAR(500) NOT NULL,
  `theme` VARCHAR(120) NOT NULL,
  `university_abbr` VARCHAR(64) NOT NULL,
  `region` VARCHAR(64) NOT NULL,
  `degree_level` VARCHAR(120) NULL,
  `capacity` VARCHAR(64) NULL,
  `duration` VARCHAR(120) NULL,
  `cost` VARCHAR(255) NULL,
  `credit_transfer` TINYINT(1) NOT NULL DEFAULT 0,
  `confirm_status` VARCHAR(50) NOT NULL DEFAULT 'Confirmed',
  `still_open` VARCHAR(20) NOT NULL DEFAULT 'Yes',
  `app_open_date` DATE NULL,
  `app_close_date` DATE NULL,
  `program_start_date` DATE NULL,
  `program_end_date` DATE NULL,
  `required_documents` TEXT NULL,
  `description` TEXT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `applications` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NOT NULL,
  `program_code` VARCHAR(64) NOT NULL,
  `status` VARCHAR(40) NOT NULL DEFAULT 'Applied',
  `co_host_ready` TINYINT(1) NOT NULL DEFAULT 0,
  `host_note` TEXT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
