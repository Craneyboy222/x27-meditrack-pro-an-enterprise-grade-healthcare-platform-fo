export function addEventListenerOnce(element: HTMLElement, event: string, callback: EventListener) {
  const handler = (e: Event) => {
    callback(e);
    element.removeEventListener(event, handler);
  };
  element.addEventListener(event, handler);
}

export function debounce(func: Function, wait: number) {
  let timeout: NodeJS.Timeout;
  return function executedFunction(...args: any[]) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}