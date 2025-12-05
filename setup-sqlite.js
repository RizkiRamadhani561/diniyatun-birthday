// SQLite Database Setup Script for Diniyatun Birthday Website
// Run this with: node setup-sqlite.js

const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'apps', 'backend', 'database.sqlite');

function setupSQLite() {
  console.log('🚀 Setting up SQLite database...');

  // Create database directory if it doesn't exist
  const dbDir = path.dirname(dbPath);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  // Connect to SQLite database
  const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('❌ Error opening database:', err.message);
      return;
    }
    console.log('✅ Connected to SQLite database');
  });

  // Enable foreign keys
  db.run('PRAGMA foreign_keys = ON');

  // Create tables
  const tables = [
    `CREATE TABLE IF NOT EXISTS gallery (
      id VARCHAR(36) PRIMARY KEY,
      filename VARCHAR(255) NOT NULL,
      url VARCHAR(500) NOT NULL,
      alt VARCHAR(255),
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,

    `CREATE TABLE IF NOT EXISTS memories (
      id VARCHAR(36) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      image_url VARCHAR(500) NOT NULL,
      date_taken DATE,
      location VARCHAR(255),
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,

    `CREATE TABLE IF NOT EXISTS letters (
      id VARCHAR(36) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      content TEXT NOT NULL,
      category VARCHAR(100),
      sort_order INTEGER DEFAULT 0,
      is_active BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,

    `CREATE TABLE IF NOT EXISTS songs (
      id VARCHAR(36) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      artist VARCHAR(255) NOT NULL,
      album VARCHAR(255),
      cover_url VARCHAR(500),
      spotify_track_id VARCHAR(255),
      spotify_url VARCHAR(500),
      duration INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`
  ];

  let completed = 0;
  const total = tables.length;

  tables.forEach((sql, index) => {
    db.run(sql, (err) => {
      if (err) {
        console.error(`❌ Error creating table ${index + 1}:`, err.message);
      } else {
        console.log(`✅ Created table ${index + 1}/${total}`);
      }

      completed++;
      if (completed === total) {
        insertSampleData();
      }
    });
  });

  function insertSampleData() {
    console.log('📝 Inserting sample data...');

    const sampleData = [
      {
        table: 'letters',
        data: [
          ['sample-1', 'Happy Birthday, Diniyatun!', 'Dear Diniyatun,\n\nHappy 20th Birthday! Today marks another beautiful year of your amazing life. You are the love of my life, my best friend, and my everything.\n\nEvery moment with you is a treasure. Your smile lights up my world, your laughter is my favorite sound, and your love makes every day magical.\n\nHere\'s to many more years of adventures, love, and happiness together!\n\nForever yours,\n❤️', 'birthday'],
          ['sample-2', 'Our First Meeting', 'I still remember the day we first met. It was one of those perfect moments that changed everything. Your eyes sparkled, your smile was contagious, and I knew right then that you were someone special.\n\nFrom that first conversation to now, every day with you has been a blessing. You make me want to be a better person every single day.\n\nThank you for coming into my life and making it so much brighter.\n\nLove always,\n❤️', 'memories'],
          ['sample-3', 'My Promise to You', 'Diniyatun, as you turn 20, I want to promise you:\n\n- To always be there for you through good times and bad\n- To support your dreams and help you achieve them\n- To love you more with each passing day\n- To make you laugh when you\'re sad\n- To hold you tight and never let go\n- To create beautiful memories together\n- To be your rock, your partner, your everything\n\nYou are my world, my love, my forever.\n\nHappy Birthday!\n\nWith all my love,\n❤️', 'promises']
        ]
      },
      {
        table: 'songs',
        data: [
          ['1', 'Perfect', 'Ed Sheeran', '÷ (Divide)', 'https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96', '0tgVpDi06FyKpA1z0VMD4v', 'https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v', 263],
          ['2', 'Cantik', 'Kahitna', 'Kahitna', 'https://i.scdn.co/image/ab67616d0000b273d4f4f4f4f4f4f4f4f4f4f4f4', '4uLU6hMCjMI75M1A2tKUQC', 'https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC', 245],
          ['3', 'All of Me', 'John Legend', 'Love in the Future', 'https://i.scdn.co/image/ab67616d0000b273c1bfa2b8e7f1a6a0e6c4e5e4', '3n3Ppam7vgaVa1iaRUc9LP', 'https://open.spotify.com/track/3n3Ppam7vgaVa1iaRUc9LP', 269]
        ]
      }
    ];

    let dataCompleted = 0;
    const dataTotal = sampleData.length;

    sampleData.forEach(({ table, data }) => {
      const placeholders = data[0].map(() => '?').join(', ');
      const sql = `INSERT OR IGNORE INTO ${table} VALUES (${placeholders})`;

      // Insert each row
      let rowCompleted = 0;
      const rowTotal = data.length;

      data.forEach((row) => {
        db.run(sql, row, function(err) {
          if (err) {
            console.error(`❌ Error inserting into ${table}:`, err.message);
          }

          rowCompleted++;
          if (rowCompleted === rowTotal) {
            console.log(`✅ Inserted sample data into ${table}`);
            dataCompleted++;
            if (dataCompleted === dataTotal) {
              finishSetup();
            }
          }
        });
      });
    });
  }

  function finishSetup() {
    db.close((err) => {
      if (err) {
        console.error('❌ Error closing database:', err.message);
      } else {
        console.log('✅ Database setup complete!');
        console.log('');
        console.log('📋 Next steps:');
        console.log('1. Start the backend: cd apps/backend && pnpm start:dev');
        console.log('2. Start the frontend: cd apps/frontend && pnpm dev');
        console.log('3. Visit http://localhost:3000 to see your website!');
        console.log('4. Admin panel: http://localhost:3000/admin (admin/password)');
        console.log('');
        console.log('💾 Your data will persist forever with SQLite!');
      }
    });
  }
}

setupSQLite();
