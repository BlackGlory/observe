import { Observable, animationFrames } from 'rxjs'
import { filter, tap, map } from 'rxjs/operators'

export function observeURLChanges(): Observable<void> {
  // 使用`location.href`而不是`document.URL`, 因为一些环境中可能没有`document`.
  let url = location.href

  return animationFrames().pipe(
    filter(() => url !== location.href)
  , tap(() => url = location.href)
  , map(() => undefined)
  )
}
