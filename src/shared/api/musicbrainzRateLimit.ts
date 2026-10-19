export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}
let queue: Promise<void> = Promise.resolve()

export function waitForMusicBrainzSlot(): Promise<void> {
  queue = queue.then(() => wait(1100))
  return queue
}
