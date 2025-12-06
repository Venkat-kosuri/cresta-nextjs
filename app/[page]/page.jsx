import { loadAndParseHtml } from '@lib/htmlToJsx';
import ClientEffects from '@components/ClientEffects';

export default function HtmlPage({ params }) {
  const filename = params.page.endsWith('.html') ? params.page : `${params.page}.html`;
  const source = `c:/Users/DELL/Downloads/cresta.com/cresta.com/${filename}`;
  const content = loadAndParseHtml(source);
  return (
    <div className="container-fluid p-0">
      {content}
      <ClientEffects />
    </div>
  );
}
