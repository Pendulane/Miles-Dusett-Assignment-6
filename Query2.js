const { MongoClient } = require('mongodb');
const { createClient } = require('redis');

async function main() {
  const mongo = await MongoClient.connect('mongodb://localhost:27017');
  const db = mongo.db('ieeevisTweets');
  const redis = createClient();
  await redis.connect();

  await redis.set('favoritesSum', 0);
  const tweets = await db.collection('tweet').find({}).toArray();
  for (const t of tweets) {
    await redis.incrBy('favoritesSum', t.favorite_count || 0);
  }
  const total = await redis.get('favoritesSum');
  console.log(`Total number of favorites: ${total}`);

  await redis.quit();
  await mongo.close();
}

main();
