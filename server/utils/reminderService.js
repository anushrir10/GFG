const cron = require('node-cron');
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const { sendSMS, sendEmail } = require('./notifService');

const startReminderCron = () => {
    // Run every hour
    cron.schedule('0 * * * *', async () => {
        try {
            console.log('[Cron] Checking for event reminders...');
            const now = new Date();
            const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);
            const in3h = new Date(now.getTime() + 3 * 60 * 60 * 1000);

            // Find events starting in approx 24 hours (within the next hour)
            const events24h = await Event.find({
                date: { $gte: in24h, $lt: new Date(in24h.getTime() + 60 * 60 * 1000) }
            });

            for (const event of events24h) {
                const registrations = await Registration.find({ eventId: event._id }).populate('userId');
                for (const reg of registrations) {
                    await sendEmail({
                        email: reg.userId.email,
                        subject: `Reminder: ${event.title} is starting in 24 hours!`,
                        message: `<h1>Event Reminder</h1><p>Hi ${reg.userId.name}, your event <b>${event.title}</b> starts in 24 hours at ${event.location}. See you there!</p>`
                    });
                }
            }

            // Find events starting in approx 3 hours
            const events3h = await Event.find({
                date: { $gte: in3h, $lt: new Date(in3h.getTime() + 60 * 60 * 1000) }
            });

            for (const event of events3h) {
                const registrations = await Registration.find({ eventId: event._id }).populate('userId');
                for (const reg of registrations) {
                    await sendSMS(reg.phoneNumber, `Hi ${reg.userId.name}! Reminder: ${event.title} starts in 3 hours at ${event.location}. – GFG Hub`);
                }
            }
        } catch (err) {
            console.error('[Cron Error]', err);
        }
    });
};

module.exports = { startReminderCron };
