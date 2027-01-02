---
'@dawcore/components': patch
---

`<daw-annotation-list for="...">` follows its annotation track when the track is added to the page after the list, replaced, renamed or removed. Before, the list kept what it showed until something else redrew it. It no longer warns that the track is missing, since the track can still come; it warns when the `id` is another element's. The mark of the playing annotation stays with its track: it is not shown on an annotation with the same `id` in the track that takes over.
