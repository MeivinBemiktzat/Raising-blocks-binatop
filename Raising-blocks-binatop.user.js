// ==UserScript==
// @name         Bina Top - הסתרת בלוקים בדף הבית
// @namespace    https://bina.top/
// @version      1.0.0
// @description  מסתיר בלוקים ספציפיים מדף הבית של פורום בינה טופ
// @match        https://bina.top/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    /*
     * ============================================================
     *  Bina Top - הסתרת בלוקים
     * ============================================================
     *
     *  הסקריפט מסתיר:
     *
     *  1. הקרוסלה העליונה של הנושאים
     *  2. תגיות פופולריות
     *  3. משתמשים מחוברים
     *
     *  ההסתרה מתבצעת לפי המבנה האמיתי של ה-HTML
     *  ולא לפי מיקום פיזי על המסך.
     * ============================================================
     */

    const HIDDEN_CLASS = 'bina-top-userscript-hidden';

    // ------------------------------------------------------------
    // הוספת CSS
    // ------------------------------------------------------------

    const style = document.createElement('style');

    style.textContent = `
        .${HIDDEN_CLASS} {
            display: none !important;
        }
    `;

    document.documentElement.appendChild(style);


    // ------------------------------------------------------------
    // פונקציה שמסתירה אלמנט
    // ------------------------------------------------------------

    function hide(element) {
        if (!element) return;

        if (!element.classList.contains(HIDDEN_CLASS)) {
            element.classList.add(HIDDEN_CLASS);
        }
    }


    // ------------------------------------------------------------
    // מציאת הכרטיס שמכיל כותרת מסוימת
    // ------------------------------------------------------------

    function hideCardByHeader(text) {

        const headers = document.querySelectorAll(
            '.card-header, .card-header.fw-bold'
        );

        for (const header of headers) {

            const headerText =
                header.textContent
                    .replace(/\s+/g, ' ')
                    .trim();

            if (headerText.includes(text)) {

                const card = header.closest('.card');

                if (card) {
                    hide(card);
                }

                return true;
            }
        }

        return false;
    }


    // ------------------------------------------------------------
    // הסתרת הקרוסלה העליונה
    // ------------------------------------------------------------

    function hideRecentCards() {

        const recentCardsPlugin =
            document.querySelector('.recent-cards-plugin');

        if (recentCardsPlugin) {
            hide(recentCardsPlugin);
            return true;
        }

        return false;
    }


    // ------------------------------------------------------------
    // הסתרת כל הבלוקים
    // ------------------------------------------------------------

    function hideBlocks() {

        /*
         * --------------------------------------------------------
         * 1. הקרוסלה העליונה
         * --------------------------------------------------------
         *
         * בקובץ ה-HTML היא נמצאת בתוך:
         *
         * .recent-cards-plugin
         *
         * והיא מכילה את הכרטיסים כגון:
         * "חיפוש חכם בפורום"
         * "חדשות בלבד ללא תגובות"
         * וכו'.
         */

        hideRecentCards();


        /*
         * --------------------------------------------------------
         * 2. תגיות פופולריות
         * --------------------------------------------------------
         */

        hideCardByHeader('תגיות פופולריות');


        /*
         * --------------------------------------------------------
         * 3. משתמשים מחוברים
         * --------------------------------------------------------
         */

        hideCardByHeader('משתמשים מחוברים');
    }


    // ------------------------------------------------------------
    // הרצה ראשונית
    // ------------------------------------------------------------

    function start() {

        hideBlocks();


        /*
         * NodeBB הוא אתר דינמי.
         *
         * לכן גם אם האתר יוצר מחדש חלק מהבלוקים,
         * הסקריפט יזהה אותם שוב.
         */

        const observer = new MutationObserver(function () {
            hideBlocks();
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }


    // ------------------------------------------------------------
    // הפעלה
    // ------------------------------------------------------------

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            start,
            { once: true }
        );

    } else {

        start();

    }

})();
