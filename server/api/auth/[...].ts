import { NuxtAuthHandler } from '#auth';
import GithubProvider from 'next-auth/providers/github';
import { useRuntimeConfig } from '#imports';

const runtimeConfig = useRuntimeConfig();

export default NuxtAuthHandler({
  secret: runtimeConfig.nuxtSecret,
  providers: [
    // @ts-expect-error You need to use .default here for it to work during SSR. May be fixed via Vite at some point
    GithubProvider.default({
      clientId: runtimeConfig.githubClientId,
      clientSecret: runtimeConfig.githubClientSecret,
    }),
  ],
});