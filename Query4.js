const { MongoClient } = require('mongodb');
const { createClient } = require('redis');

async function main() {
  const mongo = await MongoClient.connect('mongodb://localhost:27017');
  const db = mongo.db('ieeevisTweets');
  const redis = createClient();
  await redis.connect();

  const tweets = await db.collection('tweet').find({}).toArray();
  for (const t of tweets) {
    await redis.zIncrBy('leaderboard', 1, t.user.screen_name);
  }
  const top10 = await redis.zRangeWithScores('leaderboard', -10, -1, { REV: false });
  top10.reverse();
  console.log('Top 10 users with most tweets:');
  top10.forEach((entry, i) => {
    console.log(`${i + 1}. ${entry.value}: ${entry.score} tweets`);
  });

  await redis.quit();
  await mongo.close();
}

main();
