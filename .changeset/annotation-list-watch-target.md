---
'@dawcore/components': patch
---

`<daw-annotation-list for="...">` follows its annotation track when the track is added to the page after the list, replaced, renamed, removed or moved to another `<daw-editor>`. Before, the list kept what it showed until something else redrew it. It no longer warns that the track is missing, since the track can still come; it warns when the `id` is another element's. The mark of the playing annotation is worked out anew for the track that takes over, and for a track that is now in another editor. Before, it stayed on the annotation with the same `id`, also when nothing played it. With `time-display="bars"`, a track that is put into an editor later is shown in bars.
