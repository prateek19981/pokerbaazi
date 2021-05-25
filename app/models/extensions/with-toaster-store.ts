import { getRoot, IStateTreeNode } from 'mobx-state-tree'
import { ToasterStore } from '../toaster'

/**
 * Adds a rootStore property to the node for a convenient
 * and strongly typed way for stores to access other stores.
 */
export const withToasterStore = (self: IStateTreeNode) => ({
  views: {
    /**
     * The root store.
     */
    get toasterStore() {
      return getRoot<typeof ToasterStore>(self)
    },
  },
})
