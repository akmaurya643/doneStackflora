import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { WebsiteContent } from './Website';

export function render(url) {
  return renderToString(
    <MemoryRouter initialEntries={[url]}>
      <WebsiteContent />
    </MemoryRouter>,
  );
}
