// The list is defined before `<daw-annotation-track>` is: in a file of its own,
// since an element is defined once.
import { it, expect, vi } from 'vitest';
import type { DawAnnotationListElement } from '../elements/daw-annotation-list';

it('draws nothing for a track that is not defined yet, and its annotations once it is', async () => {
  await import('../elements/daw-annotation-list');
  expect(customElements.get('daw-annotation-track')).toBeUndefined();
  document.body.innerHTML = `
    <daw-annotation-list for="lyrics"></daw-annotation-list>
    <daw-annotation-track id="lyrics">
      <daw-annotation id="a" start="0" end="2">First</daw-annotation>
    </daw-annotation-track>`;
  const list = document.querySelector('daw-annotation-list') as DawAnnotationListElement;
  const settle = async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    await list.updateComplete; // rejects when the drawing threw
  };
  const texts = () =>
    [...list.shadowRoot!.querySelectorAll('.annotation-row-text')].map((row) => row.textContent);
  await settle();
  expect(list.shadowRoot!.querySelector('[role="grid"]')).not.toBeNull();
  expect(texts()).toEqual([]);

  const requestUpdate = vi.spyOn(list, 'requestUpdate');
  document.body.append(document.createElement('p'));
  await settle();
  expect(requestUpdate).not.toHaveBeenCalled();

  const gone = document.createElement('daw-annotation-list') as DawAnnotationListElement;
  gone.setAttribute('for', 'lyrics');
  document.body.append(gone);
  await gone.updateComplete;
  gone.remove();
  const goneUpdate = vi.spyOn(gone, 'requestUpdate');

  await import('../elements/daw-annotation');
  await import('../elements/daw-annotation-track');
  await settle();
  await settle();
  expect(texts()).toEqual(['First']);
  expect(goneUpdate).not.toHaveBeenCalled();

  document
    .querySelector('daw-annotation-track')!
    .insertAdjacentHTML('beforeend', '<daw-annotation start="2" end="4">Second</daw-annotation>');
  await settle();
  await settle();
  expect(texts()).toEqual(['First', 'Second']);
});
