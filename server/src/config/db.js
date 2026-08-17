const mongoose = require('mongoose');

/**
 * MongoDB Connection & Search Indexing Initialization Helper for Startup Lens
 */
const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/startup_lens';
    
    const conn = await mongoose.connect(connStr, {
      autoIndex: true, // Automatically build indexes defined in schemas
    });

    console.log(`[Database] MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);

    // Register Indexing Strategies for Rapid Ecosystem Search
    await initDatabaseIndexes(conn);

  } catch (error) {
    console.error(`[Database Error] MongoDB connection failure: ${error.message}`);
    process.exit(1);
  }
};

/**
 * Ensures indexes are created for high-performance text search & multi-filter queries
 */
const initDatabaseIndexes = async (conn) => {
  try {
    const db = conn.connection.db;

    // 1. User/Builder Indexes (Text search + Location/LensScore Compound)
    const usersCollection = db.collection('users');
    await usersCollection.createIndex(
      { name: 'text', headline: 'text', bio: 'text', skills: 'text' },
      { name: 'builder_text_search', weights: { name: 10, headline: 5, skills: 3, bio: 1 } }
    );
    await usersCollection.createIndex({ 'location.country': 1, stage: 1, lensScore: -1 });
    await usersCollection.createIndex({ username: 1 }, { unique: true });

    // 2. Startup Indexes (Text search + Stage/Industry Compound)
    const startupsCollection = db.collection('startups');
    await startupsCollection.createIndex(
      { name: 'text', tagline: 'text', description: 'text', industry: 'text' },
      { name: 'startup_text_search', weights: { name: 10, tagline: 5, industry: 3, description: 1 } }
    );
    await startupsCollection.createIndex({ stage: 1, 'location.country': 1, upvotesCount: -1 });
    await startupsCollection.createIndex({ slug: 1 }, { unique: true });

    // 3. Timeline Entries Indexes (Builder journey chronological lookup)
    const timelineCollection = db.collection('timelineentries');
    await timelineCollection.createIndex({ builderId: 1, date: -1 });
    await timelineCollection.createIndex({ category: 1, reactionsCount: -1 });

    // 4. Articles / Stories Indexes
    const storiesCollection = db.collection('stories');
    await storiesCollection.createIndex(
      { title: 'text', subtitle: 'text', tags: 'text' },
      { name: 'story_text_search', weights: { title: 10, tags: 5, subtitle: 2 } }
    );
    await storiesCollection.createIndex({ category: 1, publishedAt: -1 });

    console.log('[Database] Mongoose search & compound indexes successfully initialized.');
  } catch (err) {
    console.warn(`[Database Indexing Warning] Index creation notice: ${err.message}`);
  }
};

module.exports = { connectDB };
