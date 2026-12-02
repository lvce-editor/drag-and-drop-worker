import type { TestApi } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.drag-and-drop-worker-uri-list'

export const test = async ({
  DragAndDrop,
  expect,
  FileSystem,
  Locator,
  Main,
  Workspace,
}: Pick<TestApi, 'DragAndDrop' | 'expect' | 'FileSystem' | 'Locator' | 'Main' | 'Workspace'>): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const first = `${tmpDir}/first-dropped.txt`
  const second = `${tmpDir}/second-dropped.txt`
  await FileSystem.setFiles([
    { content: 'first', uri: first },
    { content: 'second', uri: second },
  ])
  await Workspace.setUri(tmpDir)
  await Main.closeAllEditors()
  await DragAndDrop.dropOnMain([{ kind: 'string', type: 'text/uri-list', value: `# ignored\r\n${first}\n${second}` }])

  const tabs = Locator('.MainTab')
  const firstTab = Locator('.MainTab[title$="first-dropped.txt"]')
  const secondTab = Locator('.MainTab[title$="second-dropped.txt"]')
  await expect(tabs).toHaveCount(2)
  await expect(firstTab).toBeVisible()
  await expect(secondTab).toBeVisible()
}
