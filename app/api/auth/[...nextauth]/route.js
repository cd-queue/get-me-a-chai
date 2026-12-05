import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import User from "@/models/User";
import Payment from "@/models/Payment";
import connectDb from "@/db/connectDb";

const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],

  callbacks: {
  async signIn({ user, account }) {
    if (account?.provider === "github") {

            await connectDb();



      // Get GitHub user's email
      const userEmail = user.email;

      if (!userEmail) {
        return false;
      }

      // Find existing user
      const currentUser = await User.findOne({
        email: userEmail,
      });

      if (!currentUser) {

        // Create new user
        const newUser = new User({
          email: userEmail,
          name: user.name ||
          userEmail.split("@")[0],
          username: userEmail.split("@")[0],
        });

        await newUser.save();

        user.name = newUser.username;

      } else {
        user.name = currentUser.username;
      }
      return true;
    }
  },
  async session({ session, token }) {
      await connectDb();

      if (session.user?.email) {
        const dbUser = await User.findOne({
          email: session.user.email,
        });

        if (dbUser) {
          session.user.name = dbUser.username;
        }
      }

      return session;
    },
  },
});
export { handler as GET, handler as POST }