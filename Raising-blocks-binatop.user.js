// ==UserScript==
// @name         Bina Top - ניקוי דף הבית והרחבת קטגוריות
// @namespace    https://bina.top/
// @version      3.0.0
// @description  מסתיר את הבלוקים המיותרים ומרחיב את הקטגוריות על כל השטח שהתפנה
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

        /* ========================================================
           1. הסתרה מוחלטת של הקרוסלה העליונה
           ======================================================== */

        .recent-cards-plugin {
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
           2. ביטול ה-wrapper של אזור הקרוסלה
           ======================================================== */

        [data-widget-area="header"] {
            display: none !important;

            width: 0 !important;
            height: 0 !important;
            min-height: 0 !important;
            max-height: 0 !important;

            margin: 0 !important;
            padding: 0 !important;
        }


        /* ========================================================
           3. הסתרת כל ה-SIDEBAR
           
           זה החלק שהיה חסר קודם!
           
           ה-sidebar הוא col-lg-3 ולכן הוא תופס 25%
           מהמסך גם כשהכרטיסים שבתוכו מוסתרים.
           ======================================================== */

        #content > .row > [data-widget-area="sidebar"] {
            display: none !important;

            width: 0 !important;
            max-width: 0 !important;
            flex: 0 0 0 !important;

            margin: 0 !important;
            padding: 0 !important;
        }


        /* ========================================================
           4. הרחבת עמודת הקטגוריות ל-100%
           
           במקור:
           
           col-lg-9
           
           כלומר 75%.
           
           עכשיו:
           
           100%.
           ======================================================== */

        #content > .row > .col-lg-9 {
            width: 100% !important;
            max-width: 100% !important;
            flex: 0 0 100% !important;

            margin: 0 !important;
        }


        /* ========================================================
           5. הקטגוריות עצמן
           ======================================================== */

        #content > .row > .col-lg-9 > .categories-list {
            width: 100% !important;
            max-width: 100% !important;

            margin-right: 0 !important;
            margin-left: 0 !important;
        }


        /* ========================================================
           6. הסרת רווחים מיותרים של ה-row
           ======================================================== */

        #content > .row {
            width: 100% !important;
            max-width: 100% !important;

            margin-left: 0 !important;
            margin-right: 0 !important;
        }


        /* ========================================================
           7. כל קטגוריה מקבלת את כל רוחב אזור הקטגוריות
           ======================================================== */

        #content .categories-list > [component="categories/category"] {
            width: 100% !important;
            max-width: 100% !important;
        }


        /* ========================================================
           8. בתוך כל קטגוריה:
           
           המבנה המקורי הוא:
           
           col-lg-7  = פרטי הקטגוריה
           col-lg-5  = סטטיסטיקות + פוסט אחרון
           
           נשמור על היחס הזה, אבל על כל הרוחב החדש.
           ======================================================== */

        #content
        [component="categories/category"]
        > .col-lg-7 {
            width: 58.333333% !important;
            max-width: 58.333333% !important;
            flex: 0 0 58.333333% !important;
        }


        #content
        [component="categories/category"]
        > .col-lg-5 {
            width: 41.666667% !important;
            max-width: 41.666667% !important;
            flex: 0 0 41.666667% !important;
        }


        /* ========================================================
           9. ביטול הגבלת הרוחב של container פנימי
           ======================================================== */

        #content {
            width: 100% !important;
            max-width: 100% !important;
        }


        /* ========================================================
           10. מניעת overflow אופקי
           ======================================================== */

        html,
        body {
            overflow-x: hidden !important;
        }

    `;

    document.documentElement.appendChild(style);


    // ============================================================
    // פונקציה שמיישמת גם inline styles
    // ============================================================

    function fixLayout() {

        const content = document.querySelector('#content');

        if (!content) {
            return;
        }


        // --------------------------------------------------------
        // הסתרת אזור ה-header
        // --------------------------------------------------------

        const header =
            content.querySelector('[data-widget-area="header"]');

        if (header) {

            header.style.setProperty(
                'display',
                'none',
                'important'
            );

            header.style.setProperty(
                'height',
                '0',
                'important'
            );

            header.style.setProperty(
                'min-height',
                '0',
                'important'
            );

            header.style.setProperty(
                'margin',
                '0',
                'important'
            );

            header.style.setProperty(
                'padding',
                '0',
                'important'
            );
        }


        // --------------------------------------------------------
        // מציאת ה-row הראשי
        // --------------------------------------------------------

        const row = content.querySelector(
            ':scope > .row'
        );

        if (!row) {
            return;
        }


        // --------------------------------------------------------
        // מציאת עמודת הקטגוריות
        // --------------------------------------------------------

        const categoriesColumn =
            row.querySelector(':scope > .col-lg-9');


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
                'margin',
                '0',
                'important'
            );
        }


        // --------------------------------------------------------
        // מציאת ה-sidebar
        // --------------------------------------------------------

        const sidebar =
            row.querySelector(
                ':scope > [data-widget-area="sidebar"]'
            );


        if (sidebar) {

            sidebar.style.setProperty(
                'display',
                'none',
                'important'
            );

            sidebar.style.setProperty(
                'width',
                '0',
                'important'
            );

            sidebar.style.setProperty(
                'max-width',
                '0',
                'important'
            );

            sidebar.style.setProperty(
                'flex',
                '0 0 0',
                'important'
            );

            sidebar.style.setProperty(
                'margin',
                '0',
                'important'
            );

            sidebar.style.setProperty(
                'padding',
                '0',
                'important'
            );
        }


        // --------------------------------------------------------
        // הרחבת רשימת הקטגוריות
        // --------------------------------------------------------

        const categoriesList =
            categoriesColumn?.querySelector(
                ':scope > .categories-list'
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

            categoriesList.style.setProperty(
                'margin-left',
                '0',
                'important'
            );

            categoriesList.style.setProperty(
                'margin-right',
                '0',
                'important'
            );
        }
    }


    // ============================================================
    // הפעלה
    // ============================================================

    function start() {

        fixLayout();


        // --------------------------------------------------------
        // NodeBB טוען חלקים מהעמוד דינמית.
        // לכן צריך לעקוב אחרי שינויים.
        // --------------------------------------------------------

        const observer =
            new MutationObserver(function () {

                fixLayout();

            });


        observer.observe(
            document.documentElement,
            {
                childList: true,
                subtree: true
            }
        );


        // --------------------------------------------------------
        // Ajaxify של NodeBB
        // --------------------------------------------------------

        if (window.jQuery) {

            jQuery(document).on(
                'action:ajaxify.end',
                function () {

                    setTimeout(
                        fixLayout,
                        50
                    );

                    setTimeout(
                        fixLayout,
                        300
                    );

                }
            );
        }


        // --------------------------------------------------------
        // שינוי כתובת / ניווט
        // --------------------------------------------------------

        window.addEventListener(
            'popstate',
            function () {

                setTimeout(
                    fixLayout,
                    100
                );

            }
        );


        // --------------------------------------------------------
        // כמה הרצות ביטחון
        // --------------------------------------------------------

        setTimeout(fixLayout, 100);
        setTimeout(fixLayout, 500);
        setTimeout(fixLayout, 1000);
        setTimeout(fixLayout, 2000);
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
