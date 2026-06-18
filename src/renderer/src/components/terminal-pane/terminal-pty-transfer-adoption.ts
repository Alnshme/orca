const ptyIdsPendingTransferAttach = new Set<string>()

export function markPtyForTransferAttach(ptyId: string): void {
  ptyIdsPendingTransferAttach.add(ptyId)
}

export function consumePtyTransferAttach(ptyId: string): boolean {
  if (!ptyIdsPendingTransferAttach.has(ptyId)) {
    return false
  }
  ptyIdsPendingTransferAttach.delete(ptyId)
  return true
}

export function clearPtyTransferAttachMarks(): void {
  ptyIdsPendingTransferAttach.clear()
}
