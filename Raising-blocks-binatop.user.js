// ==UserScript==
// @name         Bina Top - הסתרת בלוקים
// @namespace    https://bina.top/
// @version      2.0.0
// @description  מסתיר בלוקים מדף הבית ללא השארת רווחים
// @match        https://bina.top/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // ============================================================
    // CSS
    // ============================================================

    const style = document.createElement('style');

    style.textContent = `

        /*
         * מחלקה כללית להסתרה מוחלטת.
         *
         * display:none מבטל גם:
         * - גובה
         * - margin
         * - padding
         * - gap בתוך flex/grid
         * - מקום בפריסה
         */
        .bina-top-hidden {
            display: none !important;
            visibility: hidden !important;
            width: 0 !important;
            height: 0 !important;
            min-width: 0 !important;
            min-height: 0 !important;
            max-width: 0 !important;
            max-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            border: 0 !important;
        }

        /*
         * הקרוסלה העליונה.
         *
         * חשוב להסתיר גם את ה-wrapper
         * וגם את האלמנט עצמו.
         */
        .recent-cards-plugin.bina-top-hidden,
        .recent-cards-plugin.bina-top-hidden *,
        .bina-recent-wrapper-hidden {
            display: none !important;
        }

        /*
         * הסרת מרווחים שנשארים ב-header
         * לאחר הסרת הקרוסלה.
         */
        [data-widget-area="header"] {
            transition: none !important;
        }

        /*
         * אחרי הסתרת הקרוסלה, אין צורך ברווח
         * שה-container הראשי נותן בין האלמנטים.
         */
        #content {
            transition: none !important;
        }

        /*
         * הסתרת ה-sidebar cards שסומנו.
         */
        [data-widget-area="sidebar"] .bina-top-hidden,
        [data-widget-area="sidebar"] .bina-top-hidden + * {
            margin-top: 0 !important;
        }

    `;

    // אם documentElement כבר קיים - מוסיפים מיד.
    // אחרת נחכה ליצירתו.
    if (document.documentElement) {
        document.documentElement.appendChild(style);
    } else {
        document.addEventListener('DOMContentLoaded', function () {
            document.documentElement.appendChild(style);
        }, { once: true });
    }


    // ============================================================
    // פונקציה להסתרה מוחלטת
    // ============================================================

    function hideCompletely(element) {

        if (!element) {
            return;
        }

        element.classList.add('bina-top-hidden');

        /*
         * גם inline style, כדי לנצח CSS של NodeBB,
         * Slick, Bootstrap וכו'.
         */
        element.style.setProperty(
            'display',
            'none',
            'important'
        );

        element.style.setProperty(
            'margin',
            '0',
            'important'
        );

        element.style.setProperty(
            'padding',
            '0',
            'important'
        );

        element.style.setProperty(
            'height',
            '0',
            'important'
        );

        element.style.setProperty(
            'min-height',
            '0',
            'important'
        );

        element.style.setProperty(
            'max-height',
            '0',
            'important'
        );
    }


    // ============================================================
    // מציאת כרטיס לפי הכותרת שלו
    // ============================================================

    function findCardByTitle(title) {

        const headers = document.querySelectorAll(
            '.card-header'
        );

        for (const header of headers) {

            const text = header.textContent
                .replace(/\s+/g, ' ')
                .trim();

            if (text.includes(title)) {

                /*
                 * ב-HTML של האתר הכותרת נמצאת בתוך:
                 *
                 * <div class="card mb-3">
                 *
                 * ולכן זה ה-wrapper שאנחנו רוצים להעלים.
                 */
                const card = header.closest('.card');

                if (card) {
                    return card;
                }
            }
        }

        return null;
    }


    // ============================================================
    // הסתרת "תגיות פופולריות"
    // ============================================================

    function hidePopularTags() {

        const card = findCardByTitle('תגיות פופולריות');

        if (!card) {
            return;
        }

        hideCompletely(card);

        /*
         * אם Bootstrap/Flex השאירו margin או gap
         * על אלמנט אב מיותר, נבדוק את המבנה.
         */
        const sidebar = card.closest(
            '[data-widget-area="sidebar"]'
        );

        if (sidebar) {

            /*
             * לא מסתירים את כל ה-sidebar!
             *
             * רק מנקים את המרווח של הכרטיס שהוסר.
             */
            card.style.setProperty(
                'margin-bottom',
                '0',
                'important'
            );
        }
    }


    // ============================================================
    // הסתרת "משתמשים מחוברים"
    // ============================================================

    function hideOnlineUsers() {

        const card = findCardByTitle('משתמשים מחוברים');

        if (!card) {
            return;
        }

        hideCompletely(card);
    }


    // ============================================================
    // הסתרת הקרוסלה העליונה
    // ============================================================

    function hideRecentCards() {

        const recent = document.querySelector(
            '.recent-cards-plugin'
        );

        if (!recent) {
            return;
        }

        /*
         * קודם מסתירים את הקרוסלה עצמה.
         */
        hideCompletely(recent);


        /*
         * עכשיו מטפסים כלפי מעלה ומחפשים wrapper
         * שלא נשאר ממנו שום תוכן.
         *
         * הקרוסלה נמצאת בתוך:
         *
         * [data-widget-area="header"]
         *
         * ולכן ניתן לנקות גם את ה-wrapper
         * אם הוא מכיל רק את הקרוסלה.
         */

        const headerArea = recent.closest(
            '[data-widget-area="header"]'
        );

        if (headerArea) {

            /*
             * אם אחרי ההסתרה אין שום תוכן
             * משמעותי אחר ב-header — מסתירים אותו.
             */
            const visibleChildren = Array.from(
                headerArea.children
            ).filter(function (child) {

                return !child.classList.contains(
                    'bina-top-hidden'
                );

            });

            if (visibleChildren.length === 0) {

                hideCompletely(headerArea);

            }
        }
    }


    // ============================================================
    // ניקוי wrapper ריק
    // ============================================================

    function removeEmptyWrappers() {

        /*
         * רק wrappers שאנחנו יודעים בוודאות
         * שקשורים לאזורים שהסתרנו.
         */

        const header = document.querySelector(
            '[data-widget-area="header"]'
        );

        if (header) {

            const visibleElements = Array.from(
                header.children
            ).filter(function (element) {

                const style =
                    window.getComputedStyle(element);

                return (
                    style.display !== 'none' &&
                    element.offsetHeight > 0
                );

            });

            if (visibleElements.length === 0) {
                hideCompletely(header);
            }
        }
    }


    // ============================================================
    // הפעלה
    // ============================================================

    function applyHiding() {

        /*
         * רק בדף הקטגוריות / דף הבית.
         *
         * כך הסקריפט לא יתחיל להעלים כרטיסים
         * מדפים אחרים בפורום.
         */
        const isHomePage =
            document.body &&
            (
                document.body.classList.contains(
                    'page-categories'
                ) ||
                location.pathname === '/' ||
                location.pathname === '/categories'
            );

        if (!isHomePage) {
            return;
        }


        hideRecentCards();

        hidePopularTags();

        hideOnlineUsers();

        removeEmptyWrappers();
    }


    // ============================================================
    // MutationObserver
    // ============================================================

    let scheduled = false;

    function scheduleApply() {

        if (scheduled) {
            return;
        }

        scheduled = true;

        requestAnimationFrame(function () {

            scheduled = false;

            applyHiding();

        });
    }


    function startObserver() {

        const observer = new MutationObserver(function () {

            scheduleApply();

        });


        observer.observe(
            document.documentElement,
            {
                childList: true,
                subtree: true
            }
        );


        /*
         * הרצה ראשונית
         */
        scheduleApply();


        /*
         * NodeBB משתמש ב-Ajaxify,
         * לכן צריך להריץ שוב גם במעבר בין דפים
         * ללא רענון מלא.
         */
        window.addEventListener(
            'popstate',
            scheduleApply
        );


        document.addEventListener(
            'click',
            function () {

                setTimeout(
                    scheduleApply,
                    50
                );

                setTimeout(
                    scheduleApply,
                    300
                );

            },
            true
        );
    }


    // ============================================================
    // DOM Ready
    // ============================================================

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            startObserver,
            { once: true }
        );

    } else {

        startObserver();

    }

})();
