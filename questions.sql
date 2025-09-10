-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:8889
-- Generation Time: Sep 10, 2025 at 11:44 AM
-- Server version: 5.7.39
-- PHP Version: 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `laravel_12DB`
--

-- --------------------------------------------------------

--
-- Table structure for table `questions`
--

CREATE TABLE `questions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `question` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` json NOT NULL,
  `answer` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `questions`
--

INSERT INTO `questions` (`id`, `question`, `options`, `answer`, `category`, `created_at`, `updated_at`) VALUES
(1, 'What is React?', '[\"React is a JavaScript library for building user interfaces.\", \"React is a database engine.\", \"React is a programming language.\"]', 'React is a JavaScript library for building user interfaces.', 'Programming', '2025-09-10 01:38:08', '2025-09-10 01:38:08'),
(2, 'npm create vite@latest my-react-app -- --template react', '[\"The type of app to create\", \"A reference to an existing app\", \"The name you want to use for the new app\"]', 'The name you want to use for the new app', 'Programming', '2025-09-10 01:38:08', '2025-09-10 01:38:08'),
(3, 'What command is used to start the React local development server?', '[\"npm start\", \"npm run dev\", \"npm serve\", \"npm build\"]', 'npm run dev', 'Programming', '2025-09-10 01:39:56', '2025-09-10 01:39:56'),
(4, 'To develop and run React code, Node.js is required.', '[\"True\", \"False\"]', 'True', 'Programming', '2025-09-10 01:39:56', '2025-09-10 01:39:56'),
(5, 'Which keyword creates a constant in JavaScript?', '[\"let\", \"var\", \"constant\", \"const\"]', 'const', 'Programming', '2025-09-10 01:41:12', '2025-09-10 01:41:12'),
(6, 'When rendering a list using the JavaScript map() method, what is required for each element rendered?', '[\"key\", \"data\", \"index\", \"id\"]', 'key', 'Programming', '2025-09-10 06:23:47', '2025-09-10 06:23:47');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `questions`
--
ALTER TABLE `questions`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `questions`
--
ALTER TABLE `questions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
