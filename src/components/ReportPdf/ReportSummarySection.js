import React from "react";

/**
 * Shared bilingual summary grid ordered right-to-left from Total Samples:
 * Suspected | Positive | Negative | Rejected | TOTAL samples (left-to-right).
 */
function ReportSummarySection({ details, noBloodSamples, rejectedSamples }) {
    const negCount = details?.negative?.length || 0;
    const posCount = details?.positive?.length || 0;
    const susCount = details?.suspect?.length || 0;
    const penCount = details?.pending?.length || 0;
    const rejCount = rejectedSamples?.length || 0;
    const noBloodCount = noBloodSamples?.length || 0;
    const totalCount = rejCount + negCount + posCount + susCount + penCount + noBloodCount;

    const columns = [
        { en: "Suspected", ar: "مشتبه", value: susCount },
        { en: "Positive", ar: "الايجابى", value: posCount },
        { en: "Negative", ar: "سلبى", value: negCount },
        { en: "Rejected", ar: "المرفوضه", value: rejCount },
        { en: "TOTAL samples", ar: "اجمالى العينات", value: totalCount },
    ];

    return (
        <section className="container-fourth">
            <h1>نتائج الفحص</h1>
            <h2 className="text-center my-4">Test Results</h2>
            <div className="row mx-auto justify-content-center">
                {columns.map((col) => (
                    <div key={col.en} className="col-2 heading">
                        <h2>{col.en}</h2>
                    </div>
                ))}
            </div>
            <div className="row mx-auto justify-content-center">
                {columns.map((col) => (
                    <div key={col.en} className="col-2 heading">
                        <h2>{col.ar}</h2>
                    </div>
                ))}
            </div>
            <div className="row m-auto justify-content-center row2">
                {columns.map((col) => (
                    <div key={col.en} className="col-2 heading-value">
                        <h2>{col.value}</h2>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ReportSummarySection;
