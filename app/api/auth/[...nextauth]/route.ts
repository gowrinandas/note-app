import { connectDB } from "@/lib/db"
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import users from '@/models/userModel'
import bcrypt from "bcryptjs"

export const { handlers: { GET, POST } } = NextAuth({
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' }
            },
            async authorize(credentials){
                if (!credentials || typeof credentials.email !== "string" || typeof credentials.password !== "string") {
                    return null;
                }

                await connectDB()
                const user = await users.findOne({ email: credentials.email})
                if (!user) {
                    return null;
                }
                const isMatch = await bcrypt.compare(credentials.password, user.password)
                if (!isMatch){
                    return null;
                }
                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email
                }
            }
        })
    ],
    pages:{
        signIn:'/Login'
    },
    session:{
        strategy:'jwt'
    },
    secret:process.env.Next_Secret
})