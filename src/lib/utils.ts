import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace("#", "").trim();
  if (h.length === 3)
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  const num = parseInt(h, 16);
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

export interface ComponentProps {
  className?: string;
  [key: string]: any;
}

export interface ComponentDefinition {
  type: string;
  props?: ComponentProps;
  children?: string | ComponentDefinition[] | ComponentDefinition;
}

export function jsonToHtml(components: ComponentDefinition[]): string {
  return components.map(component => renderComponent(component)).join('');
}

function renderComponent(component: ComponentDefinition): string {
  const { type, props = {}, children } = component;

  const selfClosingTags = ['input', 'img', 'br', 'hr', 'meta', 'link'];
  const isSelfClosing = selfClosingTags.includes(type);

  const propsString = Object.entries(props)
    .map(([key, value]) => {
      if (key === 'className' && value) {
        return `class="${value}"`;
      }
      if (key === 'style' && typeof value === 'object') {
        const styleString = Object.entries(value)
          .map(([styleKey, styleValue]) => `${styleKey}:${styleValue}`)
          .join(';');
        return `style="${styleString}"`;
      }
      return `${key}="${value}"`;
    })
    .join(' ');

  const propsStr = propsString ? ` ${propsString}` : '';

  if (isSelfClosing) {
    return `<${type}${propsStr} />`;
  }

  let childrenHtml = '';
  if (typeof children === 'string') {
    childrenHtml = children;
  } else if (Array.isArray(children)) {
    childrenHtml = children.map(renderComponent).join('');
  } else if (children && typeof children === 'object') {
    childrenHtml = renderComponent(children);
  }

  return `<${type}${propsStr}>${childrenHtml}</${type}>`;
}

export function injectTailwindIfNeeded(content: string, usesTailwind: boolean) {
  if (!usesTailwind) return content;

  if (content.includes('<head>')) {
    return content.replace('<head>', '<head>\n    <script src="https://cdn.tailwindcss.com"></script>');
  } else if (content.includes('<html>')) {
    return content.replace('<html>', '<html>\n<head>\n    <script src="https://cdn.tailwindcss.com"></script>\n</head>');
  }

  return content;
}

export function injectImageScript(content: string) {
  const imageScript = `
  <script>
    async function loadImages() {
      const imageElements = document.querySelectorAll('[data-image-query]');
      for (const element of imageElements) {
        const query = element.getAttribute('data-image-query');
        try {
          const response = await fetch('/api/search-images?q=' + encodeURIComponent(query));
          const data = await response.json();
          if (data.images && data.images.length > 0) {
            const imageUrl = data.images[Math.floor(Math.random() * data.images.length)];
            if (element.tagName.toLowerCase() === 'img') {
              element.src = imageUrl;
              element.classList.remove('hidden');
            } else {
              element.style.backgroundImage = 'url(' + imageUrl + ')';
            }
          }
        } catch (error) {
          console.error('Failed to load image:', error);
        }
      }
    }

    function disableLinks() {
      const links = document.querySelectorAll('a[href]');
      links.forEach(link => {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        });
        link.style.cursor = 'default';
        link.style.textDecoration = 'none';
        link.style.color = 'inherit';
      });
    }

    window.addEventListener('load', function() {
      loadImages();
      disableLinks();
    });

    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          disableLinks();
        }
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  </script>`;

  const processedContent = content.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');

  if (processedContent.includes('</body>')) {
    return processedContent.replace('</body>', imageScript + '\n</body>');
  } else if (processedContent.includes('<body>')) {
    return processedContent.replace('<body>', '<body>' + imageScript);
  } else {
    return processedContent + imageScript;
  }
}

