import React from 'react'
import "./ReportPdf.scss"
import ReportBrandHeader from "./ReportBrandHeader"
import ReportPrintLayout from "./ReportPrintLayout"
import ReportSignatureSection from "./ReportSignatureSection"
import ReportSummarySection from "./ReportSummarySection"
import { positionSignaturesOnLastPage, registerPrintSignatureListeners } from "./signaturePosition"

function ProjectSampleTable({ heading, samples, judgementClassName = "", boldJudgement = true, footerExtra = null }) {
    if (!samples || samples.length === 0) return null;
    const first = samples[0];
    const showBapat = Boolean(first?.bapat?.length);
    const showBct = Boolean(first?.bct?.length);
    const showCelisa = Boolean(first?.celisa?.length);

    return (
        <>
            {heading}
            <table className="ui celled table dark-border">
                <thead>
                    <tr>
                        <th className="dark-border">
                            <div>SN</div>
                            <div dir="rtl">م</div>
                        </th>
                        <th className="dark-border">
                            <div>Neck No</div>
                            <div dir="rtl">رقم الرقبه</div>
                        </th>
                        <th className="dark-border">
                            <div>Owner</div>
                            <div dir="rtl">رقم المالك</div>
                        </th>
                        <th className="dark-border">
                            <div>Microchip no</div>
                            <div dir="rtl">رقم الشريحه</div>
                        </th>
                        <th className="dark-border">
                            <div>Bull</div>
                            <div dir="rtl">اسم الفحل</div>
                        </th>
                        {showBapat && <th className="dark-border">BAPAT</th>}
                        {showBct && <th className="dark-border">RBT</th>}
                        {showCelisa && <th className="dark-border">cElisa</th>}
                        <th className="dark-border">
                            <div>JUDGEMENT</div>
                            <div dir="rtl">النتيجة</div>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {samples.map((item, index) => (
                        <tr key={index}>
                            <td className="dark-border">{index + 1}</td>
                            <td className="dark-border">{item.neck}</td>
                            <td className="dark-border">{item.rakumalmalik}</td>
                            <td className="dark-border">{item.microchip}</td>
                            <td className="dark-border">{item.bullname}</td>
                            {showBapat && <td className="dark-border">{item.bapat.toUpperCase()}</td>}
                            {showBct && <td className="dark-border">{item.bct.toUpperCase()}</td>}
                            {showCelisa && <td className="dark-border">{item.celisa.toUpperCase()}</td>}
                            <td className={`dark-border ${judgementClassName}`.trim()}>
                                {boldJudgement ? <b>{item.judgement.toUpperCase()}</b> : item.judgement.toUpperCase()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {footerExtra}
        </>
    );
}

function Reportproject(props) {
    console.log(props)
    let details = props.location.state;
    const noBloodSamples = details?.noBlood || [];
    const rejectedSamples = details?.rejected || [];
    const allSamples = [
        ...(details?.negative || []),
        ...(details?.pending || []),
        ...(details?.positive || []),
        ...(details?.suspect || []),
        ...noBloodSamples,
        ...rejectedSamples,
    ];
    const hasCelisa = allSamples.some(item => String(item?.celisa || "").trim().length > 0);
    const reportRef = React.useRef(null);
    React.useEffect(() => {
        const unregisterPrint = registerPrintSignatureListeners(reportRef.current);
        const timer = setTimeout(() => {
            positionSignaturesOnLastPage(reportRef.current);
            window.print();
        }, 1000);
        return () => {
            clearTimeout(timer);
            unregisterPrint();
        };
    }, [])
    return (
        <ReportPrintLayout reportRef={reportRef}>
            <ReportBrandHeader />
            <section className="new-report-header">
                <table className="ui celled table dark-border new-header-table">
                    <tbody>
                        <tr>
                            <td className="label-en">Customer</td>
                            <td className="label-ar" dir="rtl">العميل</td>
                            <td className="header-value Owner">{details?.ownerName}</td>
                        </tr>
                        <tr>
                            <td className="label-en">Report Number</td>
                            <td className="label-ar" dir="rtl">تقرير رقم</td>
                            <td className="header-value">{details?.reportNumber}</td>
                        </tr>
                        <tr>
                            <td className="label-en">Work Order</td>
                            <td className="label-ar" dir="rtl">الرقم التشغيلي</td>
                            <td className="header-value">{details?.workOrder}</td>
                        </tr>
                        <tr>
                            <td className="label-en">Number of Samples</td>
                            <td className="label-ar" dir="rtl">عدد العينات</td>
                            <td className="header-value">{details?.sampleQuantity}</td>
                        </tr>
                        <tr>
                            <td className="label-en">Receiving Date</td>
                            <td className="label-ar" dir="rtl">تاريخ الاستلام</td>
                            <td className="header-value">{details?.mainDate}</td>
                        </tr>
                        <tr>
                            <td className="label-en">Sample/S Type</td>
                            <td className="label-ar" dir="rtl">نوع العينه /العينات</td>
                            <td className="header-value">{details?.sampleType || "Blood / دم"}</td>
                        </tr>
                        <tr>
                            <td className="label-en">SAMPLE INTEGRITY</td>
                            <td className="label-ar" dir="rtl">سلامه العينه</td>
                            <td className="header-value">Verified &nbsp; تم التحقق</td>
                        </tr>
                        <tr>
                            <td className="label-en">Analysis Starting Date</td>
                            <td className="label-ar" dir="rtl">تاريخ بدأ التحاليل</td>
                            <td className="header-value">{details?.mainDate}</td>
                        </tr>
                        <tr>
                            <td className="label-en">Reporting Date</td>
                            <td className="label-ar" dir="rtl">تاريخ التقرير</td>
                            <td className="header-value">{details?.mainDate}</td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <ReportSummarySection details={details} noBloodSamples={noBloodSamples} rejectedSamples={rejectedSamples} />

            <h1 className='tfasil' style={{ textAlign: "center" }}>تفاصيل الاختبار</h1>

            <ProjectSampleTable
                heading={<h2 className="right">Rejected / المرفوضه</h2>}
                samples={rejectedSamples}
                boldJudgement={false}
                footerExtra={
                    String(details?.rejectedReason || "").trim().length > 0 && (
                        <div className="rejected-reason-box">
                            <div className="rejected-reason-title">Rejection Reason / سبب الرفض</div>
                            <div className="rejected-reason-text" dir="auto">{details.rejectedReason}</div>
                        </div>
                    )
                }
            />

            <ProjectSampleTable
                heading={<h2 className="right">NEGATIVE السلبى /<span style={{ background: "lightgreen", textDecoration: 'underline', textUnderlineOffset: '8px' }}>لم تظهر إصابة بالمرض</span></h2>}
                samples={details?.negative}
                judgementClassName="negative1"
            />

            <ProjectSampleTable
                heading={<h2 className="right">POSITIVE الايجابى /<span style={{ background: "#FF7F7F", textDecoration: 'underline', textUnderlineOffset: '8px' }}>مصاب بالمرض</span></h2>}
                samples={details?.positive}
                judgementClassName="positive1"
            />

            <ProjectSampleTable
                heading={<h2 className="right">SUSPECT المشتبه /<span style={{ background: "#ffd699", textDecoration: 'underline', textUnderlineOffset: '8px' }}> إصابة محتملة بالمرض</span></h2>}
                samples={details?.suspect}
                judgementClassName="suspect"
            />

            <ProjectSampleTable
                heading={<h2 className="right">Pending / قيد الانتظار</h2>}
                samples={details?.pending}
                judgementClassName="pending"
            />

            <ProjectSampleTable
                heading={<h3 className="right">No Blood :بدون دم</h3>}
                samples={noBloodSamples}
                boldJudgement={false}
            />
            <section className="new-report-footer">
                <div className="end-test">
                    <span>End of Test Report</span>
                </div>
                <div className="footer-block">
                    <div className="footer-notes-title">References:</div>
                    {hasCelisa && <>
                        <div>enzyme linked immunosorbent assay (ELISA) .</div>
                        <div>cELISA Mean Optical Density &gt; 30 &quot;POSITIVE&quot; &lt; 30 &quot;NEGATIVE&quot; .</div>
                    </>}
                    <div>WOAH manual of terrestrial animals 2022 .</div>
                    <div>Metrological traceability to the International System of Units (SI) using calibrations and reference materials .</div>

                </div>

                <div className="footer-block">
                    <div className="footer-notes-title">Notes:</div>
                    <div>SAMPLING PROCEDURES and data are the responsibility of the sender without the slightest liability on the laboratory Division of Tharb Camel Hospital .</div>
                    <div>This test report is related exclusively to the sample analysed and is not allowed to be reproduced partially, without a written approval of Laboratory Division of Tharb camel hospital .</div>
                </div>
                <div className="footer-notes-ar" dir="rtl">
                    <div>إجراءات سحب وجمع العينات والبيانات هي مسئولية الجهة المرسلة، دون أدنى مسئولية على المختبر في هذا الشأن.</div>
                    <div>يتعلق تقرير الاختبار حصرياً بالعينات التي تم تحليلها، ولا يُسمح بإعادة إنتاجه جزئياً إلا بموافقة خطية من قسم المختبرات.</div>
                </div>
            </section>
            <ReportSignatureSection />
        </ReportPrintLayout>
    )
}

export default Reportproject;