-- Show every employee simply as "Employee" (no designations)
UPDATE users SET title = 'Employee', updated_at = now() WHERE role = 'EMPLOYEE';
