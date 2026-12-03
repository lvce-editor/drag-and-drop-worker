import type { TestApi } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.drag-and-drop-worker-native-directory'

// The native directory fixture depends on file-system handles in drag payloads, which WebKit does not expose.
export const skip = ['webkit'] as const

export const test = async ({
  DragAndDrop,
  expect,
  Locator,
  Workspace,
}: Pick<TestApi, 'DragAndDrop' | 'expect' | 'Locator' | 'Workspace'>): Promise<void> => {
  await Workspace.close()
  const opfsRoot = await navigator.storage.getDirectory()
  const directoryHandle = await opfsRoot.getDirectoryHandle('native-workspace', { create: true })
  try {
    const nestedFileHandle = await directoryHandle.getFileHandle('inside.txt', { create: true })
    const writable = await nestedFileHandle.createWritable({ keepExistingData: false })
    try {
      await writable.write('inside')
    } finally {
      await writable.close()
    }
    await DragAndDrop.dropOnExplorer([{ fileSystemHandle: directoryHandle, kind: 'file', type: '' }], 5000, 5000)

    const welcomeMessage = Locator('.Explorer .WelcomeMessage')
    const nestedFile = Locator('.TreeItem[aria-label="inside.txt"]')
    await expect(welcomeMessage).toBeHidden()
    await expect(nestedFile).toBeVisible()
  } finally {
    await opfsRoot.removeEntry('native-workspace', { recursive: true })
  }
}
