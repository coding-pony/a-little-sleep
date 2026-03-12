export const sleepLogApiContract = {
  records: {
    list: "GET /records",
    create: "POST /records",
    update: "PATCH /records/:id",
    remove: "DELETE /records/:id",
  },
  leaderboard: {
    list: "GET /leaderboards/daily",
    like: "POST /leaderboards/:userId/likes",
  },
  settings: {
    read: "GET /me/settings",
    save: "PUT /me/settings",
  },
  analytics: {
    chartUsage: "POST /analytics/chart-usage",
  },
};
