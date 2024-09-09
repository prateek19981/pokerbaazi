import { getRoot, IAnyStateTreeNode, IStateTreeNode } from 'mobx-state-tree'
import { RootStoreModel } from '../root-store/root-store'

export type RootViewsType = {
  rootStore: IAnyStateTreeNode
}
/**
 * Adds a rootStore property to the node for a convenient
 * and strongly typed way for stores to access other stores.
 */
export const withRootStore = (self: IStateTreeNode): { views: RootViewsType } => ({
  views: {
    /**
     * The root store.
     */
    get rootStore(): IStateTreeNode {
      return getRoot<typeof RootStoreModel>(self)
    }
  }
})
