// ==UserScript==
// @name         Bina Top - ניקוי דף הבית והרחבת קטגוריות
// @namespace    https://bina.top/
// @version      4.0.0
// @description  מסתיר את בלוקי דף הבית ומרחיב את הקטגוריות, בלי לגעת בסרגלי הצד הקבועים
// @match        https://bina.top/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // ============================================================
    // הגדרות
    // ============================================================

    const HOME_PATHS = [
        '/',
        '/categories'
    ];


    // ============================================================
    // בדיקה האם אנחנו בדף הבית
    // ============================================================

    function isHomePage() {

        const path = location.pathname.replace(/\/+$/, '') || '/';

        return HOME_PATHS.includes(path);
    }


    // ============================================================
    // CSS
    // ============================================================

    const style = document.createElement('style');

    style.id = 'bina-top-cleanup-style';

    style.textContent = `

        /* ========================================================
           חשוב מאוד:
           
           לעולם לא לגעת ב:
           
           nav.sidebar-left
           nav.sidebar-right
           
           אלה הסרגלים האפורים הקבועים של NodeBB.
           ======================================================== */


        /* ========================================================
           1. הקרוסלה העליונה
           ======================================================== */

        body.page-categories .recent-cards-plugin {

            display: none !important;

            width: 0 !important;
            height: 0 !important;
            min-height: 0 !important;
            max-height: 0 !important;

            margin: 0 !important;
            padding: 0 !important;
            border: 0 !important;
        }


        /* ========================================================
           2. ה-wrapper של הקרוסלה
           
           רק בתוך #content!
           
           לא nav.sidebar!
           ======================================================== */

        body.page-categories
        #content
        > [data-widget-area="header"] {

            display: none !important;

            width: 0 !important;
            height: 0 !important;
            min-height: 0 !important;
            max-height: 0 !important;

            margin: 0 !important;
            padding: 0 !important;
            border: 0 !important;
        }


        /* ========================================================
           3. אזור הווידג'טים הימני של דף הבית
           
           זה:
           
           [data-widget-area="sidebar"]
           
           ולא:
           
           .sidebar-right
           
           ======================================================== */

        body.page-categories
        #content
        > .row
        > [data-widget-area="sidebar"] {

            display: none !important;

            width: 0 !important;
            max-width: 0 !important;
            flex: 0 0 0 !important;

            margin: 0 !important;
            padding: 0 !important;
        }


        /* ========================================================
           4. עמודת הקטגוריות מקבלת 100%
           
           במקור:
           
           col-lg-9 = 75%
           
           עכשיו:
           
           100%
           ======================================================== */

        body.page-categories
        #content
        > .row
        > .col-lg-9 {

            width: 100% !important;
            max-width: 100% !important;
            flex: 0 0 100% !important;

            margin-left: 0 !important;
            margin-right: 0 !important;
        }


        /* ========================================================
           5. רשימת הקטגוריות
           ======================================================== */

        body.page-categories
        #content
        .categories-list {

            width: 100% !important;
            max-width: 100% !important;

            margin-left: 0 !important;
            margin-right: 0 !important;
        }


        /* ========================================================
           6. ה-row של תוכן דף הבית
           ======================================================== */

        body.page-categories
        #content
        > .row {

            width: 100% !important;
            max-width: 100% !important;

            margin-left: 0 !important;
            margin-right: 0 !important;
        }


        /* ========================================================
           7. הקטגוריות עצמן
           ======================================================== */

        body.page-categories
        #content
        [component="categories/category"] {

            width: 100% !important;
            max-width: 100% !important;
        }


        /* ========================================================
           8. שמירת המבנה הפנימי של כל קטגוריה
           
           צד אחד:
           col-lg-7
           
           צד שני:
           col-lg-5
           
           רק על הרוחב החדש.
           ======================================================== */

        body.page-categories
        #content
        [component="categories/category"]
        > .col-lg-7 {

            width: 58.333333% !important;
            max-width: 58.333333% !important;
            flex: 0 0 58.333333% !important;
        }


        body.page-categories
        #content
        [component="categories/category"]
        > .col-lg-5 {

            width: 41.666667% !important;
            max-width: 41.666667% !important;
            flex: 0 0 41.666667% !important;
        }


        /* ========================================================
           9. ה-content עצמו
           
           לא נוגעים ב-layout-container
           ולא בסרגלים האפורים.
           ======================================================== */

        body.page-categories
        #content {

            width: 100% !important;
            max-width: 100% !important;
        }


        /* ========================================================
           10. מניעת גלילה אופקית
           ======================================================== */

        html,
        body {

            overflow-x: hidden !important;
        }

    `;

    document.documentElement.appendChild(style);


    // ============================================================
    // החלת layout
    // ============================================================

    function applyLayout() {

        /*
         * אם לא בדף הבית — לא עושים כלום.
         *
         * זה קריטי כדי שהסרגלים ושאר האתר
         * יישארו רגילים בכל הדפים.
         */

        if (!isHomePage()) {
            return;
        }


        const content =
            document.querySelector('#content');

        if (!content) {
            return;
        }


        // ========================================================
        // הקרוסלה
        // ========================================================

        const recentCards =
            content.querySelector(
                '.recent-cards-plugin'
            );

        if (recentCards) {

            recentCards.style.setProperty(
                'display',
                'none',
                'important'
            );

            recentCards.style.setProperty(
                'height',
                '0',
                'important'
            );

            recentCards.style.setProperty(
                'margin',
                '0',
                'important'
            );

            recentCards.style.setProperty(
                'padding',
                '0',
                'important'
            );
        }


        // ========================================================
        // header של הקרוסלה
        // ========================================================

        const headerArea =
            content.querySelector(
                ':scope > [data-widget-area="header"]'
            );

        if (headerArea) {

            headerArea.style.setProperty(
                'display',
                'none',
                'important'
            );

            headerArea.style.setProperty(
                'height',
                '0',
                'important'
            );

            headerArea.style.setProperty(
                'min-height',
                '0',
                'important'
            );

            headerArea.style.setProperty(
                'margin',
                '0',
                'important'
            );

            headerArea.style.setProperty(
                'padding',
                '0',
                'important'
            );
        }


        // ========================================================
        // row ראשי
        // ========================================================

        const mainRow =
            content.querySelector(
                ':scope > .row'
            );

        if (!mainRow) {
            return;
        }


        // ========================================================
        // עמודת הקטגוריות
        // ========================================================

        const categoriesColumn =
            mainRow.querySelector(
                ':scope > .col-lg-9'
            );

        if (categoriesColumn) {

            categoriesColumn.style.setProperty(
                'width',
                '100%',
                'important'
            );

            categoriesColumn.style.setProperty(
                'max-width',
                '100%',
                'important'
            );

            categoriesColumn.style.setProperty(
                'flex',
                '0 0 100%',
                'important'
            );

            categoriesColumn.style.setProperty(
                'margin-left',
                '0',
                'important'
            );

            categoriesColumn.style.setProperty(
                'margin-right',
                '0',
                'important'
            );
        }


        // ========================================================
        // אזור הווידג'טים בלבד
        //
        // שים לב:
        //
        // אנחנו מחפשים data-widget-area="sidebar"
        //
        // ולא:
        //
        // nav.sidebar-right
        // nav.sidebar-left
        //
        // ========================================================

        const widgetSidebar =
            mainRow.querySelector(
                ':scope > [data-widget-area="sidebar"]'
            );

        if (widgetSidebar) {

            widgetSidebar.style.setProperty(
                'display',
                'none',
                'important'
            );

            widgetSidebar.style.setProperty(
                'width',
                '0',
                'important'
            );

            widgetSidebar.style.setProperty(
                'max-width',
                '0',
                'important'
            );

            widgetSidebar.style.setProperty(
                'flex',
                '0 0 0',
                'important'
            );

            widgetSidebar.style.setProperty(
                'margin',
                '0',
                'important'
            );

            widgetSidebar.style.setProperty(
                'padding',
                '0',
                'important'
            );
        }


        // ========================================================
        // רשימת קטגוריות
        // ========================================================

        const categoriesList =
            content.querySelector(
                '.categories-list'
            );

        if (categoriesList) {

            categoriesList.style.setProperty(
                'width',
                '100%',
                'important'
            );

            categoriesList.style.setProperty(
                'max-width',
                '100%',
                'important'
            );
        }
    }


    // ============================================================
    // Observer
    // ============================================================

    let scheduled = false;

    function scheduleApply() {

        if (scheduled) {
            return;
        }

        scheduled = true;

        requestAnimationFrame(function () {

            scheduled = false;

            applyLayout();

        });
    }


    // ============================================================
    // הפעלה
    // ============================================================

    function start() {

        /*
         * אם אנחנו בדף הבית — ניישם את השינוי.
         *
         * אם לא — לא נוגעים בכלום.
         */
        scheduleApply();


        // --------------------------------------------------------
        // NodeBB AJAX navigation
        // --------------------------------------------------------

        if (window.jQuery) {

            jQuery(window).on(
                'action:ajaxify.end',
                function () {

                    /*
                     * אחרי מעבר לדף אחר:
                     *
                     * אם זה לא דף הבית,
                     * applyLayout() פשוט יוצא.
                     */

                    setTimeout(
                        scheduleApply,
                        50
                    );

                    setTimeout(
                        scheduleApply,
                        300
                    );
                }
            );
        }


        // --------------------------------------------------------
        // MutationObserver
        // --------------------------------------------------------

        const observer =
            new MutationObserver(function () {

                scheduleApply();

            });


        observer.observe(
            document.documentElement,
            {
                childList: true,
                subtree: true
            }
        );


        // --------------------------------------------------------
        // ניווט בדפדפן
        // --------------------------------------------------------

        window.addEventListener(
            'popstate',
            function () {

                setTimeout(
                    scheduleApply,
                    100
                );

            }
        );


        // --------------------------------------------------------
        // הרצות ביטחון
        // --------------------------------------------------------

        setTimeout(scheduleApply, 100);
        setTimeout(scheduleApply, 500);
        setTimeout(scheduleApply, 1000);
    }


    // ============================================================
    // DOM Ready
    // ============================================================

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
