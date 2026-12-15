import { ref, watch } from 'vue'
import { parseTextSize, TEXT_SIZE_STORAGE_KEY, textSizeScale, type TextSize } from '../core/display'

function readStored(): string | null {
  try {
    return localStorage.getItem(TEXT_SIZE_STORAGE_KEY)
  } catch {
    return null
  }
}

const textSize = ref<TextSize>(parseTextSize(readStored()))
/** True while a subtest runs its practice or scored items: header and footer are hidden. */
const focusMode = ref(false)

function apply(size: TextSize) {
  document.documentElement.style.fontSize = textSizeScale(size)
  document.documentElement.dataset.textSize = size
}
apply(textSize.value)
watch(textSize, (size) => {
  apply(size)
  try {
    localStorage.setItem(TEXT_SIZE_STORAGE_KEY, size)
  } catch {
    // Storage may be unavailable (private mode); the setting then lasts for this visit.
  }
})

/** Shared display settings: text size (persisted) and the distraction-free test mode. */
export function useDisplaySettings() {
  return {
    textSize,
    focusMode,
    setTextSize(size: TextSize) {
      textSize.value = size
    },
    setFocusMode(on: boolean) {
      focusMode.value = on
    },
  }
}
