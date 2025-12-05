-- Database Schema for Diniyatun Birthday Website
-- Run this script in PHPMyAdmin or MySQL Workbench

CREATE DATABASE IF NOT EXISTS diniyatun_birthday;
USE diniyatun_birthday;

-- Gallery table for storing photo information
CREATE TABLE gallery (
    id VARCHAR(36) PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    url VARCHAR(500) NOT NULL,
    alt VARCHAR(255),
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Memories table for storing photo memories with captions
CREATE TABLE memories (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(500) NOT NULL,
    date_taken DATE,
    location VARCHAR(255),
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Letters table for storing love letters/messages
CREATE TABLE letters (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(100),
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Songs table for storing music information
CREATE TABLE songs (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    artist VARCHAR(255) NOT NULL,
    album VARCHAR(255),
    cover_url VARCHAR(500),
    spotify_track_id VARCHAR(255),
    spotify_url VARCHAR(500),
    duration INT NOT NULL DEFAULT 0,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample data (optional - you can add real content through the admin panel)
INSERT INTO letters (id, title, content, category) VALUES
('sample-1', 'Happy Birthday, Diniyatun!', 'Dear Diniyatun,\n\nHappy 20th Birthday! Today marks another beautiful year of your amazing life. You are the love of my life, my best friend, and my everything.\n\nEvery moment with you is a treasure. Your smile lights up my world, your laughter is my favorite sound, and your love makes every day magical.\n\nHere''s to many more years of adventures, love, and happiness together!\n\nForever yours,\n❤️', 'birthday'),
('sample-2', 'Our First Meeting', 'I still remember the day we first met. It was one of those perfect moments that changed everything. Your eyes sparkled, your smile was contagious, and I knew right then that you were someone special.\n\nFrom that first conversation to now, every day with you has been a blessing. You make me want to be a better person every single day.\n\nThank you for coming into my life and making it so much brighter.\n\nLove always,\n❤️', 'memories'),
('sample-3', 'My Promise to You', 'Diniyatun, as you turn 20, I want to promise you:\n\n- To always be there for you through good times and bad\n- To support your dreams and help you achieve them\n- To love you more with each passing day\n- To make you laugh when you''re sad\n- To hold you tight and never let go\n- To create beautiful memories together\n- To be your rock, your partner, your everything\n\nYou are my world, my love, my forever.\n\nHappy Birthday!\n\nWith all my love,\n❤️', 'promises');

-- Create indexes for better performance
CREATE INDEX idx_gallery_sort_order ON gallery(sort_order);
CREATE INDEX idx_gallery_created_at ON gallery(created_at);

CREATE INDEX idx_letters_sort_order ON letters(sort_order);
CREATE INDEX idx_letters_is_active ON letters(is_active);
CREATE INDEX idx_letters_created_at ON letters(created_at);
