import React, { useState, useMemo, useEffect } from 'react';
import { BudgetItem, VendorCategory } from '../types';
import { Plus, CheckCircle2, Pencil, Trash2, AlertTriangle, SlidersHorizontal } from 'lucide-react';

interface BudgetTrackerViewProps {
  budgetItems: BudgetItem[];
  totalCapBudget: number;
  onChangeTotalBudget: (newBudget: number) => void;
  onAddItem: (item: Omit<BudgetItem, 'id'>) => void;
  onUpdateItem: (item: BudgetItem) => void;
  onDeleteItem: (itemId: string) => void;
  onRecordPayment: (itemId: string, additionalAmount: number) => void;
}

const MIN_BUDGET = 500000; // ₹5 Lakh
const MAX_BUDGET = 15000000; // ₹1.5 Crore
const STEP_BUDGET = 100000; // ₹1 Lakh

const BUDGET_PRESETS = [
  { label: '₹5L', value: 500000 },
  { label: '₹15L', value: 1500000 },
  { label: '₹30L', value: 3000000 },
  { label: '₹50L', value: 5000000 },
  { label: '₹1Cr', value: 10000000 },
  { label: '₹1.5Cr', value: 15000000 },
];

const BUDGET_CATEGORIES: BudgetItem['category'][] = [
  'Wedding Venues & Banquet Halls',
  'Catering & Food Services',
  'Photographers & Videographers',
  'Wedding Decor & Stage',
  'Bridal Wear & Groom Outfits',
  'DJ, Band & Entertainment',
  'Mehendi & Makeup Artists',
  'Travel & Cars',
  'Gifts & Hampers',
  'Other Expenses',
];

function getBudgetTierLabel(amount: number): string {
  if (amount <= 1000000) return 'Simple / Budget Wedding';
  if (amount <= 2500000) return 'Classic Family Wedding';
  if (amount <= 6000000) return 'Premium Celebration';
  return 'Grand Luxury Wedding';
}

function formatLakhs(val: number): string {
  if (val >= 10000000) {
    const cr = val / 10000000;
    return `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2)} Cr`;
  }
  const l = val / 100000;
  return `₹${l % 1 === 0 ? l.toFixed(0) : l.toFixed(1)} L`;
}

export const BudgetTrackerView: React.FC<BudgetTrackerViewProps> = ({
  budgetItems,
  totalCapBudget,
  onChangeTotalBudget,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
  onRecordPayment,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BudgetItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [paymentModalItem, setPaymentModalItem] = useState<BudgetItem | null>(null);
  const [paymentAmountInput, setPaymentAmountInput] = useState<string>('');

  // Draft slider value kept in local state so Firestore writes only happen on commit
  const [draftBudget, setDraftBudget] = useState<number>(totalCapBudget);
  useEffect(() => {
    setDraftBudget(totalCapBudget);
  }, [totalCapBudget]);

  // Add/Edit form states
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<BudgetItem['category']>('Wedding Venues & Banquet Halls');
  const [formVendor, setFormVendor] = useState('');
  const [formAllocated, setFormAllocated] = useState('');
  const [formAdvance, setFormAdvance] = useState('');
  const [formDueDate, setFormDueDate] = useState('2027-02-05');
  const [formNotes, setFormNotes] = useState('');

  const effectiveBudget = draftBudget;

  // Calculations
  const totalAllocated = useMemo(
    () => budgetItems.reduce((acc, curr) => acc + curr.allocatedAmount, 0),
    [budgetItems]
  );
  const totalAdvancePaid = useMemo(
    () => budgetItems.reduce((acc, curr) => acc + curr.advancePaid, 0),
    [budgetItems]
  );

  const totalRemainingDue = Math.max(0, totalAllocated - totalAdvancePaid);
  const surplusBudget = effectiveBudget - totalAllocated;
  const isOverBudget = surplusBudget < 0;

  const allocatedPct = Math.min(100, effectiveBudget > 0 ? (totalAllocated / effectiveBudget) * 100 : 0);
  const advancesPct = Math.min(100, effectiveBudget > 0 ? (totalAdvancePaid / effectiveBudget) * 100 : 0);
  const surplusPct = Math.max(0, 100 - allocatedPct);

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  const filteredItems = budgetItems.filter((item) => {
    if (filterCategory !== 'All' && item.category !== filterCategory) return false;
    if (filterStatus !== 'All' && item.status !== filterStatus) return false;
    return true;
  });

  const openAddModal = () => {
    setEditingItem(null);
    setFormTitle('');
    setFormCategory('Wedding Venues & Banquet Halls');
    setFormVendor('');
    setFormAllocated('');
    setFormAdvance('');
    setFormDueDate('2027-02-05');
    setFormNotes('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (item: BudgetItem) => {
    setEditingItem(item);
    setFormTitle(item.title);
    setFormCategory(item.category);
    setFormVendor(item.vendorName);
    setFormAllocated(String(item.allocatedAmount));
    setFormAdvance(String(item.advancePaid));
    setFormDueDate(item.dueDate);
    setFormNotes(item.notes);
    setIsAddModalOpen(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formAllocated) return;

    const allocatedNum = Math.max(0, parseFloat(formAllocated) || 0);
    const advanceNum = Math.min(allocatedNum, Math.max(0, parseFloat(formAdvance) || 0));

    let status: BudgetItem['status'] = 'Payment Due';
    if (advanceNum >= allocatedNum && allocatedNum > 0) {
      status = 'Fully Paid';
    } else if (advanceNum > 0) {
      status = 'Advance Paid';
    }

    if (editingItem) {
      onUpdateItem({
        ...editingItem,
        title: formTitle.trim(),
        category: formCategory,
        vendorName: formVendor.trim() || 'Selected Vendor',
        allocatedAmount: allocatedNum,
        advancePaid: advanceNum,
        dueDate: formDueDate,
        status,
        notes: formNotes.trim(),
      });
    } else {
      onAddItem({
        title: formTitle.trim(),
        category: formCategory,
        vendorName: formVendor.trim() || 'Selected Vendor',
        allocatedAmount: allocatedNum,
        advancePaid: advanceNum,
        dueDate: formDueDate,
        status,
        notes: formNotes.trim() || 'Added by family planner',
      });
    }

    setIsAddModalOpen(false);
    setEditingItem(null);
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentModalItem || !paymentAmountInput) return;
    const amt = parseFloat(paymentAmountInput);
    if (amt > 0) {
      onRecordPayment(paymentModalItem.id, amt);
    }
    setPaymentModalItem(null);
    setPaymentAmountInput('');
  };

  const commitBudget = (val: number) => {
    const clamped = Math.min(50000000, Math.max(MIN_BUDGET, val));
    setDraftBudget(clamped);
    if (clamped !== totalCapBudget) {
      onChangeTotalBudget(clamped);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div>
          <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Wedding Budget &amp; Payment Tracker
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Slide to set your total budget from ₹5 Lakh to ₹1.5 Crore+, then edit, delete, or pay down every expense easily.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2 bg-[#b90538] hover:bg-[#92002a] text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Expense / Vendor</span>
        </button>
      </div>

      {/* Visual Budget Progress & Full-Spectrum Slider Card */}
      <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Planned Wedding Budget
            </span>
            <div className="flex flex-wrap items-baseline gap-2.5 mt-0.5">
              <div className="font-sans text-3xl font-bold text-[#0F172A] tabular-nums">
                {formatINR(effectiveBudget)}
              </div>
              <span className="text-xs font-semibold text-[#904d00] bg-[#FEF3C7] border border-[#FDE68A] px-2.5 py-0.5 rounded-full">
                {getBudgetTierLabel(effectiveBudget)}
              </span>
            </div>
          </div>

          {isOverBudget ? (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#FFF1F2] border border-[#FFE4E6] rounded-full">
              <AlertTriangle className="w-4 h-4 text-[#b90538]" />
              <span className="text-xs font-bold text-[#b90538]">
                Over Budget by {formatINR(Math.abs(surplusBudget))}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#ECFDF5] border border-emerald-200 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span className="text-xs font-bold text-[#047857]">
                On Track · {surplusPct.toFixed(0)}% Buffer Left
              </span>
            </div>
          )}
        </div>

        {/* Full-Spectrum Slider (₹5L – ₹1.5Cr+) */}
        <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2E8F0] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <label
              htmlFor="budgetRangeSlider"
              className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#b90538]" />
              <span>Adjust Your Total Budget ({formatLakhs(effectiveBudget)})</span>
            </label>

            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500">Custom ₹:</span>
              <input
                type="number"
                min={MIN_BUDGET}
                max={50000000}
                step={50000}
                value={draftBudget}
                onChange={(e) => setDraftBudget(Number(e.target.value) || MIN_BUDGET)}
                onBlur={() => commitBudget(draftBudget)}
                className="w-32 px-2.5 py-1 bg-white border border-[#E2E8F0] rounded-lg text-xs font-bold text-[#0F172A] tabular-nums focus:outline-none focus:border-[#b90538]"
              />
            </div>
          </div>

          <input
            id="budgetRangeSlider"
            type="range"
            min={MIN_BUDGET}
            max={MAX_BUDGET}
            step={STEP_BUDGET}
            value={Math.min(MAX_BUDGET, Math.max(MIN_BUDGET, draftBudget))}
            onChange={(e) => setDraftBudget(Number(e.target.value))}
            onMouseUp={() => commitBudget(draftBudget)}
            onTouchEnd={() => commitBudget(draftBudget)}
            onKeyUp={() => commitBudget(draftBudget)}
            className="w-full h-2.5 rounded-lg appearance-none cursor-pointer accent-[#b90538] bg-[#E2E8F0]"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {BUDGET_PRESETS.map((preset) => {
                const isSelected = effectiveBudget === preset.value;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => commitBudget(preset.value)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                      isSelected
                        ? 'bg-[#b90538] text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-[#E2E8F0] hover:border-[#b90538]/40 hover:text-[#b90538]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] text-slate-500">
              Slide ₹5 Lakh to ₹1.5 Crore (type above for higher)
            </span>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="space-y-2">
          <div className="h-4 w-full bg-[#f2f3ff] rounded-full overflow-hidden flex shadow-inner p-0.5 border border-[#E2E8F0]">
            <div
              style={{ width: `${advancesPct}%` }}
              className="bg-[#D97706] h-full rounded-l-full transition-all duration-500"
              title={`Advances Paid: ${formatINR(totalAdvancePaid)}`}
            />
            <div
              style={{ width: `${Math.max(0, allocatedPct - advancesPct)}%` }}
              className={`${isOverBudget ? 'bg-[#b90538]' : 'bg-[#10B981]'} h-full transition-all duration-500`}
              title={`Balance Due: ${formatINR(totalRemainingDue)}`}
            />
            <div
              style={{ width: `${surplusPct}%` }}
              className="bg-[#94A3B8]/30 h-full rounded-r-full transition-all duration-500"
              title={`Buffer: ${formatINR(Math.max(0, surplusBudget))}`}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#D97706] inline-block" />
              <span className="text-slate-600">
                Advances Paid: <strong className="text-[#0F172A] tabular-nums">{formatINR(totalAdvancePaid)}</strong>
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className={`w-3 h-3 rounded-full inline-block ${isOverBudget ? 'bg-[#b90538]' : 'bg-[#10B981]'}`} />
              <span className="text-slate-600">
                Balance Due Later: <strong className="text-[#0F172A] tabular-nums">{formatINR(totalRemainingDue)}</strong>
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#94A3B8]/50 inline-block" />
              <span className="text-slate-600">
                {isOverBudget ? 'Over Budget:' : 'Savings Buffer:'}{' '}
                <strong className={`tabular-nums ${isOverBudget ? 'text-[#b90538]' : 'text-[#0F172A]'}`}>
                  {formatINR(Math.abs(surplusBudget))}
                </strong>
              </span>
            </div>
          </div>
        </div>

        {/* 4 Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-[#F1F5F9]">
          <div className="p-3.5 bg-[#FAF9F6] rounded-xl border border-[#E2E8F0]">
            <span className="text-[11px] font-semibold text-slate-500 uppercase block">Total Expenses</span>
            <div className="text-lg font-bold text-[#0F172A] tabular-nums mt-0.5">{formatINR(totalAllocated)}</div>
            <span className="text-[11px] text-slate-500">
              {effectiveBudget > 0 ? Math.round((totalAllocated / effectiveBudget) * 100) : 0}% of total budget
            </span>
          </div>

          <div className="p-3.5 bg-[#FFF1F2] rounded-xl border border-[#FFE4E6]">
            <span className="text-[11px] font-semibold text-[#b90538] uppercase block">Already Paid</span>
            <div className="text-lg font-bold text-[#b90538] tabular-nums mt-0.5">{formatINR(totalAdvancePaid)}</div>
            <span className="text-[11px] text-[#5b4041]">Advance tokens</span>
          </div>

          <div className="p-3.5 bg-[#FAF9F6] rounded-xl border border-[#E2E8F0]">
            <span className="text-[11px] font-semibold text-slate-500 uppercase block">Remaining to Pay</span>
            <div className="text-lg font-bold text-[#0F172A] tabular-nums mt-0.5">{formatINR(totalRemainingDue)}</div>
            <span className="text-[11px] text-slate-500">Due before event day</span>
          </div>

          <div className={`p-3.5 rounded-xl border ${isOverBudget ? 'bg-[#FFF1F2] border-[#FFE4E6]' : 'bg-[#ECFDF5] border-emerald-200'}`}>
            <span className={`text-[11px] font-semibold uppercase block ${isOverBudget ? 'text-[#b90538]' : 'text-[#006947]'}`}>
              {isOverBudget ? 'Shortfall' : 'Emergency Buffer'}
            </span>
            <div className={`text-lg font-bold tabular-nums mt-0.5 ${isOverBudget ? 'text-[#b90538]' : 'text-[#006947]'}`}>
              {formatINR(Math.abs(surplusBudget))}
            </div>
            <span className={`text-[11px] ${isOverBudget ? 'text-[#5b4041]' : 'text-emerald-700'}`}>
              {isOverBudget ? 'Slide budget up or trim' : 'Money saved'}
            </span>
          </div>
        </div>
      </div>

      {/* Expense Table */}
      <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[#F1F5F9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-playfair text-lg font-bold text-[#0F172A]">
              Expense List ({filteredItems.length} items)
            </h3>
            <p className="text-xs text-slate-500">Pay more, edit amounts, or remove items anytime</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-1.5 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none"
            >
              <option value="All">All Categories</option>
              {BUDGET_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-1.5 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Fully Paid">Fully Paid</option>
              <option value="Advance Paid">Advance Paid</option>
              <option value="Payment Due">Payment Due</option>
              <option value="In Discussion">In Discussion</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF9F6] text-[#475569] border-b border-[#E2E8F0]">
                <th className="py-3 px-4 font-semibold">Item &amp; Vendor</th>
                <th className="py-3 px-3 font-semibold">Category</th>
                <th className="py-3 px-3 font-semibold text-right">Agreed Cost (₹)</th>
                <th className="py-3 px-3 font-semibold text-right">Paid (₹)</th>
                <th className="py-3 px-3 font-semibold text-right">Remaining (₹)</th>
                <th className="py-3 px-3 font-semibold">Due Date</th>
                <th className="py-3 px-3 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-xs text-slate-500">
                    No expenses found. Click &quot;Add Expense / Vendor&quot; to start tracking.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => {
                  const balanceDue = Math.max(0, item.allocatedAmount - item.advancePaid);
                  const isConfirmingDelete = confirmDeleteId === item.id;
                  return (
                    <tr key={item.id} className="hover:bg-[#FAF9F6] transition-colors">
                      <td className="py-3.5 px-4">
                        <strong className="text-xs font-semibold text-[#0F172A] block">{item.title}</strong>
                        <span className="text-[11px] text-slate-500 block">{item.vendorName}</span>
                      </td>
                      <td className="py-3.5 px-3 text-slate-600 font-medium">{item.category}</td>
                      <td className="py-3.5 px-3 text-right font-bold text-[#0F172A] tabular-nums">
                        {formatINR(item.allocatedAmount)}
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-[#D97706] tabular-nums">
                        {formatINR(item.advancePaid)}
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-slate-600 tabular-nums">
                        {formatINR(balanceDue)}
                      </td>
                      <td className="py-3.5 px-3 text-slate-600 tabular-nums whitespace-nowrap">
                        {item.dueDate}
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
                            item.status === 'Fully Paid'
                              ? 'bg-[#ECFDF5] text-[#047857]'
                              : item.status === 'Advance Paid'
                              ? 'bg-[#FEF3C7] text-[#B45309]'
                              : 'bg-[#F1F5F9] text-slate-700'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {balanceDue > 0 ? (
                            <button
                              onClick={() => {
                                setPaymentModalItem(item);
                                setPaymentAmountInput(
                                  Math.min(balanceDue, Math.round(item.allocatedAmount * 0.2)).toString()
                                );
                              }}
                              className="px-2.5 py-1 bg-[#FAF9F6] hover:bg-[#FFF1F2] text-[#b90538] border border-[#FFE4E6] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap"
                            >
                              Pay More
                            </button>
                          ) : (
                            <span className="text-[11px] text-[#047857] font-semibold flex items-center gap-1 pr-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                              <span>Cleared</span>
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => openEditModal(item)}
                            title="Edit expense"
                            aria-label={`Edit ${item.title}`}
                            className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-100 text-slate-600 transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>

                          {isConfirmingDelete ? (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteItem(item.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="px-2 py-1 rounded-lg bg-[#b90538] text-white text-[10px] font-bold"
                              >
                                Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2 py-1 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-semibold"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              title="Delete expense"
                              aria-label={`Delete ${item.title}`}
                              className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-500 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      {paymentModalItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPaymentModalItem(null)}
        >
          <div
            className="bg-white rounded-3xl border border-[#E2E8F0] p-6 max-w-md w-full shadow-2xl space-y-4 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#b90538]">Record Payment</span>
              <h3 className="font-playfair text-xl font-bold text-[#0F172A] mt-0.5">{paymentModalItem.title}</h3>
              <p className="text-xs text-slate-500">{paymentModalItem.vendorName}</p>
            </div>

            <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#E2E8F0] text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Total Amount:</span>
                <strong className="text-[#0F172A] tabular-nums">{formatINR(paymentModalItem.allocatedAmount)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Already Paid:</span>
                <strong className="text-[#D97706] tabular-nums">{formatINR(paymentModalItem.advancePaid)}</strong>
              </div>
              <div className="flex justify-between pt-1 border-t border-[#E2E8F0]">
                <span className="font-semibold text-slate-700">Remaining to Pay:</span>
                <strong className="text-[#b90538] tabular-nums">
                  {formatINR(Math.max(0, paymentModalItem.allocatedAmount - paymentModalItem.advancePaid))}
                </strong>
              </div>
            </div>

            <form onSubmit={handleConfirmPayment} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#0F172A] block">
                  Amount You Are Paying Now (₹ INR)
                </label>
                <input
                  type="number"
                  min="1"
                  max={Math.max(1, paymentModalItem.allocatedAmount - paymentModalItem.advancePaid)}
                  value={paymentAmountInput}
                  onChange={(e) => setPaymentAmountInput(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-sm font-semibold tabular-nums focus:outline-none focus:border-[#b90538]"
                  required
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPaymentModalItem(null)}
                  className="flex-1 py-2 border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] rounded-xl hover:bg-[#FAF9F6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-[#b90538] hover:bg-[#92002a] text-white text-xs font-bold rounded-xl shadow-xs"
                >
                  Save Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Expense Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl border border-[#E2E8F0] p-6 max-w-lg w-full shadow-2xl space-y-4 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#b90538]">
                {editingItem ? 'Edit Entry' : 'New Entry'}
              </span>
              <h3 className="font-playfair text-xl font-bold text-[#0F172A] mt-0.5">
                {editingItem ? 'Edit Wedding Expense' : 'Add Wedding Expense'}
              </h3>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-[#0F172A] block">Item Name / Service</label>
                <input
                  type="text"
                  placeholder="E.g., Reception Stage Flowers, Bridal Makeup, Car Rental"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:border-[#b90538]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-[#0F172A] block">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as VendorCategory)}
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs text-[#0F172A] focus:outline-none"
                  >
                    {BUDGET_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#0F172A] block">Vendor Name</label>
                  <input
                    type="text"
                    placeholder="E.g., Local flower decorator"
                    value={formVendor}
                    onChange={(e) => setFormVendor(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs text-[#0F172A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-[#0F172A] block">Total Cost (₹)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="75000"
                    value={formAllocated}
                    onChange={(e) => setFormAllocated(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs font-bold tabular-nums text-[#0F172A] focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#0F172A] block">Advance Paid (₹)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="25000"
                    value={formAdvance}
                    onChange={(e) => setFormAdvance(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs font-bold tabular-nums text-[#0F172A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#0F172A] block">Due Date</label>
                <input
                  type="date"
                  value={formDueDate}
                  onChange={(e) => setFormDueDate(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs text-[#0F172A] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#0F172A] block">Notes (optional)</label>
                <input
                  type="text"
                  placeholder="Any payment note or reminder"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs text-[#0F172A] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2 border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] rounded-xl hover:bg-[#FAF9F6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-[#b90538] hover:bg-[#92002a] text-white text-xs font-bold rounded-xl shadow-xs"
                >
                  {editingItem ? 'Update Expense' : 'Save Expense'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
