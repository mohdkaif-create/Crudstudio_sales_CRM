-- Correct spelling: Rishab -> Rishabh (name and login email)
UPDATE users SET name = 'Rishabh Raj', updated_at = now() WHERE name = 'Rishab Raj';
UPDATE users SET email = 'rishabh@crudstudio.com', updated_at = now()
 WHERE email = 'rishab@crudstudio.com' AND NOT EXISTS (SELECT 1 FROM users WHERE email = 'rishabh@crudstudio.com');
