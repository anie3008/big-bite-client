import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { admin } from "better-auth/plugins"
import { getMongoClient, getMongoDb } from "./mongodb";

const client = getMongoClient();
const db = getMongoDb();

export const auth = betterAuth({
  //...
   baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
  trustedOrigins: ["http://localhost:3000"],

  database: mongodbAdapter(db, {
    client,
  }),
   emailAndPassword: { 
    enabled: true, 
  },
  user: {
  additionalFields: {
    role: {
      type: ["customer", "vendor","admin"],
      required: true,
      input: true,
    },
  },
},
socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
    },
      plugins: [
        admin() 
    ],
});