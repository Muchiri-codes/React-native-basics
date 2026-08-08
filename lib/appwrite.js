import { Client, Account, ID, Avatars } from "react-native-appwrite";

const client = new Client()
.setProject('6a77458100169c6b29a8')
.setPlatform('https://nyc.cloud.appwrite.io/v1')

export const account = new Account(client)
export const avatar = new Avatars (client)