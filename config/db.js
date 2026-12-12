
const mongoose = require('mongoose');

const connection = async () => {
    try {
        const url = process.env.MONGODBURL;

        console.log("MongoDB URL exists:", !!url);
        console.log("MongoDB URL starts correctly:", 
            url?.startsWith('mongodb://') || 
            url?.startsWith('mongodb+srv://')
        );

        await mongoose.connect(url);
        console.log("DB connected successfully");

    } catch (error) {
        console.log("DB Error:", error.message);
        process.exit(1);
    }
};

module.exports = connection;
