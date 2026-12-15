import React from "react";
import tharbLogo from "../images/Tharblogo.png";

/**
 * Renders the shared Tharb Camel Hospital branding bar and bilingual report heading.
 */
function ReportBrandHeader() {
    return (
        <>
            <header className="report-brand-header">
                <div className="brand-text">
                    <div className="brand-hospital">Tharb Camel Hospital</div>
                    <div className="brand-division">Laboratory Division</div>
                </div>
                <img src={tharbLogo} alt="Tharb Camel Hospital" className="brand-logo" />
            </header>
            <h1 className="text-center">
                Serology Test Report{" "}
                <span dir="rtl">تقرير اختبارات البروسيلا المصليه</span>
            </h1>
        </>
    );
}

export default ReportBrandHeader;
