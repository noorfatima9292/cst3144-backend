
require('dotenv').config();

const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const path = require('path');
const fs = require('fs');

// Log every incoming request
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use(express.json());

// Serve lesson images
app.use('/images', (req, res) => {
    const imagePath = path.join(__dirname, 'public', 'images', path.basename(req.path));

    fs.stat(imagePath, (error, stats) => {
        if (error || !stats.isFile()) {
            return res.status(404).send('Image not found');
        }

        res.sendFile(imagePath);
    });
});

// Allow frontend requests
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    next();
});

const client = new MongoClient(process.env.MONGODB_URI);

let db;

app.get('/', (req, res) => {
    res.send('Backend server is running!');
});

// Search lessons across all attributes
app.get('/lessons/search', async (req, res) => {
    try {
        const searchText = String(req.query.q || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        if (!searchText) {
            return res.json([]);
        }

        const lessons = await db.collection('lesson').find({
            $or: [
                { topic: { $regex: searchText, $options: 'i' } },
                { location: { $regex: searchText, $options: 'i' } },
                {
                    $expr: {
                        $regexMatch: {
                            input: { $toString: '$price' },
                            regex: searchText,
                            options: 'i'
                        }
                    }
                },
                {
                    $expr: {
                        $regexMatch: {
                            input: { $toString: '$space' },
                            regex: searchText,
                            options: 'i'
                        }
                    }
                }
            ]
        }).toArray();

        res.json(lessons);

    } catch (error) {
        console.error('Error searching lessons:', error);
        res.status(500).json({ message: 'Error searching lessons' });
    }
});


// Get all teachers
app.get('/teachers', async (req, res) => {
    try {
        const teachers = await db.collection('teacher')
            .find()
            .toArray();

        res.json(teachers);

    } catch (error) {
        console.error('Error retrieving teachers:', error);
        res.status(500).json({ message: 'Error retrieving teachers' });
    }
});

// Get lessons by teacher
app.get('/lessons/teacher/:name', async (req, res) => {
    try {
        const teacherName = req.params.name.trim().split(' ');

        const teachers = await db.collection('teacher').find({
            firstName: { $regex: teacherName[0], $options: 'i' },
            ...(teacherName[1] ? {
                lastName: { $regex: teacherName.slice(1).join(' '), $options: 'i' }
            } : {})
        }).toArray();

        const teacherIds = teachers.map(teacher => teacher._id);

        const lessons = await db.collection('lesson').find({
            teacherIds: { $in: teacherIds }
        }).toArray();

        res.json(lessons);

    } catch (error) {
        console.error('Error filtering lessons by teacher:', error);
        res.status(500).json({ message: 'Error filtering lessons' });
    }
});

// Get enrolment count for a lesson
app.get('/enrolment/:lessonid', async (req, res) => {
    try {
        const lessonId = req.params.lessonid;

        if (!ObjectId.isValid(lessonId)) {
            return res.status(400).json({ message: 'Invalid lesson ID' });
        }

        const orders = await db.collection('order').find({
            'lessons.lessonId': new ObjectId(lessonId)
        }).toArray();

        let totalSpaces = 0;

        orders.forEach(order => {
            order.lessons.forEach(item => {
                if (item.lessonId.toString() === lessonId) {
                    totalSpaces += item.numberOfSpaces;
                }
            });
        });

        res.json({ lessonId: lessonId, enrolment: totalSpaces });

    } catch (error) {
        console.error('Error retrieving enrolment:', error);
        res.status(500).json({ message: 'Error retrieving enrolment' });
    }
});

// Get all lessons
app.get('/lessons', async (req, res) => {
    try {
        const lessons = await db.collection('lesson').find().toArray();
        res.json(lessons);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving lessons' });
    }
});

// Save a customer order

app.post('/orders', async (req, res) => {
    try {
        const {
            name,
            phone,
            email = '',
            specialRequirements = '',
            lessons
        } = req.body;

        const namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)* [A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

        if (
            typeof name !== 'string' ||
            !namePattern.test(name.trim()) ||
            typeof phone !== 'string' ||
            !/^[0-9]{7,15}$/.test(phone.trim()) ||
            typeof email !== 'string' ||
            (email.trim() !== '' &&
                !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) ||
            typeof specialRequirements !== 'string' ||
            specialRequirements.length > 500 ||
            !Array.isArray(lessons) ||
            lessons.length === 0
        ) {
            return res.status(400).json({ message: 'Invalid order details' });
        }

        const orderLessons = [];

        for (const item of lessons) {
            if (
                !item ||
                !ObjectId.isValid(item.lessonId) ||
                !Number.isInteger(item.numberOfSpaces) ||
                item.numberOfSpaces < 1
            ) {
                return res.status(400).json({ message: 'Invalid lesson details' });
            }

            orderLessons.push({
                lessonId: new ObjectId(item.lessonId),
                numberOfSpaces: item.numberOfSpaces
            });
        }

        const result = await db.collection('order').insertOne({
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            specialRequirements: specialRequirements.trim(),
            lessons: orderLessons
        });

        res.status(201).json({
            message: 'Order saved successfully',
            orderId: result.insertedId
        });

    } catch (error) {
        console.error('Error saving order:', error);
        res.status(500).json({ message: 'Error saving order' });
    }
});

 // Update a lesson

app.put('/lessons/:id', async (req, res) => {
    try {
        const lessonId = req.params.id;
        const updates = req.body;

        if (!ObjectId.isValid(lessonId)) {
            return res.status(400).json({ message: 'Invalid lesson ID' });
        }

        if (
            !updates ||
            typeof updates !== 'object' ||
            Array.isArray(updates) ||
            Object.keys(updates).length === 0 ||
            Object.keys(updates).some(key => key === '_id')
        ) {
            return res.status(400).json({ message: 'Invalid update details' });
        }

        if (
            Object.keys(updates).length === 1 &&
            Object.prototype.hasOwnProperty.call(updates, 'spaceChange')
        ) {
            const change = updates.spaceChange;

            if (!Number.isInteger(change) || change === 0) {
                return res.status(400).json({ message: 'Invalid space change' });
            }

            const filter = { _id: new ObjectId(lessonId) };

            if (change < 0) {
                filter.space = { $gte: Math.abs(change) };
            } else {
                filter.space = { $gte: 0 };
            }

            const result = await db.collection('lesson').updateOne(
                filter,
                { $inc: { space: change } }
            );

            if (result.matchedCount === 0) {
                const lesson = await db.collection('lesson').findOne({
                    _id: new ObjectId(lessonId)
                });

                if (!lesson) {
                    return res.status(404).json({ message: 'Lesson not found' });
                }

                return res.status(409).json({
                    message: 'Not enough spaces available for this lesson.'
                });
            }

            return res.json({ message: 'Lesson spaces updated successfully' });
        }

        const result = await db.collection('lesson').updateOne(
            { _id: new ObjectId(lessonId) },
            { $set: updates }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: 'Lesson not found' });
        }

        res.json({ message: 'Lesson updated successfully' });

    } catch (error) {
        console.error('Error updating lesson:', error);
        res.status(500).json({ message: 'Error updating lesson' });
    }
});

async function startServer() {
    try {
        await client.connect();

        db = client.db(process.env.DB_NAME);

        await db.command({ ping: 1 });

        console.log('Connected to MongoDB Atlas successfully!');

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Connection error:', error);
    }
}

startServer();
