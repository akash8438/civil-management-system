const mongoose = require('mongoose');
const User = require('./backend/models/userModel');
const dotenv = require('dotenv');

dotenv.config({ path: './backend/.env' });

const debugUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB');

        const user = await User.findOne({ email: 'akash@gmail.com' }); // Assuming email from typical seed or just searching by name if needed
        if (user) {
            console.log('User found:', user.name);
            console.log('Role:', user.role);
            console.log('Role type:', typeof user.role);
            console.log('Role length:', user.role.length);
        } else {
            // Search by name if email not found
            const userByName = await User.findOne({ name: { $regex: 'akash', $options: 'i' } });
            if (userByName) {
                console.log('User found by name:', userByName.name);
                console.log('Role:', userByName.role);
                console.log('Role type:', typeof userByName.role);
                console.log('Role length:', userByName.role.length);
            } else {
                console.log('User akash not found');
            }
        }
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

debugUser();
