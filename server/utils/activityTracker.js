const User = require('../models/User');

const trackActivity = async (userId, activityType, pointsEarned) => {
    try {
        const user = await User.findById(userId);
        if (!user) return;

        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        // Check if there's already an activity today to manage streaks
        const lastActivity = user.activityLog[user.activityLog.length - 1];
        let dailyLimitReached = false;

        if (lastActivity) {
            const lastDate = new Date(lastActivity.date);
            const lastDay = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate());

            const diffTime = Math.abs(today - lastDay);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
                // Consecutive day
                user.codingStreak += 1;
            } else if (diffDays > 1) {
                // Streak broken
                user.codingStreak = 1;
            }
            // If diffDays === 0, it's the same day, streak stays the same
            
            if (user.codingStreak > user.longestStreak) {
                user.longestStreak = user.codingStreak;
            }
        } else {
            // First activity ever
            user.codingStreak = 1;
            user.longestStreak = 1;
        }

        // Add to log
        user.activityLog.push({ date: now, type: activityType });
        user.points += pointsEarned;

        // Badge Logic Simple Example
        if (user.points >= 500 && !user.badges.includes('Elite Developer')) {
            user.badges.push('Elite Developer');
        }
        if (user.codingStreak >= 7 && !user.badges.includes('7 Day Streak')) {
            user.badges.push('7 Day Streak');
        }

        await user.save();
        return user;
    } catch (err) {
        console.error('Error tracking activity:', err);
    }
};

module.exports = { trackActivity };
