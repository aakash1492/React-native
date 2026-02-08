import { Client, Account, Avatars } from "react-native-appwrite";

export const client = new Client()
    .setProject("695ea15800023e99bf27")
    .setEndpoint("https://sgp.cloud.appwrite.io/v1");

export const account = new Account(client);
export const avatars = new Avatars(client);