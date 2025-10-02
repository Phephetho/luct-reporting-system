-- Add missing columns to reports table
ALTER TABLE reports 
ADD COLUMN faculty_name VARCHAR(255) AFTER class_id,
ADD COLUMN course_name VARCHAR(255) AFTER week_of_reporting,
ADD COLUMN course_code VARCHAR(50) AFTER course_name,
ADD COLUMN lecturer_name VARCHAR(255) AFTER course_code,
ADD COLUMN total_students INT AFTER actual_students_present,
ADD COLUMN venue VARCHAR(255) AFTER total_students;

-- Update existing reports with sample data (if any)
UPDATE reports SET 
    faculty_name = 'Faculty of Information Communication Technology',
    course_name = (SELECT course_name FROM courses WHERE id = 1),
    course_code = (SELECT course_code FROM courses WHERE id = 1),
    lecturer_name = (SELECT name FROM users WHERE id = created_by),
    total_students = (SELECT total_students FROM classes WHERE id = class_id),
    venue = 'ICT Lab 1'
WHERE faculty_name IS NULL;