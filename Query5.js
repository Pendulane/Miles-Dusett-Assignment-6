const { MongoClient } = require('mongodb');
const { createClient } = require('redis');

async function main() {
  const mongo = await MongoClient.connect('mongodb://localhost:27017');
  const db = mongo.db('ieeevisTweets');
  const redis = createClient();
  await redis.connect();

  const tweets = await db.collection('tweet').find({}).toArray();
  for (const t of tweets) {
    const tweetId = t.id_str || t._id.toString();
    // Add tweet id to the user's list
    await redis.rPush(`tweets:${t.user.screen_name}`, tweetId);
    // Store tweet info as a hash
    await redis.hSet(`tweet:${tweetId}`, {
      user_name: t.user.name || t.user.screen_name || '',
      screen_name: t.user.screen_name || '',
      text: t.text || '',
      created_at: t.created_at || '',
      retweet_count: String(t.retweet_count || 0),
      favorite_count: String(t.favorite_count || 0)
    });
  }

  // Demo: print tweets for one user
  const members = await redis.sMembers('screen_names');
  if (members.length > 0) {
    const sampleUser = members[0];
    const tweetIds = await redis.lRange(`tweets:${sampleUser}`, 0, -1);
    console.log(`Tweets for ${sampleUser}:`);
    for (const id of tweetIds) {
      const tweet = await redis.hGetAll(`tweet:${id}`);
      console.log(tweet);
    }
  }

  await redis.quit();
  await mongo.close();
}

main();
