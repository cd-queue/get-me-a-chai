import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import User from "@/models/User";
import Payment from "@/models/Payment";

const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],


  callbacks: {
  async signIn({ user, account, profile, email, credentials }) {
    if(account.provider == "github") {
      // Connect to the database
      const client = await mongoos.connect()

      // Check if the user is already in the database
      const currentUser = User.findOne({email: email})
    }
  }
}
})

export { handler as GET, handler as POST }