const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Worker = require('./models/workerModel');
const Project = require('./models/projectModel');

dotenv.config();

const cleanData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const project = await Project.findOne({ name: 'muthu building' });
        if (project) {
            const result = await Worker.updateMany(
                { name: 'lokesh', project: { $exists: false } },
                { $set: { project: project._id } }
            );
            console.log(`Updated ${result.modifiedCount} workers.`);
        } else {
            console.log('Project "muthu building" not found.');
        }

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

cleanData();
