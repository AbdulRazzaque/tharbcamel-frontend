import React from "react";
import labManagersign from "../images/labManagersign.png";
import labSupervisorsign from "../images/labSupervisorsign.png";

/**
 * Shared last-page signature block displaying the Laboratory Supervisor and
 * Laboratory Manager signatures above their respective signature lines.
 */
function ReportSignatureSection() {
    return (
        <div className="signature-section">
            <div className="signature-col">
                <div className="signature-img-wrap">
                    <img
                        src={labSupervisorsign}
                        alt="Laboratory Supervisor Signature"
                        className="signature-img"
                    />
                </div>
                <div className="signature-box">
                    <p>Laboratory Supervisor</p>
                    <p>Dr. Maha Khojaly</p>
                </div>
            </div>

            <div className="signature-col">
                <div className="signature-img-wrap">
                    <img
                        src={labManagersign}
                        alt="Laboratory Manager Signature"
                        className="signature-img"
                    />
                </div>
                <div className="signature-box">
                    <p>Laboratory Manager</p>
                    <p>Dr. Shimos Alameen</p>
                </div>
            </div>
        </div>
    );
}

export default ReportSignatureSection;
