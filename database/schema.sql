CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    streak INT
);

CREATE TABLE IF NOT EXISTS mosaic (
    id SERIAL PRIMARY KEY,
    difficulty VARCHAR(20) NOT NULL,
    level_number INTEGER NOT NULL,
    name VARCHAR(100) NOT NULL,
    width INTEGER NOT NULL,
    height INTEGER NOT NULL,
    solution JSONB NOT NULL,
    colour_grid JSONB NOT NULL,
    UNIQUE (difficulty, level_number)
);

CREATE TABLE IF NOT EXISTS completed_mosaic_level (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    puzzle_id INTEGER NOT NULL REFERENCES mosaic(id),
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, puzzle_id)
)