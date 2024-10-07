import { Environment } from '../environment'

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
    }
  }
})
