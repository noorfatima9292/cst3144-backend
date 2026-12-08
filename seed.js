
require('dotenv').config();

const { MongoClient } = require('mongodb');

const client = new MongoClient(process.env.MONGODB_URI);

const lessons = [
    { topic: 'Mathematics', location: 'Dubai', price: 50, space: 5, teacher: { firstName: 'Ahmed', lastName: 'Ali' } },
    { topic: 'English', location: 'Sharjah', price: 40, space: 5, teacher: { firstName: 'Sara', lastName: 'Khan' } },
    { topic: 'Science', location: 'Dubai', price: 55, space: 5, teacher: { firstName: 'Ahmed', lastName: 'Ali' } },
    { topic: 'Web Development', location: 'Abu Dhabi', price: 90, space: 5, teacher: { firstName: 'Fatima', lastName: 'Noor' } },
    { topic: 'Programming', location: 'Dubai', price: 85, space: 5, teacher: { firstName: 'Omar', lastName: 'Hassan' } },
    { topic: 'Database Design', location: 'Sharjah', price: 70, space: 5, teacher: { firstName: 'Fatima', lastName: 'Noor' } },
    { topic: 'Networking', location: 'Ajman', price: 65, space: 5, teacher: { firstName: 'Omar', lastName: 'Hassan' } },
    { topic: 'Cybersecurity', location: 'Abu Dhabi', price: 95, space: 5, teacher: { firstName: 'Sara', lastName: 'Khan' } },
    { topic: 'Artificial Intelligence', location: 'Dubai', price: 100, space: 5, teacher: { firstName: 'Fatima', lastName: 'Noor' } },
    { topic: 'Data Science', location: 'Sharjah', price: 90, space: 5, teacher: { firstName: 'Omar', lastName: 'Hassan' } }
];

const teachers = [
    { firstName: 'Ahmed', lastName: 'Ali' },
    { firstName: 'Sara', lastName: 'Khan' },
    { firstName: 'Fatima', lastName: 'Noor' },
    { firstName: 'Omar', lastName: 'Hassan' }
];

async function seedLessons() {
    try {
        await client.connect();

        const db = client.db(process.env.DB_NAME);
        const collection = db.collection('lesson');
        const teacherCollection = db.collection('teacher');

        for (const teacher of teachers) {
            await teacherCollection.updateOne(
                {
                    firstName: teacher.firstName,
                    lastName: teacher.lastName
                },
                {
                    $setOnInsert: teacher
                },
                { upsert: true }
            );
        }

        for (const lesson of lessons) {
            const teacher = await teacherCollection.findOne({
                firstName: lesson.teacher.firstName,
                lastName: lesson.teacher.lastName
            });

            await collection.updateOne(
                { topic: lesson.topic },
                {
                    $set: { teacherIds: [teacher._id] },
                    $unset: { teacher: '' }
                }
            );
        }

        console.log('Teachers and lesson links updated successfully!');
    } catch (error) {
        console.error('Error updating teachers and lessons:', error);
    } finally {
        await client.close();
    }
}

seedLessons();