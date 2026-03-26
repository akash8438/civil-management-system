const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Worker = require('./models/workerModel');
const Project = require('./models/projectModel');

dotenv.config();

const checkData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const workers = await Worker.find().populate('project', 'name');
        console.log(`Total Workers in DB: ${workers.length}`);
        workers.forEach(w => {
            console.log(`Worker: ${w.name}, ProjectID: ${w.project?._id}, ProjectName: ${w.project?.name}`);
        });

        const projects = await Project.find();
        console.log(`Total Projects in DB: ${projects.length}`);
        projects.forEach(p => {
            console.log(`Project: ${p.name}, ID: ${p._id}`);
        });

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkData();
