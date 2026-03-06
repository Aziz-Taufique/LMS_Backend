import mongoose from "mongoose"
import serverConfig from "../config/server.config.ts";

export const connectDB = async () => {
    try {
        if (serverConfig.NODE_ENV === "development") {
            await mongoose.connect(serverConfig.MONGO_URL)
            console.log(`MongoDB connected in ${serverConfig.NODE_ENV} environment.`);
        } else {
            await mongoose.connect('some other db url')
            console.log(`MongoDB connected in ${serverConfig.NODE_ENV} environment.`);
        }
    } catch (error: any) {
        console.error('Connection failed:', error.message);
        process.exit(1);
    }
};
