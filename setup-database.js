// Database Setup Script for Diniyatun Birthday Website
// Run this with: node setup-database.js

const mysql = require('mysql2/promise');
require('dotenv').config({ path: './apps/backend/.env' });

async function setupDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
  });

  try {
    console.log('🚀 Setting up database...');

    // Create database
    await connection.execute('CREATE DATABASE IF NOT EXISTS diniyatun_birthday');
    await connection.execute('USE diniyatun_birthday');

    console.log('✅ Database created');

    // Create tables
    const schema = `
      -- Gallery table for storing photo information
      CREATE TABLE IF NOT EXISTS gallery (
          id VARCHAR(36) PRIMARY KEY,
          filename VARCHAR(255) NOT NULL,
          url VARCHAR(500) NOT NULL,
          alt VARCHAR(255),
          sort_order INT DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );

      -- Memories table for storing photo memories with captions
      CREATE TABLE IF NOT EXISTS memories (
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
      CREATE TABLE IF NOT EXISTS letters (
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
      CREATE TABLE IF NOT EXISTS songs (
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

      -- Create indexes for better performance
      CREATE INDEX IF NOT EXISTS idx_gallery_sort_order ON gallery(sort_order);
      CREATE INDEX IF NOT EXISTS idx_gallery_created_at ON gallery(created_at);

      CREATE INDEX IF NOT EXISTS idx_letters_sort_order ON letters(sort_order);
      CREATE INDEX IF NOT EXISTS idx_letters_is_active ON letters(is_active);
      CREATE INDEX IF NOT EXISTS idx_letters_created_at ON letters(created_at);

      CREATE INDEX IF NOT EXISTS idx_memories_sort_order ON memories(sort_order);
      CREATE INDEX IF NOT EXISTS idx_memories_created_at ON memories(created_at);

      CREATE INDEX IF NOT EXISTS idx_songs_sort_order ON songs(sort_order);
      CREATE INDEX IF NOT EXISTS idx_songs_created_at ON songs(created_at);
    `;

    await connection.execute(schema);
    console.log('✅ Tables created');

    // Insert sample data
    const sampleData = `
      -- Sample letters
      INSERT IGNORE INTO letters (id, title, content, category) VALUES
      ('sample-1', 'Happy Birthday, Diniyatun!', 'Dear Diniyatun,\n\nHappy 20th Birthday! Today marks another beautiful year of your amazing life. You are the love of my life, my best friend, and my everything.\n\nEvery moment with you is a treasure. Your smile lights up my world, your laughter is my favorite sound, and your love makes every day magical.\n\nHere''s to many more years of adventures, love, and happiness together!\n\nForever yours,\n❤️', 'birthday'),
      ('sample-2', 'Our First Meeting', 'I still remember the day we first met. It was one of those perfect moments that changed everything. Your eyes sparkled, your smile was contagious, and I knew right then that you were someone special.\n\nFrom that first conversation to now, every day with you has been a blessing. You make me want to be a better person every single day.\n\nThank you for coming into my life and making it so much brighter.\n\nLove always,\n❤️', 'memories'),
      ('sample-3', 'My Promise to You', 'Diniyatun, as you turn 20, I want to promise you:\n\n- To always be there for you through good times and bad\n- To support your dreams and help you achieve them\n- To love you more with each passing day\n- To make you laugh when you''re sad\n- To hold you tight and never let go\n- To create beautiful memories together\n- To be your rock, your partner, your everything\n\nYou are my world, my love, my forever.\n\nHappy Birthday!\n\nWith all my love,\n❤️', 'promises');

      -- Sample songs
      INSERT IGNORE INTO songs (id, title, artist, album, cover_url, spotify_track_id, spotify_url, duration) VALUES
      ('1', 'Perfect', 'Ed Sheeran', '÷ (Divide)', 'https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96', '0tgVpDi06FyKpA1z0VMD4v', 'https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v', 263),
      ('2', 'Cantik', 'Kahitna', 'Kahitna', 'https://i.scdn.co/image/ab67616d0000b273d4f4f4f4f4f4f4f4f4f4f4f4', '4uLU6hMCjMI75M1A2tKUQC', 'https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC', 245),
      ('3', 'All of Me', 'John Legend', 'Love in the Future', 'https://i.scdn.co/image/ab67616d0000b273c1bfa2b8e7f1a6a0e6c4e5e4', '3n3Ppam7vgaVa1iaRUc9LP', 'https://open.spotify.com/track/3n3Ppam7vgaVa1iaRUc9LP', 269);
    `;

    await connection.execute(sampleData);
    console.log('✅ Sample data inserted');

    console.log('🎉 Database setup complete!');
    console.log('');
    console.log('📋 Next steps:');
    console.log('1. Start the backend: cd apps/backend && pnpm start:dev');
    console.log('2. Start the frontend: cd apps/frontend && pnpm dev');
    console.log('3. Visit http://localhost:3000 to see your website!');
    console.log('4. Admin panel: http://localhost:3000/admin (admin/password)');

  } catch (error) {
    console.error('❌ Database setup failed:', error);
  } finally {
    await connection.end();
  }
}

setupDatabase();
