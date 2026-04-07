const { MongoClient } = require('mongodb');
const { createClient } = require('redis');

async function main() {
  const mongo = await MongoClient.connect('mongodb://localhost:27017');
  const db = mongo.db('ieeevisTweets');
  const redis = createClient();
  await redis.connect();

  const tweets = await db.collection('tweet').find({}).toArray();
  for (const t of tweets) {
    await redis.sAdd('screen_names', t.user.screen_name);
  }
  const count = await redis.sCard('screen_names');
  console.log(`There are ${count} distinct users`);

  await redis.quit();
  await mongo.close();
}

main();
