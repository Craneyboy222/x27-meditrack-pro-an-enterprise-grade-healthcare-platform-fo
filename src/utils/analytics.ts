/* Analytics utilities */

import { trace, context, Span } from '@opentelemetry/api';

export function startSpan(name: string): Span {
  const tracer = trace.getTracer('default');
  return tracer.startSpan(name, undefined, context.active());
}

export function endSpan(span: Span): void {
  span.end();
}

export function recordException(span: Span, error: Error): void {
  span.recordException(error);
}
