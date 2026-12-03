import type { TestApi } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.drag-and-drop-worker-legacy-file'

// This fixture exercises the legacy file payload used by the Firefox and Chromium scenarios.
export const skip = ['webkit'] as const

export const test = async ({
  DragAndDrop,
  Editor,
  expect,
  Locator,
  Main,
}: Pick<TestApi, 'DragAndDrop' | 'Editor' | 'expect' | 'Locator' | 'Main'>): Promise<void> => {
  const content = 'legacy file dropped from Firefox'
  const file = new File([content], 'legacy-dropped.txt', { type: 'text/plain' })
  await Main.closeAllEditors()

  await DragAndDrop.dropOnMain([{ file, kind: 'file', type: file.type }])

  const tab = Locator('.MainTab[title$="legacy-dropped.txt"]')
  const editor = Locator('.Editor')
  await expect(tab).toBeVisible()
  await expect(editor).toBeVisible()
  await Editor.shouldHaveText(content)
}
