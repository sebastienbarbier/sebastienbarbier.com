import { animate, query, style, transition, trigger } from '@angular/animations';

/**
 * Keeps the old page while its blocks leave, and fades what is not a block. The blocks of both
 * pages are animated in page-motion.service.ts.
 */
export const routerTransition = trigger('routerTransition', [
  transition('* => *', [
    query(':leave', [style({ opacity: 1 }), animate('180ms ease-in', style({ opacity: 0 }))], { optional: true }),
  ]),
]);
