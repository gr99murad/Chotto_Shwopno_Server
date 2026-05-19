-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Sep 16, 2025 at 12:19 PM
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
  `Images` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `AboutUs`
--

INSERT INTO `AboutUs` (`UniqueID`, `Title`, `Description`, `Images`) VALUES
(1, 'Choto Shopno', 'Choto Shopno is a social help organization dedicated to supporting and uplifting underprivileged children through education, healthcare, and community initiatives.', 'https://cdn.pixabay.com/photo/2016/11/21/06/53/beautiful-natural-image-1844362_1280.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `Advisor`
--

CREATE TABLE `Advisor` (
  `UniqueID` int(11) NOT NULL,
  `AdvisorName` varchar(255) DEFAULT NULL,
  `Designation` varchar(255) DEFAULT NULL,
  `Description` text DEFAULT NULL,
  `Image` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Advisor`
--

INSERT INTO `Advisor` (`UniqueID`, `AdvisorName`, `Designation`, `Description`, `Image`) VALUES
(1, 'Mr. Rahman', 'Chief Advisor', 'Mr. Rahman is an experienced social worker and community leader who provides strategic guidance to the organization.', 'https://cdn.pixabay.com/photo/2016/11/21/06/53/beautiful-natural-image-1844362_1280.jpg'),
(2, 'Ms. Akter', 'Senior Advisor', 'Ms. Akter is a child welfare advocate with extensive experience in educational program development.', 'https://cdn.pixabay.com/photo/2016/11/21/06/53/beautiful-natural-image-1844362_1280.jpg'),
(3, 'Dr. Hasan', 'Healthcare Advisor', 'Dr. Hasan is a humanitarian with a focus on healthcare access for underprivileged communities.', 'https://cdn.pixabay.com/photo/2016/11/21/06/53/beautiful-natural-image-1844362_1280.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `Campaign`
--

CREATE TABLE `Campaign` (
  `UniqueID` int(11) NOT NULL,
  `Title` varchar(100) DEFAULT NULL,
  `Description` text DEFAULT NULL,
  `Images` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Campaign`
--

INSERT INTO `Campaign` (`UniqueID`, `Title`, `Description`, `Images`) VALUES
(1, 'Feed the Future', 'A charity campaign to provide daily nutritious meals to underprivileged children, ensuring their healthy growth and education.', 'https://cdn.pixabay.com/photo/2017/06/20/20/19/children-2428944_1280.jpg'),
(2, 'Warm Winter Drive', 'An initiative to distribute warm clothes and blankets to homeless families during the harsh winter season.', 'https://cdn.pixabay.com/photo/2014/12/15/13/40/winter-569334_1280.jpg'),
(3, 'Education for All', 'A campaign focused on providing free books, stationery, and tuition support to children from low-income families.', 'https://cdn.pixabay.com/photo/2016/11/29/04/17/books-1868068_1280.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `Categories`
--

CREATE TABLE `Categories` (
  `UniqueID` int(11) NOT NULL,
  `NoOfCategory` int(11) DEFAULT NULL,
  `Title` varchar(100) DEFAULT NULL,
  `Description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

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
  `Latitude` decimal(10,8) DEFAULT NULL,
  `Longitude` decimal(11,8) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Emergency`
--

INSERT INTO `Emergency` (`UniqueID`, `Title`, `Location`, `PhoneNumbers`, `Type`, `Latitude`, `Longitude`) VALUES
(1, 'National Emergency Service', 'Nationwide', '999', 'Ambulance', NULL, NULL),
(2, 'Seba Ambulance Service', 'Rajshahi', '01786433932', 'Ambulance', NULL, NULL),
(3, 'Barind Medical College Hospital Ambulance', 'Chandrima, Rajshahi', '+8801772564445', 'Ambulance', NULL, NULL),
(4, 'Ambulance BD 24', 'Rajshahi', '999', 'Ambulance', NULL, NULL),
(5, 'Fast People\'s Care', 'Nationwide including Rajshahi', '999', 'Ambulance', NULL, NULL),
(6, 'M ICU Ambulance Service', 'Nationwide including Rajshahi', '+8801716-269038', 'Ambulance', NULL, NULL),
(7, 'Bangladesh Helicopter Service (Air Ambulance)', 'Dhaka-based, serves Rajshahi', '+8801742265327', 'Ambulance', NULL, NULL),
(8, 'Boalia Model Thana', 'Boalia Division', '01320061499', 'Police', NULL, NULL),
(9, 'Rajpara Thana', 'Boalia Division', '01320061527', 'Police', NULL, NULL),
(10, 'Chandrima Thana', 'Boalia Division', '01320061555', 'Police', NULL, NULL),
(11, 'Motihar Thana', 'Motihar Division', '01320061623', 'Police', NULL, NULL),
(12, 'Katakhali Thana', 'Motihar Division', '01320061651', 'Police', NULL, NULL),
(13, 'Belpukur Thana', 'Motihar Division', '01320061679', 'Police', NULL, NULL),
(14, 'Kashiadanga Thana', 'Kasiadanga Division', '01320061889', 'Police', NULL, NULL),
(15, 'Karnahar Thana', 'Kasiadanga Division', '01320061939', 'Police', NULL, NULL),
(16, 'Damkura Thana', 'Kasiadanga Division', '01320061911', 'Police', NULL, NULL),
(17, 'Shah Makhdum Thana', 'Shah Makhdum Division', '01320061753', 'Police', NULL, NULL),
(18, 'Airport Thana', 'Shah Makhdum Division', '01320061781', 'Police', NULL, NULL),
(19, 'Paba Thana', 'Shah Makhdum Division', '01320061809', 'Police', NULL, NULL),
(20, 'Rajshahi Control Room & Station', 'Rajshahi District', '02588-854293, 01730-336655, 01901-022227', 'Fire Service', NULL, NULL),
(21, 'Rajshahi North Fire Station', 'Rajshahi District', '02588-860062, 01901-022231', 'Fire Service', NULL, NULL),
(22, 'Rajshahi University Fire Station', 'Rajshahi District', '01901-022229', 'Fire Service', NULL, NULL),
(23, 'Godagari Fire Station', 'Godagari', '02478-56033, 01901022241', 'Fire Service', NULL, NULL),
(24, 'Tanor Fire Station', 'Tanor', '02478-51045, 01901022251', 'Fire Service', NULL, NULL),
(25, 'Puthia Fire Station', 'Puthia', '02588-868623, 01901022249', 'Fire Service', NULL, NULL),
(26, 'Charghat Fire Station', 'Charghat', '01901022237', 'Fire Service', NULL, NULL),
(27, 'Bagmara Fire Station', 'Bagmara', '01901022235', 'Fire Service', NULL, NULL),
(28, 'Nowahata Fire Station', 'Nowahata', '0247-800211, 01901-022247', 'Fire Service', NULL, NULL),
(29, 'Durgapur Fire Station', 'Durgapur', '0722-456101, 01901022239', 'Fire Service', NULL, NULL),
(30, 'Bagha Fire Station', 'Bagha', '01901022253', 'Fire Service', NULL, NULL),
(31, 'Mohanpur Fire Station', 'Mohanpur', '01901022245', 'Fire Service', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `Hostels`
--

CREATE TABLE `Hostels` (
  `UniqueID` int(11) NOT NULL,
  `Name` varchar(255) DEFAULT NULL,
  `Type` enum('Girl','Boy','Others') DEFAULT NULL,
  `Area` varchar(255) DEFAULT NULL,
  `Address` varchar(255) DEFAULT NULL,
  `Longitude` varchar(50) DEFAULT NULL,
  `Latitude` varchar(50) DEFAULT NULL,
  `MobileNo` varchar(50) DEFAULT NULL,
  `MonthlyRent` text DEFAULT NULL,
  `RoomType` varchar(100) DEFAULT NULL,
  `MealSystem` text DEFAULT NULL,
  `GetLockTime` varchar(50) DEFAULT NULL,
  `Wifi` varchar(255) DEFAULT NULL,
  `Generator` varchar(255) DEFAULT NULL,
  `Lift` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Hostels`
--

INSERT INTO `Hostels` (`UniqueID`, `Name`, `Type`, `Area`, `Address`, `Longitude`, `Latitude`, `MobileNo`, `MonthlyRent`, `RoomType`, `MealSystem`, `GetLockTime`, `Wifi`, `Generator`, `Lift`) VALUES
(29, 'Ahmed paradise Ladies Hostel', 'Girl', 'Debishingpara, madrashamor', 'Rajshahi', '', '', '1717013180', 'Single sit 3000( mini window), 3500( attached washroom+ mini window), Double sit 2500( large window)', 'Single + Double', 'X', '8:00 PM', 'including sit rent', '', ''),
(30, 'Al Rashid', NULL, 'Malupara hardware potty', 'Rajshahi', '', '', '1711575808', 'Single sit: 2600/=, Double sit: 2000/=', 'Single + Double', 'Available', '12:30 AM', 'Personal', '', ''),
(31, 'Refadon monjil', NULL, 'Koroitola mor, meherchondi', 'Rajshahi', '', '', '1701027806', 'Single: 2100,Double: 1800,Tripple: 1550( with baranda)/ 1500(without baranda)', 'Single + Double+Triple', 'Home delivery / Cooking system available', '9pm', '100', '', ''),
(32, 'Lipi chatrinibash', 'Girl', 'koroitola mor, meherchondi', 'Rajshahi', '', '', NULL, 'single: 2200,Double: 2000,Tripple:1800/1900', 'Single+Double+Triple', 'available / cooking system available', '8pm', 'including sit rent', '', ''),
(33, 'Radiyah Villa', NULL, 'Carukola gate, RU', 'Rajshahi', '', '', '01748-610002', 'Single : 2500,Double :2500', 'Single+Double', 'Home delivery', NULL, 'available', '', ''),
(34, 'Manik chatrabas', 'Boy', 'Rajshahi medical college gate , Shipahipara ,Lokkipur', 'Rajshahi', '', '', '1711042208', 'Single : 3.1k,Double:2.4k', 'Single+Double', 'meal making bill: 180,meal rate :95-105 tk per day', 'Unlimited', '100', '', ''),
(35, 'Jahide', NULL, 'Sadhurmor', 'Rajshahi', '', '', '1311989700', 'Single sit: 2000,Double sit: 1600', 'Single+Double', 'X', '11:30 AM', 'Personal', '', ''),
(36, 'Rajiya Chatrinibash', 'Girl', 'Devisingpara, Northern road', 'Rajshahi', '', '', '1715804259', 'Single 3000,3400,double 2700,2800', 'Single+Double', 'X', NULL, NULL, NULL, ''),
(37, 'Ma chatrinibash', 'Girl', 'Meherchondi, koroitola', 'Rajshahi', '', '', '01314-246558', 'Single sit about 2200 (with window),Double sit about 2000( with window)', 'Single + Double', 'Available', '8:00 PM', 'included in sit rent', '', ''),
(38, 'Hamida Chatrinibash', 'Girl', 'Meherchandi koroitola', 'Rajshahi', '', '', NULL, NULL, NULL, 'meal+ ranna', '9:00pm', '150', '', ''),
(39, 'Chistiya Chatrabas', 'Boy', 'Vodra, Debising Para', 'Rajshahi', '', '', '1727454826', 'Single sit: 2000, Double sit: 1500', 'Single +Double', 'Meal Rate: 60', '12:30 AM', 'Personal', '', ''),
(40, 'Fusion chatrabash', 'Boy', 'Opposite Agrani School, Vodra', 'Rajshahi', '', '', '1335554765', 'single big size : 2500 tk,single small size:2100 tk,Double: 4000 tk', 'Single+Double', 'Mess meal, rate:140', '24 hours open', 'including sit rent', '', ''),
(41, 'Janmahammad home', 'Girl', 'Varsity er pase gas pam er opposite', 'Rajshahi', '', '', '1722016254', 'Single/Double : 3000', 'Single +Double', 'nije ranna', '8:00 PM', '100', '', ''),
(42, 'Abdul kuddus home', 'Girl', 'Varsityr pashe', 'Rajshahi', '', '', '1744670236', 'Single/Double : 3400', 'Single/Double', 'nije ranna', '10:00 PM', '100', '', '');

-- --------------------------------------------------------

--
-- Table structure for table `SaveChildren`
--

CREATE TABLE `SaveChildren` (
  `UniqueID` int(11) NOT NULL,
  `Mail` varchar(100) NOT NULL,
  `Password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `SaveChildren`
--

INSERT INTO `SaveChildren` (`UniqueID`, `Mail`, `Password`) VALUES
(1, 'test@gmail.com', 'test');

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
  `LastBloodDonateDate` date DEFAULT NULL,
  `GoogleID` varchar(255) DEFAULT NULL,
  `FacebookID` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Users`
--

INSERT INTO `Users` (`UniqueID`, `Name`, `PhoneNumber`, `Email`, `Password`, `Gender`, `Location`, `TeacherOrStudentID`, `BloodDonor`, `Volunteer`, `Image`, `Role`, `LastBloodDonateDate`, `GoogleID`, `FacebookID`) VALUES
(1, 'Default Admin User', '01000000000', 'admin@example.com', '$2b$10$ZCrIO3qoiYUKf8dIWsW1wOBpqDuCAY3Ft4BoN/vR9cctccVJ5T57O', 'Other', NULL, NULL, 0, 0, NULL, 'Admin', NULL, NULL, NULL),
(2, 'Rahim Uddin', '01710000001', 'rahim@example.com', 'password123', 'Male', 'Dhaka', 'TCH001', 1, 1, 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png', 'User', '2025-05-12', NULL, NULL),
(3, 'Karima Akter', '01710000002', 'karima@example.com', 'pass456', 'Female', 'Chittagong', 'STD001', 1, 0, 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png', 'User', '2025-02-20', NULL, NULL),
(4, 'Hasan Mahmud', '01710000003', 'hasan@example.com', 'mypassword', 'Male', 'Sylhet', 'TCH002', 0, 1, 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png', 'User', NULL, NULL, NULL),
(5, 'Shirin Sultana', '01710000004', 'shirin@example.com', 'secret789', 'Female', 'Khulna', 'STD002', 1, 1, 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png', 'User', '2024-11-15', NULL, NULL),
(6, 'Bashir Ahmed', '01710000005', 'bashir@example.com', 'pass321', 'Male', 'Rajshahi', 'TCH003', 0, 0, 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png', 'User', NULL, NULL, NULL),
(7, 'Nargis Jahan', '01710000006', 'nargis@example.com', 'hello123', 'Female', 'Barisal', 'STD003', 1, 1, 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png', 'User', '2025-06-05', NULL, NULL),
(8, 'Imran Hossain', '01710000007', 'imran@example.com', 'pass999', 'Male', 'Mymensingh', 'TCH004', 1, 0, 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png', 'User', '2024-12-30', NULL, NULL),
(9, 'Farzana Akter', '01710000008', 'farzana@example.com', 'abc123', 'Female', 'Gazipur', 'STD004', 0, 1, 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png', 'User', NULL, NULL, NULL),
(10, 'Salman Kabir', '01710000009', 'salman@example.com', 'qwerty123', 'Male', 'Comilla', 'TCH005', 1, 1, 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png', 'User', '2025-07-01', NULL, NULL),
(11, 'Mehnaz Rahman', '01710000010', 'mehnaz@example.com', 'passme123', 'Female', 'Narayanganj', 'STD005', 0, 0, 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png', 'User', NULL, NULL, NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `AboutUs`
--
ALTER TABLE `AboutUs`
  ADD PRIMARY KEY (`UniqueID`);

--
-- Indexes for table `Advisor`
--
ALTER TABLE `Advisor`
  ADD PRIMARY KEY (`UniqueID`);

--
-- Indexes for table `Campaign`
--
ALTER TABLE `Campaign`
  ADD PRIMARY KEY (`UniqueID`);

--
-- Indexes for table `Categories`
--
ALTER TABLE `Categories`
  ADD PRIMARY KEY (`UniqueID`);

--
-- Indexes for table `Emergency`
--
ALTER TABLE `Emergency`
  ADD PRIMARY KEY (`UniqueID`);

--
-- Indexes for table `Hostels`
--
ALTER TABLE `Hostels`
  ADD PRIMARY KEY (`UniqueID`);

--
-- Indexes for table `SaveChildren`
--
ALTER TABLE `SaveChildren`
  ADD PRIMARY KEY (`UniqueID`);

--
-- Indexes for table `Users`
--
ALTER TABLE `Users`
  ADD PRIMARY KEY (`UniqueID`),
  ADD UNIQUE KEY `GoogleID` (`GoogleID`),
  ADD UNIQUE KEY `FacebookID` (`FacebookID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `AboutUs`
--
ALTER TABLE `AboutUs`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `Advisor`
--
ALTER TABLE `Advisor`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `Campaign`
--
ALTER TABLE `Campaign`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `Categories`
--
ALTER TABLE `Categories`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Emergency`
--
ALTER TABLE `Emergency`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `Hostels`
--
ALTER TABLE `Hostels`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=43;

--
-- AUTO_INCREMENT for table `SaveChildren`
--
ALTER TABLE `SaveChildren`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `Users`
--
ALTER TABLE `Users`
  MODIFY `UniqueID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
