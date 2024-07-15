import { Environment } from '../environment.ts'

/**
 * Adds a environment property to the node for accessing our
 * Environment in strongly typed.
 */
export const withEnvironment = () => ({
  views: {
    /**
     * The environment.
     */
    get env() {
      return Environment
    },
  },
})
