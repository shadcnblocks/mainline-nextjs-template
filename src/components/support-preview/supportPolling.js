export const SUPPORT_POLL_INTERVAL = 5000

export function startSupportPolling(refresh, onError) {
  let stopped = false
  let running = false
  let pending = false
  let timer

  async function run() {
    if (stopped) return
    if (running) {
      pending = true
      return
    }
    running = true
    try {
      await refresh()
    } catch (error) {
      if (!stopped) onError(error)
    } finally {
      running = false
      if (!stopped) {
        if (pending) {
          pending = false
          void run()
        } else {
          timer = setTimeout(run, SUPPORT_POLL_INTERVAL)
        }
      }
    }
  }

  void run()
  return {
    refresh() {
      clearTimeout(timer)
      void run()
    },
    stop() {
      stopped = true
      clearTimeout(timer)
    },
  }
}
