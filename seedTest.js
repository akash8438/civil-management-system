const mongoose = require('mongoose');
require('dotenv').config();
const Project = require('./models/projectModel');

const seedOne = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const p = await Project.create({
            name: 'Test Project Alpha',
            location: 'Sector 5, Site A',
            description: 'Automated test project',
            client: 'Demo Client',
            startDate: new Date(),
            status: 'Active'
        });
        console.log('Project Created:', p._id);
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedOne();
