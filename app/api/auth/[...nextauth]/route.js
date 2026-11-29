import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";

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
    }
  }
}
})

export { handler as GET, handler as POST }