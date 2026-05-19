-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Jul 15, 2025 at 10:15 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `showpno`
--

-- --------------------------------------------------------

--
-- Table structure for table `AboutUs`
--

CREATE TABLE `AboutUs` (
  `UniqueID` int(11) NOT NULL,
  `Title` varchar(100) NOT NULL,
  `Description` text DEFAULT NULL,
  `Images` text DEFAULT NULL,
  PRIMARY KEY (`UniqueID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dummy data for AboutUs
INSERT INTO `AboutUs` (`UniqueID`, `Title`, `Description`, `Images`) VALUES
(1, 'Who We Are', 'We are a charity organization helping people in need.', '/uploads/about-us/about1.jpg'),
(2, 'Our Mission', 'To make the world a better place for everyone.', '/uploads/about-us/about2.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `Advisor`
--

CREATE TABLE `Advisor` (
  `UniqueID` int(11) NOT NULL,
  `Title` varchar(100) NOT NULL,
  `Description` text DEFAULT NULL,
  `Image` text DEFAULT NULL,
  PRIMARY KEY (`UniqueID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dummy data for Advisor
INSERT INTO `Advisor` (`UniqueID`, `Title`, `Description`, `Image`) VALUES
(1, 'Dr. John Doe', 'Senior Advisor with 20 years of experience.', '/uploads/advisors/johndoe.jpg'),
(2, 'Ms. Jane Smith', 'Expert in social work and community development.', '/uploads/advisors/janesmith.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `Campaign`
--

CREATE TABLE `Campaign` (
  `UniqueID` int(11) NOT NULL,
  `Title` varchar(100) DEFAULT NULL,
  `Description` text DEFAULT NULL,
  `Images` text DEFAULT NULL,
  PRIMARY KEY (`UniqueID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dummy data for Campaign
INSERT INTO `Campaign` (`UniqueID`, `Title`, `Description`, `Images`) VALUES
(1, 'Winter Clothes Drive', 'Collecting warm clothes for the needy.', '/uploads/campaigns/winter.jpg'),
(2, 'Food for All', 'Providing food to underprivileged families.', '/uploads/campaigns/food.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `Categories`
--

CREATE TABLE `Categories` (
  `UniqueID` int(11) NOT NULL,
  `NoOfCategory` int(11) DEFAULT NULL,
  `Title` varchar(100) DEFAULT NULL,
  `Description` text DEFAULT NULL,
  PRIMARY KEY (`UniqueID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dummy data for Categories
INSERT INTO `Categories` (`UniqueID`, `NoOfCategory`, `Title`, `Description`) VALUES
(1, 5, 'Health', 'Health related campaigns and support.'),
(2, 3, 'Education', 'Educational support and scholarships.');

-- --------------------------------------------------------

--
-- Table structure for table `Emergency`
--

CREATE TABLE `Emergency` (
  `UniqueID` int(11) NOT NULL,
  `Title` varchar(100) NOT NULL,
  `Location` varchar(255) DEFAULT NULL,
  `PhoneNumbers` varchar(100) DEFAULT NULL,
  `Type` enum('Police','Ambulance','Fire Service') NOT NULL,
  PRIMARY KEY (`UniqueID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Emergency`
--

INSERT INTO `Emergency` (`UniqueID`, `Title`, `Location`, `PhoneNumbers`, `Type`) VALUES
(1, 'National Emergency Service', 'Nationwide', '999', 'Ambulance'),
(2, 'Seba Ambulance Service', 'Rajshahi', '01786433932', 'Ambulance'),
(3, 'Barind Medical College Hospital Ambulance', 'Chandrima, Rajshahi', '+8801772564445', 'Ambulance'),
(4, 'Ambulance BD 24', 'Rajshahi', '999', 'Ambulance'),
(5, 'Fast People\'s Care', 'Nationwide including Rajshahi', '999', 'Ambulance'),
(6, 'M ICU Ambulance Service', 'Nationwide including Rajshahi', '+8801716-269038', 'Ambulance'),
(7, 'Bangladesh Helicopter Service (Air Ambulance)', 'Dhaka-based, serves Rajshahi', '+8801742265327', 'Ambulance'),
(8, 'Boalia Model Thana', 'Boalia Division', '01320061499', 'Police'),
(9, 'Rajpara Thana', 'Boalia Division', '01320061527', 'Police'),
(10, 'Chandrima Thana', 'Boalia Division', '01320061555', 'Police'),
(11, 'Motihar Thana', 'Motihar Division', '01320061623', 'Police'),
(12, 'Katakhali Thana', 'Motihar Division', '01320061651', 'Police'),
(13, 'Belpukur Thana', 'Motihar Division', '01320061679', 'Police'),
(14, 'Kashiadanga Thana', 'Kasiadanga Division', '01320061889', 'Police'),
(15, 'Karnahar Thana', 'Kasiadanga Division', '01320061939', 'Police'),
(16, 'Damkura Thana', 'Kasiadanga Division', '01320061911', 'Police'),
(17, 'Shah Makhdum Thana', 'Shah Makhdum Division', '01320061753', 'Police'),
(18, 'Airport Thana', 'Shah Makhdum Division', '01320061781', 'Police'),
(19, 'Paba Thana', 'Shah Makhdum Division', '01320061809', 'Police'),
(20, 'Rajshahi Control Room & Station', 'Rajshahi District', '02588-854293, 01730-336655, 01901-022227', 'Fire Service'),
(21, 'Rajshahi North Fire Station', 'Rajshahi District', '02588-860062, 01901-022231', 'Fire Service'),
(22, 'Rajshahi University Fire Station', 'Rajshahi District', '01901-022229', 'Fire Service'),
(23, 'Godagari Fire Station', 'Godagari', '02478-56033, 01901022241', 'Fire Service'),
(24, 'Tanor Fire Station', 'Tanor', '02478-51045, 01901022251', 'Fire Service'),
(25, 'Puthia Fire Station', 'Puthia', '02588-868623, 01901022249', 'Fire Service'),
(26, 'Charghat Fire Station', 'Charghat', '01901022237', 'Fire Service'),
(27, 'Bagmara Fire Station', 'Bagmara', '01901022235', 'Fire Service'),
(28, 'Nowahata Fire Station', 'Nowahata', '0247-800211, 01901-022247', 'Fire Service'),
(29, 'Durgapur Fire Station', 'Durgapur', '0722-456101, 01901022239', 'Fire Service'),
(30, 'Bagha Fire Station', 'Bagha', '01901022253', 'Fire Service'),
(31, 'Mohanpur Fire Station', 'Mohanpur', '01901022245', 'Fire Service');

-- More dummy data for Emergency
INSERT INTO `Emergency` (`UniqueID`, `Title`, `Location`, `PhoneNumbers`, `Type`) VALUES
(32, 'Test Police Station', 'Test City', '0123456789', 'Police'),
(33, 'Test Ambulance', 'Test City', '0987654321', 'Ambulance');

-- --------------------------------------------------------

--
-- Table structure for table `SaveChildren`
--

CREATE TABLE `SaveChildren` (
  `UniqueID` int(11) NOT NULL,
  `Mail` varchar(100) NOT NULL,
  `Password` varchar(255) NOT NULL,
  PRIMARY KEY (`UniqueID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `SaveChildren`
--

INSERT INTO `SaveChildren` (`UniqueID`, `Mail`, `Password`) VALUES
(1, 'test@gmail.com', 'test');

-- More dummy data for SaveChildren
INSERT INTO `SaveChildren` (`UniqueID`, `Mail`, `Password`) VALUES
(2, 'dummy1@mail.com', 'pass1'),
(3, 'dummy2@mail.com', 'pass2');

-- --------------------------------------------------------

--
-- Table structure for table `Users`
--

CREATE TABLE `Users` (
  `UniqueID` int(11) NOT NULL,
  `Name` varchar(100) NOT NULL,
  `PhoneNumber` varchar(20) NOT NULL,
  `Email` varchar(100) DEFAULT NULL,
  `Password` varchar(255) DEFAULT NULL,
  `Gender` enum('Male','Female','Other') DEFAULT NULL,
  `Location` varchar(255) DEFAULT NULL,
  `TeacherOrStudentID` varchar(100) DEFAULT NULL,
  `BloodDonor` tinyint(1) DEFAULT 0,
  `Volunteer` tinyint(1) DEFAULT 0,
  `Image` text DEFAULT NULL,
  `Role` enum('User','Admin') NOT NULL DEFAULT 'User',
  PRIMARY KEY (`UniqueID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Users`
--

INSERT INTO `Users` (`UniqueID`, `Name`, `PhoneNumber`, `Email`, `Password`, `Gender`, `Location`, `TeacherOrStudentID`, `BloodDonor`, `Volunteer`, `Image`, `Role`) VALUES
(1, 'Default Admin User', '01000000000', 'admin@example.com', '$2b$10$ZCrIO3qoiYUKf8dIWsW1wOBpqDuCAY3Ft4BoN/vR9cctccVJ5T57O', 'Other', NULL, NULL, 0, 0, NULL, 'Admin');

-- More dummy data for Users
INSERT INTO `Users` (`UniqueID`, `Name`, `PhoneNumber`, `Email`, `Password`, `Gender`, `Location`, `TeacherOrStudentID`, `BloodDonor`, `Volunteer`, `Image`, `Role`) VALUES
(2, 'Test User', '01900000000', 'testuser@example.com', 'testpass', 'Male', 'Test City', 'TST123', 1, 1, '/uploads/profile-pics/testuser.jpg', 'User'),
(3, 'Jane Admin', '01800000000', 'janeadmin@example.com', 'adminpass', 'Female', 'Admin City', 'ADM456', 0, 0, '/uploads/profile-pics/janeadmin.jpg', 'Admin');

--
-- Indexes for dumped tables
--

--
-- AUTO_INCREMENT for table `AboutUs`
--
ALTER TABLE `AboutUs`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `Advisor`
--
ALTER TABLE `Advisor`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `Campaign`
--
ALTER TABLE `Campaign`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `Categories`
--
ALTER TABLE `Categories`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `Emergency`
--
ALTER TABLE `Emergency`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `SaveChildren`
--
ALTER TABLE `SaveChildren`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `Users`
--
ALTER TABLE `Users`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
