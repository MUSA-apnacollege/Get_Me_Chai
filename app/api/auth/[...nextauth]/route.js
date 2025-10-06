import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import GitHubProvider from 'next-auth/providers/github';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'demo-google-client-id',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'demo-google-client-secret',
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID || 'demo-github-client-id', 
      clientSecret: process.env.GITHUB_CLIENT_SECRET || 'demo-github-client-secret',
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      // For demo purposes, always allow sign in
      if (account.provider === 'google' || account.provider === 'github') {
        try {
          await connectDB();
          
          const existingUser = await User.findOne({ email: user.email });
          
          if (!existingUser) {
            // Create username from email
            const username = user.email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
            
            await User.create({
              email: user.email,
              name: user.name,
              username: username,
              profilePicture: user.image || '',
            });
          }
          
          return true;
        } catch (error) {
          console.error('Error saving user:', error);
          // Still allow sign in even if database fails
          return true;
        }
      }
      return true;
    },
    async session({ session, token }) {
      if (session?.user?.email) {
        try {
          await connectDB();
          const dbUser = await User.findOne({ email: session.user.email });
          if (dbUser) {
            session.user.username = dbUser.username;
            session.user.id = dbUser._id.toString();
          }
        } catch (error) {
          console.error('Error fetching user session:', error);
        }
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET || 'your-secret-key-here',
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };