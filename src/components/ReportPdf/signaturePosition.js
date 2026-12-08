const PRINT_PAGE_HEIGHT_PX = 1430;
const SIGNATURE_BOTTOM_GAP_PX = 32;
const BASELINE_GAP_PX = 12;

/**
 * Clears inline pagination styles from the signature section.
 */
export function resetSignatureLayout(sigEl) {
    if (!sigEl) return;
    sigEl.style.marginTop = "";
    sigEl.style.paddingTop = "";
    sigEl.style.pageBreakBefore = "";
    sigEl.style.breakBefore = "";
}

/**
 * Collects top-level breakable layout blocks preceding the signature section,
 * treating sample table rows and footer note blocks as indivisible units.
 */
function collectBreakableUnits(rootEl, sigEl, rootTop) {
    const units = [];

    Array.from(rootEl.children).forEach((child) => {
        if (child === sigEl || child.classList.contains("repeating-page-footer")) {
            return;
        }

        if (child.tagName === "TABLE" && !child.classList.contains("new-header-table")) {
            const thead = child.querySelector("thead");
            const theadH = thead ? thead.getBoundingClientRect().height : 0;
            const theadTop = thead ? thead.getBoundingClientRect().top - rootTop : 0;
            const rows = Array.from(child.querySelectorAll("tbody tr"));

            rows.forEach((tr, idx) => {
                const rect = tr.getBoundingClientRect();
                units.push({
                    top: thead && idx === 0 ? theadTop : rect.top - rootTop,
                    bottom: rect.bottom - rootTop,
                    repeatHeaderH: idx === 0 ? 0 : theadH,
                });
            });
            return;
        }

        if (child.classList.contains("new-report-footer")) {
            Array.from(child.children).forEach((sub) => {
                const rect = sub.getBoundingClientRect();
                units.push({
                    top: rect.top - rootTop,
                    bottom: rect.bottom - rootTop,
                    repeatHeaderH: 0,
                });
            });
            return;
        }

        const rect = child.getBoundingClientRect();
        units.push({
            top: rect.top - rootTop,
            bottom: rect.bottom - rootTop,
            repeatHeaderH: 0,
        });
    });

    return units;
}

/**
 * Simulates print page breaks across ordered units and returns the occupied
 * vertical height on the final content page.
 */
function computeLastPageCursorY(units, pageHeight) {
    let cursorY = 0;
    let prevBottom = 0;

    units.forEach((unit) => {
        const gap = Math.max(0, unit.top - prevBottom);
        const height = Math.max(0, unit.bottom - unit.top);
        const blockHeight = gap + height;

        if (cursorY > 0 && cursorY + blockHeight > pageHeight) {
            cursorY = (unit.repeatHeaderH || 0) + height;
        } else {
            cursorY += blockHeight;
        }

        prevBottom = unit.bottom;
    });

    return cursorY;
}

/**
 * Positions `.signature-section` at the bottom of the final printed page
 * immediately above the footer, moving it to a fresh last page with top padding
 * when remaining space on the current content page is insufficient.
 */
export function positionSignaturesOnLastPage(rootEl) {
    if (!rootEl) return;
    const sigEl = rootEl.querySelector(".signature-section");
    if (!sigEl) return;

    const prevBodyWidth = document.body.style.width;
    const prevRootPad = rootEl.style.padding;
    const uiTables = Array.from(rootEl.querySelectorAll(".ui.table"));
    const addedUnstackable = uiTables.filter((t) => !t.classList.contains("unstackable"));

    // Match Bootstrap/print 992px geometry so mobile/headless viewports do not stack cells.
    addedUnstackable.forEach((t) => t.classList.add("unstackable"));
    document.body.style.width = "992px";
    rootEl.style.padding = "0 1%";

    sigEl.style.marginTop = "0px";
    sigEl.style.paddingTop = `${BASELINE_GAP_PX}px`;
    sigEl.style.pageBreakBefore = "auto";
    sigEl.style.breakBefore = "auto";

    const rootTop = rootEl.getBoundingClientRect().top;
    const sigHeight = Math.max(0, sigEl.getBoundingClientRect().height - BASELINE_GAP_PX);
    const units = collectBreakableUnits(rootEl, sigEl, rootTop);
    const cursorY = computeLastPageCursorY(units, PRINT_PAGE_HEIGHT_PX);

    // Use padding-top instead of margin-top because Chrome collapses top margins across page breaks.
    if (cursorY + BASELINE_GAP_PX + sigHeight <= PRINT_PAGE_HEIGHT_PX) {
        const padTop = Math.max(
            BASELINE_GAP_PX,
            Math.floor(PRINT_PAGE_HEIGHT_PX - cursorY - sigHeight - SIGNATURE_BOTTOM_GAP_PX)
        );
        sigEl.style.paddingTop = `${padTop}px`;
    } else {
        sigEl.style.pageBreakBefore = "always";
        sigEl.style.breakBefore = "page";
        const padTop = Math.max(
            BASELINE_GAP_PX,
            Math.floor(PRINT_PAGE_HEIGHT_PX - sigHeight - SIGNATURE_BOTTOM_GAP_PX)
        );
        sigEl.style.paddingTop = `${padTop}px`;
    }

    addedUnstackable.forEach((t) => t.classList.remove("unstackable"));
    rootEl.style.padding = prevRootPad;
    document.body.style.width = prevBodyWidth;
}

/**
 * Registers `beforeprint` and `afterprint` listeners for a report container
 * and returns an unsubscribe cleanup function.
 */
export function registerPrintSignatureListeners(rootEl) {
    if (!rootEl) return () => {};
    const handleBeforePrint = () => positionSignaturesOnLastPage(rootEl);
    const handleAfterPrint = () => resetSignatureLayout(rootEl.querySelector(".signature-section"));

    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);

    return () => {
        window.removeEventListener("beforeprint", handleBeforePrint);
        window.removeEventListener("afterprint", handleAfterPrint);
    };
}
