const { MongoClient } = require('mongodb');
const { createClient } = require('redis');

async function main() {
  const mongo = await MongoClient.connect('mongodb://localhost:27017');
  const db = mongo.db('ieeevisTweets');
  const redis = createClient();
  await redis.connect();

  await redis.set('tweetCount', 0);
  const tweets = await db.collection('tweet').find({}).toArray();
  for (const t of tweets) {
    await redis.incr('tweetCount');
  }
  const count = await redis.get('tweetCount');
  console.log(`There were ${count} tweets`);

  await redis.quit();
  await mongo.close();
}

main();
