import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/database"
import { authConfig } from "./auth.config"

export const {
  auth,
  signIn,
  signOut,
  handlers,
} = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID ?? process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET ?? process.env.GITHUB_CLIENT_SECRET,
      authorization: {
        params: {
          scope: "read:user user:email repo",
        },
      },
    }),
  ],
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  events: {
    async signIn({ user, account, profile }) {
      // Update user's last active time and GitHub info
      if (user.id && account?.provider === 'github' && profile) {
        await prisma.user.update({
          where: { id: user.id },
          data: {
            lastActiveAt: new Date(),
            githubId: typeof profile.id === 'string' ? parseInt(profile.id) : (profile.id as number | null) || 0,
            githubLogin: profile.login as string,
          }
        })
      }
    },
  },
}) 