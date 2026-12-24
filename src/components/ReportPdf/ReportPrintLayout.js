import React from "react";

/**
 * Wraps printable report content with screen-only footer bars matching the
 * printed `@page` layout (document/page metadata above contact address bar).
 */
function ReportPrintLayout({ reportRef, children }) {
    return (
        <div className="report-pdf-2" ref={reportRef}>
            {children}
            <div className="screen-report-footer">
                <div className="repeating-page-footer">
                    <div>MCB-FM-02-11</div>
                    <div>Page 1</div>
                    <div>Revision No.01</div>
                </div>
                <div className="contact-footer-bar">
                    <span className="contact-footer-item">
                        <svg
                            className="contact-footer-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        <span>+974 44313138</span>
                    </span>
                    <span className="contact-footer-item address">
                        <svg
                            className="contact-footer-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span>
                            THARB CAMEL HOSPITAL - LABORATORY DIVISION, DUKHAN STREET, EXIT # 66, THARB AREA, P.O.BOX: 13576, DOHA - STATE OF QATAR
                        </span>
                    </span>
                    <span className="contact-footer-item">
                        <svg
                            className="contact-footer-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        <span>lab@tharb.net</span>
                    </span>
                </div>
            </div>
        </div>
    );
}

export default ReportPrintLayout;
