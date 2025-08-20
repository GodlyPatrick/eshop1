import mongoose from 'mongoose';
const connectDB = async () => {
    
    try {        
        const dbUrl = process.env.MONGODB_URL || 'mongodb://localhost:27017/mydatabase';
        await mongoose.connect(dbUrl, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1); // Exit the process with failure
    }
};

export default connectDB;