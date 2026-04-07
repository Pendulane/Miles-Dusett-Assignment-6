# Assignment 6 - Redis + MongoDB

## Setup
Ensure MongoDB and Redis are running locally.

Load the dataset if not already loaded:
```
mongoimport -h localhost:27017 -d ieeevisTweets -c tweet --file ieeevis2020Tweets.dump
```

Install dependencies:
```
npm install
```

## Execution
- `node Query1.js` - Total tweet count
- `node Query2.js` - Total number of favorites
- `node Query3.js` - Distinct users
- `node Query4.js` - Top 10 users by tweet count
- `node Query5.js` - Tweet lookup structure by user.  ***must have already run Query3 and created screen_names set***

## Dependencies
Node.js, MongoDB, Redis
