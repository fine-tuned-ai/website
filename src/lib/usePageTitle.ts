import { useEffect } from 'react'

const DEFAULT_TITLE = 'finetuned · Tune your mind to AI.'
const meta = () => document.querySelector('meta[name="description"]')
// The description in index.html, so pages without their own can put it back.
const DEFAULT_DESCRIPTION = typeof document === 'undefined' ? '' : (meta()?.getAttribute('content') ?? '')

/** Sets the tab title ("<title> · finetuned") and, optionally, the page description. */
export function usePageTitle(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} · finetuned` : DEFAULT_TITLE
    meta()?.setAttribute('content', description ?? DEFAULT_DESCRIPTION)
  }, [title, description])
}
