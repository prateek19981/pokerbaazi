import { Logger } from '@services'

export const retryAction = async <T>(action: () => Promise<T>, retries: number = 2, delay: number = 100): Promise<T | null> => {
  let result: T | null = null

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      result = await action()
      Logger?.log?.(`retryActionOnNoData attempt-${attempt} result=>`, result)
      if (result) return result
    } catch (error) {
      Logger?.error?.(`retryActionOnNoData attempt-${attempt} failed with error`, error)
    } finally {
      if (!result && attempt < retries && delay) {
        await new Promise((resolve) => setTimeout(resolve, delay))
      }
    }
  }
  return null
}