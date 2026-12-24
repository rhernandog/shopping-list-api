-- Up Migration
CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT uuidv7(),
  -- Always saved in lowercase by the app, so UNIQUE also catches the same email with different capitals.
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Down Migration
DROP TABLE users;
