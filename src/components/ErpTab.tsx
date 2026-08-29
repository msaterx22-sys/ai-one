import React, { useState } from 'react';
import { AppLanguage, SchoolFeeNotice, StudentReportCard, StoreInvoiceReceipt, InvoiceItem } from '../types';
import {
  Building2,
  GraduationCap,
  Receipt,
  FileText,
  Printer,
  Download,
  Plus,
  Trash2,
  CheckCircle2,
  Sparkles,
  School,
  User,
  Calendar,
  CreditCard,
  BarChart2,
  PackageCheck,
  ShoppingBag,
  Share2
} from 'lucide-react';

interface ErpTabProps {
  lang: AppLanguage;
}

export const ErpTab: React.FC<ErpTabProps> = ({ lang }) => {
  const isTa = lang === 'ta';

  // Sub-tab navigation
  const [activeSubTab, setActiveSubTab] = useState<'fee_notice' | 'report_card' | 'store_invoice'>('fee_notice');

  // 1. Fee Notice State
  const [feeNotice, setFeeNotice] = useState<SchoolFeeNotice>({
    id: 'FEE-2026-001',
    studentName: isTa ? 'கார்த்திக் சுந்தரம்' : 'Karthik Sundaram',
    rollNo: 'STD-10A-42',
    gradeClass: 'Class 10 - Sec A',
    totalAmount: 12500,
    dueDate: '2026-08-15',
    schoolName: isTa ? 'பாரதியார் மெட்ரிகுலேஷன் மேல்நிலைப் பள்ளி' : 'Bharathiar Matriculation Higher Secondary School',
    noticeMessage: isTa
      ? 'அன்பான பெற்றோர்களே, 2026-27 கல்வியாண்டின் இரண்டாம் பருவக் கட்டணத்தை ஆகஸ்ட் 15-க்குள் செலுத்துமாறு கேட்டுக்கொள்கிறோம்.'
      : 'Dear Parents, please pay the Term 2 tuition & bus fees for 2026-27 before August 15.',
    academicTerm: 'Term II Tuition & Transport Fee',
    isPaid: false
  });

  // 2. Student Progress Report Card State
  const [reportCard, setReportCard] = useState<StudentReportCard>({
    id: 'REP-2026-88',
    studentName: isTa ? 'அனிதா செல்வராஜ்' : 'Anitha Selvaraj',
    rollNo: '2026-104',
    className: 'Class 12 - Biology & Math',
    academicYear: '2025-2026',
    subjects: [
      { subjectName: isTa ? 'தமிழ் (Tamil)' : 'Tamil Language', marksObtained: 94, maxMarks: 100, grade: 'A+' },
      { subjectName: isTa ? 'ஆங்கிலம் (English)' : 'English', marksObtained: 88, maxMarks: 100, grade: 'A' },
      { subjectName: isTa ? 'கணிதம் (Mathematics)' : 'Mathematics', marksObtained: 96, maxMarks: 100, grade: 'A+' },
      { subjectName: isTa ? 'இயற்பியல் (Physics)' : 'Physics', marksObtained: 91, maxMarks: 100, grade: 'A+' },
      { subjectName: isTa ? 'வேதியியல் (Chemistry)' : 'Chemistry', marksObtained: 89, maxMarks: 100, grade: 'A' },
      { subjectName: isTa ? 'தாவரவியல் (Biology)' : 'Biology', marksObtained: 92, maxMarks: 100, grade: 'A+' }
    ],
    attendancePercent: 96.5,
    conductRemark: isTa
      ? 'அனிதா மிகச்சிறந்த மாணவி. படிப்பிலும் அறிவியல் போட்டிகளிலும் முதலிடம் வகிக்கிறார்.'
      : 'Anitha is an outstanding student with high academic focus and excellent leadership in science fairs.',
    teacherName: isTa ? 'முனைவர் மு. இராமச்சந்திரன்' : 'Dr. M. Ramachandran (Class Teacher)',
    totalMarks: 554,
    overallGrade: 'A+ (Distinction)'
  });

  // 3. Store Invoice & Billing State
  const [storeInvoice, setStoreInvoice] = useState<StoreInvoiceReceipt>({
    id: 'INV-2026-904',
    storeName: isTa ? 'ஸ்ரீ முருகன் மளிகை & சூப்பர் மார்க்கெட்' : 'Sri Murugan Groceries & Departmental Store',
    invoiceNo: 'POS-TN-8821',
    date: new Date().toLocaleDateString(isTa ? 'ta-IN' : 'en-US'),
    customerName: isTa ? 'சுரேஷ் குமார்' : 'Suresh Kumar',
    customerPhone: '+91 9840198401',
    items: [
      { id: 'i1', description: isTa ? 'பொன்னி அரிசி (Ponni Rice 10kg)' : 'Ponni Boiled Rice (10kg)', qty: 1, unitPrice: 620, total: 620 },
      { id: 'i2', description: isTa ? 'நல்லெண்ணெய் (Sesame Oil 1L)' : 'Gingelly Sesame Oil (1L)', qty: 2, unitPrice: 240, total: 480 },
      { id: 'i3', description: isTa ? 'ஆவின் நெய் (Aavin Ghee 500g)' : 'Aavin Pure Ghee (500g)', qty: 1, unitPrice: 320, total: 320 },
      { id: 'i4', description: isTa ? 'துவரம் பருப்பு (Toor Dal 1kg)' : 'Premium Toor Dal (1kg)', qty: 2, unitPrice: 160, total: 320 }
    ],
    subtotal: 1740,
    gstRatePercent: 5,
    gstAmount: 87,
    grandTotal: 1827
  });

  // Invoice helper
  const handleItemChange = (id: string, field: keyof InvoiceItem, value: any) => {
    const updatedItems = storeInvoice.items.map((item) => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === 'qty' || field === 'unitPrice') {
          updated.total = (Number(updated.qty) || 0) * (Number(updated.unitPrice) || 0);
        }
        return updated;
      }
      return item;
    });

    const newSubtotal = updatedItems.reduce((acc, curr) => acc + curr.total, 0);
    const newGst = Math.round((newSubtotal * storeInvoice.gstRatePercent) / 100);

    setStoreInvoice({
      ...storeInvoice,
      items: updatedItems,
      subtotal: newSubtotal,
      gstAmount: newGst,
      grandTotal: newSubtotal + newGst
    });
  };

  const handleAddItem = () => {
    const newItem: InvoiceItem = {
      id: `i-${Date.now()}`,
      description: isTa ? 'புதிய பொருள்' : 'New Item',
      qty: 1,
      unitPrice: 100,
      total: 100
    };
    const updatedItems = [...storeInvoice.items, newItem];
    const newSubtotal = updatedItems.reduce((acc, curr) => acc + curr.total, 0);
    const newGst = Math.round((newSubtotal * storeInvoice.gstRatePercent) / 100);

    setStoreInvoice({
      ...storeInvoice,
      items: updatedItems,
      subtotal: newSubtotal,
      gstAmount: newGst,
      grandTotal: newSubtotal + newGst
    });
  };

  const handleRemoveItem = (id: string) => {
    const updatedItems = storeInvoice.items.filter((i) => i.id !== id);
    const newSubtotal = updatedItems.reduce((acc, curr) => acc + curr.total, 0);
    const newGst = Math.round((newSubtotal * storeInvoice.gstRatePercent) / 100);

    setStoreInvoice({
      ...storeInvoice,
      items: updatedItems,
      subtotal: newSubtotal,
      gstAmount: newGst,
      grandTotal: newSubtotal + newGst
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-slate-950 border border-cyan-900/50 text-white shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-inner">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">
                  {isTa ? '🏢 பள்ளி & வணிக மேலாண்மை ERP Suite' : '🏢 School & Business Management ERP Suite'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold uppercase">
                  Enterprise Ready
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {isTa
                  ? 'பள்ளிக் கட்டண அறிவிப்புகள், மாணவர் முன்னேற்ற அறிக்கைகள் மற்றும் கடை பில்லிங் அறிக்கைகளை உடனடியாக உருவாக்கவும்.'
                  : 'Automate School Fee Reminders, Student Progress Summaries, and Store Billing/POS Inventory Reports.'}
              </p>
            </div>
          </div>

          <button
            onClick={handlePrint}
            className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{isTa ? 'அறிக்கையை அச்சிடுக (Print PDF)' : 'Print Official PDF Report'}</span>
          </button>
        </div>

        {/* Module Sub-Tabs */}
        <div className="p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-wrap gap-2 pt-2">
          <button
            onClick={() => setActiveSubTab('fee_notice')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeSubTab === 'fee_notice'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <School className="w-4 h-4 text-cyan-300" />
            <span>{isTa ? '1. பள்ளி கட்டண அறிவிப்பு (Fee Notice)' : '1. School Fee Notice'}</span>
          </button>

          <button
            onClick={() => setActiveSubTab('report_card')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeSubTab === 'report_card'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-indigo-300" />
            <span>{isTa ? '2. மாணவர் மதிப்பெண் சான்றிதழ் (Report Card)' : '2. Student Progress Summary'}</span>
          </button>

          <button
            onClick={() => setActiveSubTab('store_invoice')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeSubTab === 'store_invoice'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Receipt className="w-4 h-4 text-emerald-300" />
            <span>{isTa ? '3. கடை பில்லிங் & ரசீது (Store POS Billing)' : '3. Store Billing & Receipt'}</span>
          </button>
        </div>
      </div>

      {/* MODULE 1: SCHOOL FEE NOTICE */}
      {activeSubTab === 'fee_notice' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls Input Form */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <School className="w-4 h-4 text-cyan-500" />
              <span>{isTa ? 'கட்டண அறிவிப்பு விவரங்கள்' : 'Fee Notice Configuration'}</span>
            </h2>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isTa ? 'பள்ளியின் பெயர் (School Name):' : 'School Name:'}
                </label>
                <input
                  type="text"
                  value={feeNotice.schoolName}
                  onChange={(e) => setFeeNotice({ ...feeNotice, schoolName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 font-bold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isTa ? 'மாணவர் பெயர்:' : 'Student Name:'}
                  </label>
                  <input
                    type="text"
                    value={feeNotice.studentName}
                    onChange={(e) => setFeeNotice({ ...feeNotice, studentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 font-semibold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isTa ? 'வகுப்பு / பிரிவு:' : 'Class & Section:'}
                  </label>
                  <input
                    type="text"
                    value={feeNotice.gradeClass}
                    onChange={(e) => setFeeNotice({ ...feeNotice, gradeClass: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isTa ? 'தொகை (₹):' : 'Fee Amount (₹):'}
                  </label>
                  <input
                    type="number"
                    value={feeNotice.totalAmount}
                    onChange={(e) => setFeeNotice({ ...feeNotice, totalAmount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 font-bold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isTa ? 'கடைசி தேதி:' : 'Due Date:'}
                  </label>
                  <input
                    type="date"
                    value={feeNotice.dueDate}
                    onChange={(e) => setFeeNotice({ ...feeNotice, dueDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isTa ? 'அறிவிப்பு உரை (Custom Notice Message):' : 'Custom Notice Text:'}
                </label>
                <textarea
                  rows={3}
                  value={feeNotice.noticeMessage}
                  onChange={(e) => setFeeNotice({ ...feeNotice, noticeMessage: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-100 dark:bg-slate-800">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {isTa ? 'கட்டண நிலை:' : 'Payment Status:'}
                </span>
                <button
                  onClick={() => setFeeNotice({ ...feeNotice, isPaid: !feeNotice.isPaid })}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    feeNotice.isPaid ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-slate-950'
                  }`}
                >
                  {feeNotice.isPaid ? (isTa ? 'செலுத்தப்பட்டது (PAID)' : 'PAID') : (isTa ? 'நிலுவையில் (PENDING)' : 'PENDING')}
                </button>
              </div>
            </div>
          </div>

          {/* Document Preview Card */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-950 border-2 border-slate-300 dark:border-slate-800 shadow-2xl space-y-6 text-slate-900 dark:text-slate-100 relative print:m-0 print:border-none print:shadow-none">
              {/* Official Seal Watermark */}
              <div className="absolute top-8 right-8 w-24 h-24 rounded-full border-4 border-cyan-500/30 flex items-center justify-center text-center rotate-12 pointer-events-none">
                <span className="text-[10px] font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-tighter">
                  OFFICIAL SCHOOL SEAL
                </span>
              </div>

              {/* Letterhead */}
              <div className="text-center border-b-2 border-slate-300 dark:border-slate-800 pb-4 space-y-1">
                <h1 className="text-xl font-black text-cyan-700 dark:text-cyan-400 uppercase tracking-wide">
                  {feeNotice.schoolName}
                </h1>
                <p className="text-[11px] text-slate-500 font-semibold">
                  Recognized by Govt of Tamil Nadu | Higher Secondary Education Board
                </p>
                <div className="inline-block px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 text-xs font-extrabold uppercase tracking-wider mt-2">
                  OFFICIAL TUITION FEE REMINDER NOTICE
                </div>
              </div>

              {/* Recipient Details Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs font-medium p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">{isTa ? 'மாணவர் பெயர்:' : 'Student Name:'}</span>
                  <span className="font-extrabold text-sm">{feeNotice.studentName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">{isTa ? 'வகுப்பு & ரோல் எண்:' : 'Class & Roll No:'}</span>
                  <span className="font-extrabold text-sm">{feeNotice.gradeClass} ({feeNotice.rollNo})</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">{isTa ? 'கட்டண வகை:' : 'Term / Category:'}</span>
                  <span className="font-semibold text-cyan-600 dark:text-cyan-400">{feeNotice.academicTerm}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">{isTa ? 'கடைசி நாள்:' : 'Payment Due Date:'}</span>
                  <span className="font-extrabold text-rose-600 dark:text-rose-400">{feeNotice.dueDate}</span>
                </div>
              </div>

              {/* Notice Body */}
              <div className="space-y-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <p className="font-bold text-slate-900 dark:text-slate-100">
                  {isTa ? 'மதிப்பிற்குரிய பெற்றோருக்கு / பாதுகாவலருக்கு,' : 'Respected Parent / Guardian,'}
                </p>
                <p className="p-4 rounded-2xl bg-cyan-50/50 dark:bg-cyan-950/20 border border-cyan-100 dark:border-cyan-900/50 text-slate-800 dark:text-slate-200 font-medium">
                  {feeNotice.noticeMessage}
                </p>
              </div>

              {/* Fee Breakdown Table */}
              <div className="border rounded-2xl border-slate-200 dark:border-slate-800 overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 uppercase font-bold text-[10px]">
                    <tr>
                      <th className="p-3">Fee Description</th>
                      <th className="p-3 text-right">Amount (INR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
                    <tr>
                      <td className="p-3">Tuition & Digital Smart Class Fee</td>
                      <td className="p-3 text-right font-mono">₹ {(feeNotice.totalAmount * 0.7).toFixed(0)}</td>
                    </tr>
                    <tr>
                      <td className="p-3">Laboratory & Computer Science Fee</td>
                      <td className="p-3 text-right font-mono">₹ {(feeNotice.totalAmount * 0.2).toFixed(0)}</td>
                    </tr>
                    <tr>
                      <td className="p-3">Sports & Library Maintenance</td>
                      <td className="p-3 text-right font-mono">₹ {(feeNotice.totalAmount * 0.1).toFixed(0)}</td>
                    </tr>
                    <tr className="bg-slate-50 dark:bg-slate-900 font-black text-sm">
                      <td className="p-3 text-cyan-600 dark:text-cyan-400">TOTAL DUE AMOUNT</td>
                      <td className="p-3 text-right font-mono text-cyan-600 dark:text-cyan-400">
                        ₹ {feeNotice.totalAmount.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Signature Footer */}
              <div className="flex items-end justify-between pt-8 border-t border-slate-200 dark:border-slate-800">
                <div className="text-center">
                  <div className="w-24 h-8 border-b border-slate-400 mb-1 flex items-end justify-center text-[10px] font-serif italic text-slate-400">
                    Accounts Seal
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">Cashier / Accountant</span>
                </div>

                <div className="text-center">
                  <div className="w-28 h-8 border-b border-slate-400 mb-1 flex items-end justify-center text-[10px] font-serif italic text-slate-500">
                    Dr. M. Swaminathan
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">School Principal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 2: STUDENT REPORT CARD */}
      {activeSubTab === 'report_card' && (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 shadow-2xl space-y-6">
          <div className="flex flex-wrap items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-500 flex items-center justify-center font-bold">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  {isTa ? 'மாணவர் கல்வி முன்னேற்ற அறிக்கை' : 'Student Academic Progress & Evaluation Summary'}
                </h2>
                <p className="text-xs text-slate-500">
                  Academic Year 2025-26 | Certified Marksheet Summary
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs">
                Grade: {reportCard.overallGrade}
              </span>
            </div>
          </div>

          {/* Student Bio Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">{isTa ? 'மாணவர் பெயர்:' : 'Student Name:'}</span>
              <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{reportCard.studentName}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">{isTa ? 'ரோல் எண்:' : 'Roll Number:'}</span>
              <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{reportCard.rollNo}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">{isTa ? 'வகுப்பு:' : 'Class:'}</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{reportCard.className}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">{isTa ? 'வருகைப் பதிவு %:' : 'Attendance %:'}</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">{reportCard.attendancePercent}%</span>
            </div>
          </div>

          {/* Subjects Table */}
          <div className="border rounded-2xl border-slate-200 dark:border-slate-800 overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-3">Subject Name</th>
                  <th className="p-3 text-center">Max Marks</th>
                  <th className="p-3 text-center">Marks Obtained</th>
                  <th className="p-3 text-center">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-semibold">
                {reportCard.subjects.map((sub, index) => (
                  <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                    <td className="p-3 text-slate-900 dark:text-slate-100">{sub.subjectName}</td>
                    <td className="p-3 text-center text-slate-400">{sub.maxMarks}</td>
                    <td className="p-3 text-center font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                      {sub.marksObtained}
                    </td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                        {sub.grade}
                      </span>
                    </td>
                  </tr>
                ))}
                <tr className="bg-slate-100 dark:bg-slate-900 font-extrabold text-sm">
                  <td className="p-3 text-indigo-700 dark:text-indigo-300">TOTAL SCORE SUMMARY</td>
                  <td className="p-3 text-center text-slate-500">600</td>
                  <td className="p-3 text-center font-mono text-indigo-700 dark:text-indigo-300">
                    {reportCard.totalMarks} / 600
                  </td>
                  <td className="p-3 text-center text-emerald-600 dark:text-emerald-400">
                    {( (reportCard.totalMarks / 600) * 100 ).toFixed(1)}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Teacher Remarks Box */}
          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/50 space-y-1">
            <span className="text-[10px] font-bold text-indigo-800 dark:text-indigo-300 uppercase tracking-wider block">
              {isTa ? 'ஆசிரியர் குறிப்புகள் (Teacher Assessment):' : 'Class Teacher Observations & Feedback:'}
            </span>
            <p className="text-xs text-indigo-950 dark:text-indigo-100 font-medium italic">
              "{reportCard.conductRemark}"
            </p>
          </div>
        </div>
      )}

      {/* MODULE 3: STORE BILLING & INVENTORY RECEIPT */}
      {activeSubTab === 'store_invoice' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Item Management Form */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-emerald-500" />
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {isTa ? 'கடை பில்லிங் பொருட்கள்' : 'Store POS Item Controls'}
                </h2>
              </div>
              <button
                onClick={handleAddItem}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-1 shadow cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isTa ? 'பொருள் சேர்' : 'Add Item'}</span>
              </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {storeInvoice.items.map((item) => (
                <div key={item.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold focus:outline-none"
                    />
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">{isTa ? 'எண்ணிக்கை:' : 'Qty:'}</span>
                      <input
                        type="number"
                        min={1}
                        value={item.qty}
                        onChange={(e) => handleItemChange(item.id, 'qty', Number(e.target.value))}
                        className="w-full px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-mono focus:outline-none"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">{isTa ? 'விலை (₹):' : 'Price (₹):'}</span>
                      <input
                        type="number"
                        min={0}
                        value={item.unitPrice}
                        onChange={(e) => handleItemChange(item.id, 'unitPrice', Number(e.target.value))}
                        className="w-full px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-mono focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Printable Invoice Receipt View */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-950 border-2 border-slate-300 dark:border-slate-800 shadow-2xl space-y-6 text-slate-900 dark:text-slate-100">
              {/* Store Header */}
              <div className="text-center border-b-2 border-dashed border-slate-300 dark:border-slate-800 pb-4 space-y-1">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center font-bold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <h1 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">
                  {storeInvoice.storeName}
                </h1>
                <p className="text-[11px] text-slate-500 font-mono">
                  GSTIN: 33AAAAA0000A1Z5 | Ph: {storeInvoice.customerPhone}
                </p>
                <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                  TAX INVOICE RECEIPT #{storeInvoice.invoiceNo}
                </p>
              </div>

              {/* Items Receipt Table */}
              <div className="border rounded-2xl border-slate-200 dark:border-slate-800 overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 uppercase font-bold text-[10px]">
                    <tr>
                      <th className="p-2.5">Item Description</th>
                      <th className="p-2.5 text-center">Qty</th>
                      <th className="p-2.5 text-right">Price</th>
                      <th className="p-2.5 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
                    {storeInvoice.items.map((item) => (
                      <tr key={item.id}>
                        <td className="p-2.5 font-semibold text-slate-800 dark:text-slate-200">{item.description}</td>
                        <td className="p-2.5 text-center font-mono">{item.qty}</td>
                        <td className="p-2.5 text-right font-mono">₹ {item.unitPrice}</td>
                        <td className="p-2.5 text-right font-mono font-bold text-slate-900 dark:text-slate-100">
                          ₹ {item.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary Calculations */}
              <div className="space-y-1.5 text-xs text-right border-t border-slate-200 dark:border-slate-800 pt-3">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">₹ {storeInvoice.subtotal}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>GST ({storeInvoice.gstRatePercent}%):</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">₹ {storeInvoice.gstAmount}</span>
                </div>
                <div className="flex justify-between text-base font-black text-emerald-600 dark:text-emerald-400 pt-2 border-t border-slate-300 dark:border-slate-700">
                  <span>GRAND TOTAL:</span>
                  <span className="font-mono">₹ {storeInvoice.grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="text-center text-[10px] font-bold text-slate-400 uppercase pt-4 border-t border-dashed border-slate-300 dark:border-slate-800">
                Thank you for shopping with us! | நன்றி மீண்டும் வருக!
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
