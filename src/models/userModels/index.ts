import mongoose, { Schema, Document, Model } from "mongoose";
import bcrypt from "bcrypt"

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: "student" | "admin" | "instructor";
}

const userSchema: Schema<IUser> = new Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minLength: [5, "Name can't be less then then 5 characteres"],
            maxLength: [50, "Name must me lesser or equal to 50 characters"]
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            trim: true,
            lowercase: true
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Passowrd must be greater or equalan then 6 characters"],
            select: false
        },

        role: {
            type: String,
            enum: {
                values: ["student", "admin", "instructor"],
                message: "Please select a valid role."
            },
            default: "student"
        },

    },

    {
        timestamps: true
    }
);

userSchema.pre<IUser>("save", async function () {
    try {

        if (!this.isModified("password")) return;

        this.password = await bcrypt.hash(this.password, 12);

    } catch (error) {
        throw error;
    }
});

const User: Model<IUser> = mongoose.model<IUser>("User", userSchema);
export default User;