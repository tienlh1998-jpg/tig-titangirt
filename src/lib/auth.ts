import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mật khẩu", type: "password" },
      },
      async authorize(credentials) {
        const demoUsers = [
          { id: "1", name: "Demo User", email: "demo@tigtitangirt.vn", password: "demo123" },
        ];
        const user = demoUsers.find(
          (u) => u.email === credentials?.email && u.password === credentials?.password
        );
        if (user) return { id: user.id, name: user.name, email: user.email };
        return null;
      },
    }),
  ],
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user) session.user.id = token.id as string;
      return session;
    },
  },
});
