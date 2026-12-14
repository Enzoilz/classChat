import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const MongoURI = process.env.MONGO_URI;

        if (!MongoURI) {
            throw new Error('MongoURI is not defined');
        };

        await mongoose.connect(MongoURI);

        console.log('Connection success')
    } catch (error) {
        console.error(`MongoDB Connection failed : ${error}`);
        process.exit(1);
    };
};

export default connectDB;