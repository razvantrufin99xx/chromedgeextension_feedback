-- SQL to create feedback table
CREATE TABLE IF NOT EXISTS `feedback` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `url` VARCHAR(2048) DEFAULT NULL,
  `title` VARCHAR(512) DEFAULT NULL,
  `selection_text` TEXT,
  `description` VARCHAR(1024) DEFAULT NULL,
  `tables_json` JSON DEFAULT NULL,
  `feedback_text` TEXT,
  `user_agent` VARCHAR(1024) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
