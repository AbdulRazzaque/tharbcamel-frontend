import React from 'react'
import "./ReportPdf.scss"
import labManagersign from "../images/labManagersign.png"
import { positionSignaturesOnLastPage, registerPrintSignatureListeners } from "./signaturePosition"

function Reportproject(props) {
    console.log(props)
    let details = props.location.state;
    const allSamples = [
        ...(details?.negative || []),
        ...(details?.pending || []),
        ...(details?.positive || []),
        ...(details?.suspect || []),
        ...(details?.noBlood || []),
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
        <div className="report-pdf-2" ref={reportRef}>
            <h1 className='text-center '>Serology Test Report   تقرير اختبارات البروسيلا المصليه </h1>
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

            <section className="container-fourth">
                <h1>نتائج الفحص</h1>
                <h2 className='text-center my-4 '>Test Results</h2>
                <div className="row  mx-auto justify-content-center">
                    <div className="col-2 heading">
                        <h2>Negative</h2>
                    </div>
                    <div className="col-2 heading">
                        <h2>Suspected</h2>
                    </div>
                    <div className="col-2 heading">
                        <h2>Positive</h2>
                    </div>
                    <div className="col-2 heading">
                        <h2>TOTAL samples</h2>
                    </div>
                </div>
                <div className="row  mx-auto justify-content-center">
                    <div className="col-2 heading">
                        <h2>سلبى</h2>
                    </div>
                    <div className="col-2 heading">
                        <h2>مشتبه</h2>
                    </div>
                    <div className="col-2 heading">
                        <h2>الايجابى</h2>
                    </div>
                    <div className="col-2 heading">
                        <h2>اجمالى العينات</h2>
                    </div>
                </div>
                <div className="row m-auto justify-content-center row2">
                    <div className="col-2 heading-value">
                        <h2>{details.negative.length}</h2>
                    </div>
                    <div className="col-2 heading-value">
                        <h2>{details.suspect.length}</h2>
                    </div>
                    <div className="col-2 heading-value">
                        <h2>{details.positive.length}</h2>
                    </div>
                    <div className="col-2 heading-value">
                        <h2>{details.negative.length + details.pending.length + details.suspect.length + details.positive.length + details.noBlood.length}</h2>
                    </div>
                </div>
            </section>

            <h1 className='tfasil' style={{ textAlign: "center" }}>تفاصيل الاختبار</h1>

            {details?.negative.length > 0 && <>
                <h2 className="right">NEGATIVE السلبى /<span style={{ background: "green", textDecoration: 'underline', textUnderlineOffset: '8px' }}>لم تظهر إصابة بالمرض</span></h2>
                {/* <table className="table dark-border"> */}
                <table className="ui celled table dark-border">
                    <thead >
                        <tr><th className="dark-border" >م</th>
                            <th className="dark-border" >رقم الرقبة</th>
                            <th className="dark-border" >رقم المالك</th>
                            <th className="dark-border" >رقم الشريحة</th>
                            <th className="dark-border" >اسم الفحل</th>
                            {details.negative[0].bapat.length > 0 && <th className="dark-border">BAPAT</th>}
                            {details.negative[0].bct.length > 0 && <th className="dark-border">RBT</th>}
                            {details.negative[0].celisa.length > 0 && <th className="dark-border">cElisa</th>}
                            <th className="dark-border">النتيجة</th>
                        </tr></thead>
                    <tbody>
                        {
                            details?.negative.map((item, index) => <tr >
                                <td className="dark-border" data-label="Name">{index + 1}</td>
                                <td className="dark-border" data-label="Job">{item.neck}</td>
                                <td className="dark-border" >{item.rakumalmalik}</td>
                                <td className="dark-border" data-label="Age">{item.microchip}</td>
                                <td className="dark-border" data-label="Job">{item.bullname}</td>
                                {details.negative[0].bapat.length > 0 && <td className="dark-border" data-label="Job">{item.bapat.toUpperCase()}</td>}
                                {details.negative[0].bct.length > 0 && <td className="dark-border" data-label="Job">{item.bct.toUpperCase()}</td>}
                                {details.negative[0].celisa.length > 0 && <td className="dark-border" data-label="Job">{item.celisa.toUpperCase()}</td>}
                                <td className="dark-border negative1" data-label="Job"> <b>{item.judgement.toUpperCase()}</b></td>
                            </tr>)
                        }
                    </tbody>
                </table>
            </>}

            {details?.pending?.length > 0 && <>
                {/* <h2 className="right">POSITIVE: الايجابى</h2> */}
                <h2 className="right">Pending / قيد الانتظار</h2>

                <table className="ui celled table dark-border">
                    <thead>
                        <tr><th className="dark-border">م</th>
                            <th className="dark-border">رقم الرقبة</th>
                            <th className="dark-border">رقم المالك</th>
                            <th className="dark-border">رقم الشريحة</th>
                            <th className="dark-border">اسم الفحل</th>
                            {details.pending[0].bapat.length > 0 && <th className="dark-border">BAPAT</th>}
                            {details.pending[0].bct.length > 0 && <th className="dark-border">RBT</th>}
                            {details.pending[0].celisa.length > 0 && <th className="dark-border">cElisa</th>}
                            <th className="dark-border">النتيجة</th>
                        </tr></thead>
                    <tbody>
                        {
                            details?.pending.map((item, index) => <tr>
                                <td className="dark-border" data-label="Name">{index + 1}</td>
                                <td className="dark-border" data-label="Job">{item.neck}</td>
                                <td className="dark-border" >{item.rakumalmalik}</td>
                                <td className="dark-border" data-label="Age">{item.microchip}</td>
                                <td className="dark-border" data-label="Job">{item.bullname}</td>
                                {details.pending[0].bapat.length > 0 && <td className="dark-border" data-label="Job">{item.bapat.toUpperCase()}</td>}
                                {details.pending[0].bct.length > 0 && <td className="dark-border" data-label="Job">{item.bct.toUpperCase()}</td>}
                                {details.pending[0].celisa.length > 0 && <td className="dark-border" data-label="Job">{item.celisa.toUpperCase()}</td>}
                                <td className="dark-border pending" data-label="Job"><b>{item.judgement.toUpperCase()}</b> </td>
                            </tr>)
                        }
                    </tbody>
                </table>
            </>}

            {details?.positive.length > 0 && <>
                {/* <h2 className="right">POSITIVE: الايجابى</h2> */}
                <h2 className="right">POSITIVE الايجابى /<span style={{ background: "red", textDecoration: 'underline', textUnderlineOffset: '8px' }}>مصاب بالمرض</span></h2>

                <table className="ui celled table dark-border">
                    <thead>
                        <tr><th className="dark-border">م</th>
                            <th className="dark-border">رقم الرقبة</th>
                            <th className="dark-border">رقم المالك</th>
                            <th className="dark-border">رقم الشريحة</th>
                            <th className="dark-border">اسم الفحل</th>
                            {details.positive[0].bapat.length > 0 && <th className="dark-border">BAPAT</th>}
                            {details.positive[0].bct.length > 0 && <th className="dark-border">RBT</th>}
                            {details.positive[0].celisa.length > 0 && <th className="dark-border">cElisa</th>}
                            <th className="dark-border">النتيجة</th>
                        </tr></thead>
                    <tbody>
                        {
                            details?.positive.map((item, index) => <tr>
                                <td className="dark-border" data-label="Name">{index + 1}</td>
                                <td className="dark-border" data-label="Job">{item.neck}</td>
                                <td className="dark-border" >{item.rakumalmalik}</td>
                                <td className="dark-border" data-label="Age">{item.microchip}</td>
                                <td className="dark-border" data-label="Job">{item.bullname}</td>
                                {details.positive[0].bapat.length > 0 && <td className="dark-border" data-label="Job">{item.bapat.toUpperCase()}</td>}
                                {details.positive[0].bct.length > 0 && <td className="dark-border" data-label="Job">{item.bct.toUpperCase()}</td>}
                                {details.positive[0].celisa.length > 0 && <td className="dark-border" data-label="Job">{item.celisa.toUpperCase()}</td>}
                                <td className="dark-border positive1" data-label="Job"><b>{item.judgement.toUpperCase()}</b> </td>
                            </tr>)
                        }
                    </tbody>
                </table>
            </>}


            {details?.suspect.length > 0 && <>
                {/* <h2 className="right">SUSPECT: المشتبه</h2> */}
                <h2 className="right">SUSPECT المشتبه /<span style={{ background: "orange", textDecoration: 'underline', textUnderlineOffset: '8px' }}> إصابة محتملة بالمرض</span></h2>

                <table className="ui celled table dark-border">
                    <thead>
                        <tr><th className="dark-border">م</th>
                            <th className="dark-border">رقم الرقبة</th>
                            <th className="dark-border">رقم المالك</th>
                            <th className="dark-border">رقم الشريحة</th>
                            <th className="dark-border">اسم الفحل</th>
                            {details.suspect[0].bapat.length > 0 && <th className="dark-border">BAPAT</th>}
                            {details.suspect[0].bct.length > 0 && <th className="dark-border">RBT</th>}
                            {details.suspect[0].celisa.length > 0 && <th className="dark-border">cElisa</th>}
                            <th className="dark-border">النتيجة</th>
                        </tr></thead>
                    <tbody>
                        {
                            details?.suspect.map((item, index) => <tr>
                                <td className="dark-border" data-label="Name">{index + 1}</td>
                                <td className="dark-border" data-label="Job">{item.neck}</td>
                                <td className="dark-border">{item.rakumalmalik}</td>
                                <td className="dark-border" data-label="Age">{item.microchip}</td>
                                <td className="dark-border" data-label="Job">{item.bullname}</td>
                                {details.suspect[0].bapat.length > 0 && <td className="dark-border" data-label="Job">{item.bapat.toUpperCase()}</td>}
                                {details.suspect[0].bct.length > 0 && <td className="dark-border" data-label="Job">{item.bct.toUpperCase()}</td>}
                                {details.suspect[0].celisa.length > 0 && <td className="dark-border" data-label="Job">{item.celisa.toUpperCase()}</td>}
                                <td className="dark-border suspect" data-label="Job"><b> {item.judgement.toUpperCase()}</b></td>
                            </tr>)
                        }
                    </tbody>
                </table>
            </>}
            {details?.noBlood.length > 0 && <>
                <h3 className="right">No Blood :بدون دم</h3>
                <table className="ui celled table dark-border">
                    <thead>
                        <tr><th className="dark-border">م</th>
                            <th className="dark-border">رقم الرقبة</th>
                            <th className="dark-border">رقم المالك</th>
                            <th className="dark-border">رقم الشريحة</th>
                            <th className="dark-border">اسم الفحل</th>

                            <th className="dark-border">Name</th>
                            {details.noBlood[0].bapat.length > 0 && <th className="dark-border">BAPAT</th>}
                            {details.noBlood[0].bct.length > 0 && <th className="dark-border">RBT</th>}
                            {details.noBlood[0].celisa.length > 0 && <th className="dark-border">cElisa</th>}
                            <th className="dark-border">JUDGEMENT</th>
                        </tr></thead>
                    <tbody>
                        {
                            details?.noBlood.map((item, index) => <tr>
                                <td className="dark-border" data-label="Name">{index + 1}</td>
                                <td className="dark-border" data-label="Job">{item.neck}</td>
                                <td className="dark-border">{item.rakumalmalik}</td>
                                <td className="dark-border" data-label="Age">{item.microchip}</td>
                                <td className="dark-border" data-label="Job">{item.bullname}</td>
                                <td className="dark-border" data-label="Job"></td>
                                {details.noBlood[0].bapat.length > 0 && <td className="dark-border" data-label="Job">{item.bapat.toUpperCase()}</td>}
                                {details.noBlood[0].bct.length > 0 && <td className="dark-border" data-label="Job">{item.bct.toUpperCase()}</td>}
                                {details.noBlood[0].celisa.length > 0 && <td className="dark-border" data-label="Job">{item.celisa.toUpperCase()}</td>}
                                <td className="dark-border" data-label="Job">{item.judgement.toUpperCase()}</td>
                            </tr>)
                        }
                    </tbody>
                </table>
            </>}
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
            <div className="signature-section">
                <div className="signature-col">
                    <div className="signature-img-wrap" />
                    <div className="signature-box">
                        <p>Laboratory Supervisor</p>
                        <p>Dr. Maha Khojaly</p>
                    </div>
                </div>

                <div className="signature-col">
                    <div className="signature-img-wrap">
                        <img src={labManagersign} alt="Laboratory Manager Signature" className="signature-img" />
                    </div>
                    <div className="signature-box">
                        <p>Laboratory Manager</p>
                        <p>Dr. Shimos Alameen</p>
                    </div>
                </div>
            </div>
            <div className="repeating-page-footer">
                <div>MCB-FM-02-11</div>
                <div>Page 1</div>
                <div>Revision No.01</div>
            </div>
        </div>
    )
}

export default Reportproject;