import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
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

