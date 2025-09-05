CREATE TABLE profile (
    id INTEGER PRIMARY KEY,
    name TEXT,
    email TEXT,
    education TEXT,
    skills TEXT,
    links TEXT
);
CREATE TABLE projects (
    id INTEGER PRIMARY KEY,
    title TEXT,
    description TEXT,
    links TEXT,
    skills TEXT
);
CREATE TABLE works (
    id INTEGER PRIMARY KEY,
    company TEXT,
    role TEXT,
    period TEXT
);
CREATE TABLE skills (
    id INTEGER PRIMARY KEY,
    skill TEXT
);
