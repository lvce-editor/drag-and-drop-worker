import type { TestApi } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.drag-and-drop-worker-native-file'

// The native file fixture depends on file-system handles in drag payloads, which WebKit does not expose.
export const skip = ['webkit'] as const

export const test = async ({
  DragAndDrop,
  expect,
  FileSystem,
  Locator,
  Workspace,
}: Pick<TestApi, 'DragAndDrop' | 'expect' | 'FileSystem' | 'Locator' | 'Workspace'>): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/existing.txt`, 'existing')
  await Workspace.setUri(tmpDir)
  const opfsRoot = await navigator.storage.getDirectory()
  const fileHandle = await opfsRoot.getFileHandle('native-dropped.txt', { create: true })
  try {
    const writable = await fileHandle.createWritable({ keepExistingData: false })
    try {
      await writable.write('native file')
    } finally {
      await writable.close()
    }
    const file = await fileHandle.getFile()
    await DragAndDrop.dropOnExplorer([{ file, fileSystemHandle: fileHandle, kind: 'file', type: file.type }], 0, 0)

    const droppedFile = Locator('.TreeItem[aria-label="native-dropped.txt"]')
    await expect(droppedFile).toBeVisible()
    await FileSystem.shouldHaveFile(`${tmpDir}/native-dropped.txt`, 'native file')
  } finally {
    await opfsRoot.removeEntry('native-dropped.txt')
  }
}
