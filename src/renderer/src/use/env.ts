export const useEnv = () => {
  const isDev = () => import.meta.env.DEV

  return { isDev }
}
