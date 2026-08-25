// Shim: the real renderer is private. Returns an empty SVG placeholder.
export async function renderFlowJSON(_json: any): Promise<SVGSVGElement> {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 800 400');
  const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  text.setAttribute('x', '400');
  text.setAttribute('y', '200');
  text.setAttribute('text-anchor', 'middle');
  text.textContent = 'Renderer unavailable in this local build';
  svg.appendChild(text);
  return svg;
}
