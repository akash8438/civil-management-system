const mongoose = require('mongoose');
require('dotenv').config();
const Project = require('./models/projectModel');

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const projects = await Project.find({});
        console.log('Total Projects found:', projects.length);
        console.log('Projects:', JSON.stringify(projects, null, 2));
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkDB();
