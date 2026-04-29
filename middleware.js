let numberOfRequestsForUser = {};


// Reset the counts for all users every 1 second
setInterval(() => {
    numberOfRequestsForUser = {};
}, 100000);

function rateLimitMiddleware(req, res, next) {
  const userId = req.header("user-id");

  if (!numberOfRequestsForUser[userId]) {
    numberOfRequestsForUser[userId] = { count: 0 };
  }

  // Increment FIRST
  numberOfRequestsForUser[userId].count += 1;
  
  const userData = numberOfRequestsForUser[userId];
  console.log('Current count for user:', userData.count);

  // Then Check
  if (userData.count > 5) {
    return res.status(404).json({ error: "Too many requests" });
  }

  next();
}

module.exports = {
  rateLimitMiddleware: rateLimitMiddleware,
};
