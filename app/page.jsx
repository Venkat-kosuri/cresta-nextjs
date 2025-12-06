import fs from 'fs';
import path from 'path';
import ClientEffects from '@components/ClientEffects';

function extractBody(html) {
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return bodyMatch ? bodyMatch[1] : html;
}

function sanitize(html) {
  let out = html;
  // Remove script tags but keep inline styles
  out = out.replace(/<script[\s\S]*?<\/script>/gi, '');
  out = out.replace(/<noscript[\s\S]*?<\/noscript>/gi, '');
  // Keep all data attributes, Webflow attributes, and animation attributes
  // Don't remove or modify any HTML structure
  
  // Ensure hero buttons are visible - remove hidden-variation from first button in hero section
  out = out.replace(
    /(<div[^>]*button-group[^>]*is-hero[^>]*>[\s\S]*?<div[^>]*w-optimization[^>]*>[\s\S]*?<div[^>]*data-wf-variation[^>]*)(data-wf-hidden-variation="")/gi,
    '$1'
  );
  
  return out;
}

export default function Page() {
  let htmlContent = '';
  
  try {
    const htmlPath = path.join(process.cwd(), '..', '..', 'cresta.com', 'cresta.com', 'index.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    const body = extractBody(html);
    htmlContent = sanitize(body);
  } catch (e) {
    console.error('Error loading HTML:', e.message);
    htmlContent = '<div>Error loading page</div>';
  }

  return (
    <>
      <div className="page-wrapper" dangerouslySetInnerHTML={{ __html: htmlContent }} />
      <ClientEffects />
    </>
  );
}
