CREATE DATABASE feedback_system;

USE feedback_system;

-- Feedback Templates
CREATE TABLE feedback_templates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

-- Template Questions
CREATE TABLE template_questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  template_id INT,
  question TEXT,
  FOREIGN KEY (template_id) REFERENCES feedback_templates(id)
);

-- Feedback Sessions
CREATE TABLE feedback_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  batch_id VARCHAR(50),
  template_id INT,
  start_date DATETIME,
  end_date DATETIME,
  is_closed BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (template_id) REFERENCES feedback_templates(id)
);

-- Feedback Responses
CREATE TABLE feedback_responses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_id INT,
  student_id VARCHAR(50),
  comments TEXT,
  FOREIGN KEY (session_id) REFERENCES feedback_sessions(id)
);

-- Ratings per Question
CREATE TABLE response_ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  response_id INT,
  question TEXT,
  rating ENUM('Excellent', 'Good', 'Satisfactory', 'Poor'),
  FOREIGN KEY (response_id) REFERENCES feedback_responses(id)
);
