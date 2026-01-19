'use client';

import { useEffect } from 'react';

export function ToolbarRemover() {
    useEffect(() => {
        const removeToolbar = () => {
            // Selectors for Vercel Toolbar and v0 badge
            const selectors = [
                '#vercel-toolbar',
                '.vercel-toolbar',
                '[data-vercel-toolbar]',
                'vercel-live-feedback',
                '#v0-badge', // Potential v0 badge selector
                '[data-v0-badge]',
            ];

            selectors.forEach((selector) => {
                const elements = document.querySelectorAll(selector);
                elements.forEach((el) => {
                    if (el) {
                        el.remove();
                        // Also force hide if removing fails for some reason (shadow dom edge cases)
                        if (el instanceof HTMLElement) {
                            el.style.display = 'none';
                            el.style.visibility = 'hidden';
                            el.style.zIndex = '-9999';
                        }
                    }
                });
            });

            // Shadow DOM handling attempt (for open shadow roots)
            const allElements = document.querySelectorAll('*');
            for (const el of allElements) {
                if (el.shadowRoot) {
                    selectors.forEach(selector => {
                        const shadowEls = el.shadowRoot.querySelectorAll(selector);
                        shadowEls.forEach(shadowEl => shadowEl.remove());
                    })
                }
            }
        };

        // Run immediately
        removeToolbar();

        // Run periodically to catch re-injections
        const intervalId = setInterval(removeToolbar, 500);

        // Run on mutation
        const observer = new MutationObserver(removeToolbar);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            clearInterval(intervalId);
            observer.disconnect();
        };
    }, []);

    return null;
}
