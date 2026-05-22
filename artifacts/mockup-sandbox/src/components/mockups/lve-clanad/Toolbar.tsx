import { useMemo, useState } from "react";
import {
  MdHistory,
  MdClose,
  MdAddCircle,
  MdPublish,
  MdCancel,
  MdDelete,
  MdLightbulb,
  MdFolderOpen,
  MdSearch,
  MdLogout,
} from "react-icons/md";
import "./_group.css";

type Cheque = {
  chequeNo: string;
  transferCompany: string;
  amount: string;
  loggedBy: string;
  date: string;
  deleted: "Y" | "N";
  deletedDate: string;
  deletedBy: string;
  assigned: "Y" | "N";
  assignedDate: string;
  assignedBy: string;
};

type DbHit = { chequeNo: string; date: string; amount: string; transferCompany: string };

const CHEQUE_DB: Record<string, DbHit> = {
  "232693": { chequeNo: "232693", date: "12/05/2026", amount: "12,450.00", transferCompany: "Liverpool Victoria Friendly Society Limited" },
  "232694": { chequeNo: "232694", date: "13/05/2026", amount: "3,200.50", transferCompany: "Aviva Life & Pensions UK Limited" },
  "232695": { chequeNo: "232695", date: "14/05/2026", amount: "8,775.00", transferCompany: "Legal & General Assurance Society" },
  "232696": { chequeNo: "232696", date: "15/05/2026", amount: "5,120.75", transferCompany: "Prudential Assurance Company Limited" },
  "232697": { chequeNo: "232697", date: "15/05/2026", amount: "9,980.00", transferCompany: "Standard Life Assurance Limited" },
};

const SEED: Cheque[] = [
  { chequeNo: "232693", transferCompany: "Liverpool Victoria Friendly Society Limited", amount: "12,450.00", loggedBy: "JSMITH", date: "12/05/2026", deleted: "N", deletedDate: "", deletedBy: "", assigned: "Y", assignedDate: "12/05/2026", assignedBy: "UAT1" },
  { chequeNo: "232694", transferCompany: "Aviva Life & Pensions UK Limited", amount: "3,200.50", loggedBy: "AKHAN", date: "13/05/2026", deleted: "N", deletedDate: "", deletedBy: "", assigned: "Y", assignedDate: "13/05/2026", assignedBy: "UAT2" },
  { chequeNo: "232695", transferCompany: "Legal & General Assurance Society", amount: "8,775.00", loggedBy: "JSMITH", date: "14/05/2026", deleted: "N", deletedDate: "", deletedBy: "", assigned: "Y", assignedDate: "14/05/2026", assignedBy: "UAT3" },
];

const COMPANIES = [
  "Liverpool Victoria Friendly Society Limited",
  "LV= General Insurance Group",
  "LV= Asset Management",
  "LV= Life Services Limited",
  "Allianz Holdings plc",
];

type IconButtonProps = {
  title: string;
  onClick?: () => void;
  disabled?: boolean;
  icon: React.ReactNode;
};

function IconBtn({ title, onClick, disabled, icon }: IconButtonProps) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      disabled={disabled}
      className="lve-btn lve-btn-secondary lve-btn-sm !px-3"
    >
      {icon}
    </button>
  );
}

function PanelCloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      title="Close"
      className="inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors hover:bg-[#d72714] hover:text-white"
      style={{ color: "var(--color-lve-dark-navy)" }}
    >
      <MdClose size={20} />
    </button>
  );
}

function CompanySelectionModal({ open, onClose, onSelect }: { open: boolean; onClose: () => void; onSelect: (name: string) => void }) {
  if (!open) return null;
  return (
    <div className="lve-root fixed inset-0 z-[65] flex items-center justify-center bg-black/40 p-6">
      <div className="lve-panel w-[560px] max-w-full">
        <div className="lve-panel-header">
          <span>Change Company</span>
          <PanelCloseButton onClose={onClose} />
        </div>
        <div className="lve-panel-body flex flex-col gap-4">
          <p className="font-body text-[16px]" style={{ fontFamily: "var(--font-body)", color: "var(--color-lve-body)" }}>
            Select the company this cheque should be assigned to:
          </p>
          <div className="rounded-[8px] divide-y overflow-hidden" style={{ border: "1px solid #e3e6ea" }}>
            {COMPANIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  onSelect(c);
                  onClose();
                }}
                className="w-full text-left px-4 py-3 text-[16px] transition-colors hover:bg-[#05579B] hover:text-white"
                style={{ fontFamily: "var(--font-body)", color: "var(--color-lve-body)" }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoDialog({
  open,
  message,
  variant,
  onYes,
  onNo,
  onOk,
}: {
  open: boolean;
  message: string;
  variant: "confirm" | "info";
  onYes?: () => void;
  onNo?: () => void;
  onOk?: () => void;
}) {
  if (!open) return null;
  const width = variant === "confirm" ? 460 : 480;
  return (
    <div className="lve-root fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-6">
      <div className="lve-panel" style={{ width, maxWidth: "100%" }}>
        <div className="lve-panel-header">
          <span>Information</span>
          <PanelCloseButton onClose={variant === "info" ? (onOk ?? (() => {})) : (onNo ?? (() => {}))} />
        </div>
        <div className="lve-panel-body flex flex-col gap-6">
          <p className="text-[16px]" style={{ fontFamily: "var(--font-body)", color: "var(--color-lve-body)" }}>
            {message}
          </p>
          <div className="flex items-center justify-center gap-3">
            {variant === "confirm" ? (
              <>
                <button type="button" className="lve-btn lve-btn-sm min-w-[120px]" onClick={onYes}>
                  Yes
                </button>
                <button type="button" className="lve-btn lve-btn-secondary lve-btn-sm min-w-[120px]" onClick={onNo}>
                  No
                </button>
              </>
            ) : (
              <button type="button" className="lve-btn lve-btn-sm min-w-[120px]" onClick={onOk}>
                OK
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChequeLoggerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [cheques, setCheques] = useState<Cheque[]>(SEED);
  const [selected, setSelected] = useState<number | null>(null);
  const [findValue, setFindValue] = useState("");
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState<Partial<Cheque>>({});
  const [posted, setPosted] = useState<{ date: string; amount: string; transferCompany: string }>({ date: "", amount: "", transferCompany: "" });
  const [info, setInfo] = useState<string | null>(null);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Cheque | null>(null);
  const [companyName, setCompanyName] = useState("Liverpool Victoria Friendly Society Limited");

  const lastChequeNo = useMemo(() => {
    const nums = cheques.map((c) => Number(c.chequeNo)).filter((n) => Number.isFinite(n));
    return nums.length ? Math.max(...nums) : 232695;
  }, [cheques]);

  function addCheque(c: Cheque) {
    setCheques((prev) => [...prev, c]);
  }

  function markChequeDeleted(chequeNo: string, deletedBy: string) {
    const today = new Date().toLocaleDateString("en-GB");
    setCheques((prev) =>
      prev.map((c) =>
        c.chequeNo === chequeNo
          ? { ...c, deleted: "Y", deletedDate: today, deletedBy }
          : c,
      ),
    );
  }

  function startNew() {
    setDraft({
      chequeNo: String(lastChequeNo + 1),
      date: new Date().toLocaleDateString("en-GB"),
      loggedBy: "JSMITH",
    });
    setPosted({ date: "", amount: "", transferCompany: "" });
    setCreating(true);
  }

  function cancelNew() {
    setPosted({ date: "", amount: "", transferCompany: "" });
    setDraft({});
    setCreating(false);
  }

  function postCheque() {
    const no = (draft.chequeNo ?? "").trim();
    if (!no) {
      setInfo("Please enter a Cheque No before posting.");
      return;
    }
    const hit = CHEQUE_DB[no];
    if (!hit) {
      setPosted({ date: "", amount: "", transferCompany: "" });
      setInfo(`No cheque found in database for Cheque No ${no}.`);
      return;
    }
    if (cheques.some((c) => c.chequeNo === no)) {
      setInfo(`Cheque No ${no} has already been logged.`);
      return;
    }
    setPosted(hit);
    const today = new Date().toLocaleDateString("en-GB");
    const newCheque: Cheque = {
      chequeNo: no,
      loggedBy: "JSMITH",
      date: hit.date,
      amount: hit.amount,
      transferCompany: hit.transferCompany,
      deleted: "N",
      deletedDate: "",
      deletedBy: "",
      assigned: "Y",
      assignedDate: today,
      assignedBy: "UAT1",
    };
    addCheque(newCheque);
    setSelected(cheques.length);
    setCreating(false);
    setDraft({});
  }

  function performDelete() {
    if (!confirmDelete) return;
    markChequeDeleted(confirmDelete.chequeNo, "UAT1");
    setConfirmDelete(null);
  }

  function runFind() {
    const q = findValue.trim().toLowerCase();
    if (!q) return;
    const idx = cheques.findIndex((c) => c.chequeNo.toLowerCase().includes(q));
    if (idx >= 0) setSelected(idx);
  }

  if (!open) return null;

  const fillerCount = 6;
  const cols: { key: string; label: string; width: string; align?: "left" | "right" }[] = [
    { key: "chequeNo", label: "CHEQNO", width: "90px" },
    { key: "transferCompany", label: "TRANSFERCOMPANY", width: "auto" },
    { key: "amount", label: "AMOUNT", width: "110px", align: "right" },
    { key: "loggedBy", label: "LOGGEDBY", width: "100px" },
    { key: "date", label: "DATELOGGED", width: "120px" },
    { key: "deleted", label: "DELETED", width: "90px" },
    { key: "deletedDate", label: "DELETEDDATE", width: "130px" },
    { key: "deletedBy", label: "DELETEDBY", width: "105px" },
    { key: "assigned", label: "ASSIGNED", width: "95px" },
    { key: "assignedDate", label: "ASSIGNEDDATE", width: "130px" },
    { key: "assignedBy", label: "ASSIGNEDBY", width: "110px" },
  ];

  return (
    <div className="lve-root fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-6">
      <div className="lve-panel w-[1200px] max-w-full max-h-[92vh] flex flex-col">
        <div className="lve-panel-header">
          <span>Cheque Logger</span>
          <PanelCloseButton onClose={onClose} />
        </div>

        <div className="lve-panel-body overflow-auto flex flex-col gap-6">
          {/* Top action row */}
          <div className="flex items-center gap-2 flex-wrap">
            <input
              readOnly
              value="225810"
              className="lve-input"
              style={{ width: 140 }}
              title="Policy No"
            />
            <IconBtn title="Add Cheque" icon={<MdAddCircle size={18} />} onClick={startNew} disabled={creating} />
            <IconBtn title="Post Cheque" icon={<MdPublish size={18} />} onClick={postCheque} disabled={!creating} />
            <IconBtn title="Cancel" icon={<MdCancel size={18} />} onClick={cancelNew} disabled={!creating} />
            <IconBtn
              title="Delete"
              icon={<MdDelete size={18} />}
              disabled={creating || selected === null}
              onClick={() => {
                if (selected !== null) setConfirmDelete(cheques[selected]);
              }}
            />
            <IconBtn title="Change Company" icon={<MdLightbulb size={18} />} onClick={() => setCompanyOpen(true)} />
            <IconBtn title="Open" icon={<MdFolderOpen size={18} />} onClick={() => {}} />
            <input readOnly value={companyName} className="lve-input flex-1 min-w-[260px]" title="Company" />
          </div>

          {/* Header fields row */}
          <div className="flex items-end gap-4 flex-wrap">
            <div>
              <label className="lve-label">Cheque No</label>
              <input
                className="lve-input"
                style={{ width: 140 }}
                value={creating ? (draft.chequeNo ?? "") : ""}
                onChange={(e) => setDraft((d) => ({ ...d, chequeNo: e.target.value }))}
                readOnly={!creating}
              />
            </div>
            <div>
              <label className="lve-label">Date</label>
              <input className="lve-input" style={{ width: 140 }} value={posted.date} disabled />
            </div>
            <div>
              <label className="lve-label">Amount</label>
              <input className="lve-input text-right" style={{ width: 160 }} value={posted.amount} disabled />
            </div>
            <div className="flex-1 min-w-[260px]">
              <label className="lve-label">Transfer Company</label>
              <input className="lve-input w-full" value={posted.transferCompany} disabled />
            </div>
          </div>

          {/* Data grid */}
          <div className="overflow-x-auto">
            <table className="lve-grid">
              <thead>
                <tr>
                  {cols.map((c) => (
                    <th key={c.key} style={{ width: c.width, textAlign: c.align ?? "left" }}>
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cheques.map((row, i) => (
                  <tr
                    key={`${row.chequeNo}-${i}`}
                    className={`cursor-pointer ${selected === i ? "lve-row-selected" : ""}`}
                    onClick={() => setSelected(i)}
                  >
                    {cols.map((c) => {
                      const v = (row as unknown as Record<string, string>)[c.key] ?? "";
                      return (
                        <td key={c.key} style={{ textAlign: c.align ?? "left" }}>
                          {v}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                {Array.from({ length: fillerCount }).map((_, i) => (
                  <tr key={`filler-${i}`} className="lve-row-empty">
                    {cols.map((c) => (
                      <td key={c.key}>&nbsp;</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Find row */}
          <div className="flex items-center gap-3 pt-1">
            <input
              className="lve-input"
              style={{ width: 220 }}
              placeholder="Cheque No"
              value={findValue}
              onChange={(e) => setFindValue(e.target.value)}
            />
            <button type="button" className="lve-btn lve-btn-secondary lve-btn-sm" onClick={runFind} title="Find Cheque">
              <MdSearch size={18} />
              <span>Find Cheque</span>
            </button>
          </div>
        </div>
      </div>

      <CompanySelectionModal
        open={companyOpen}
        onClose={() => setCompanyOpen(false)}
        onSelect={(name) => setCompanyName(name)}
      />
      <InfoDialog
        open={!!confirmDelete}
        variant="confirm"
        message={confirmDelete ? `Remove this Cheque ${confirmDelete.chequeNo} from the Log?` : ""}
        onYes={performDelete}
        onNo={() => setConfirmDelete(null)}
      />
      <InfoDialog
        open={info !== null}
        variant="info"
        message={info ?? ""}
        onOk={() => setInfo(null)}
      />
    </div>
  );
}

function Header() {
  return (
    <header
      className="w-full flex items-center"
      style={{ background: "var(--color-lve-navy)", color: "#ffffff", height: 72 }}
    >
      <div className="flex items-center gap-6 px-[48px]">
        <div className="flex items-baseline gap-0.5 lve-livvic" style={{ fontFamily: "var(--font-sans)" }}>
          <span className="text-[28px] font-bold leading-none text-white">LV</span>
          <span className="text-[28px] font-bold leading-none" style={{ color: "#00b140" }}>=</span>
        </div>
        <button
          type="button"
          className="lve-btn-ghost inline-flex items-center gap-2 text-white text-[14px] px-3 py-1 rounded-full hover:bg-white/10"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <MdLogout size={16} />
          <span>Logout</span>
        </button>
        <div className="w-px h-8 bg-white/30" />
        <div className="text-[18px] font-semibold" style={{ fontFamily: "var(--font-sans)" }}>
          CLANAD — Policy Workspace
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer
      className="w-full bg-white border-t mt-auto px-[48px] py-6 flex items-center justify-between"
      style={{ borderColor: "#e3e6ea" }}
    >
      <div className="flex items-baseline gap-0.5" style={{ fontFamily: "var(--font-sans)" }}>
        <span className="text-[22px] font-bold leading-none" style={{ color: "var(--color-lve-navy)" }}>LV</span>
        <span className="text-[22px] font-bold leading-none" style={{ color: "#00b140" }}>=</span>
      </div>
      <div className="text-[12px]" style={{ color: "var(--color-lve-body)", fontFamily: "var(--font-body)" }}>
        Liverpool Victoria Financial Services Limited · County Gates, Bournemouth BH1 2NF
      </div>
    </footer>
  );
}

export function Toolbar() {
  const [editing, setEditing] = useState(false);
  const [logOpen, setLogOpen] = useState(false);

  const buttons: { label: string; onClick?: () => void; disabled?: boolean }[] = [
    { label: "New App" },
    { label: "New Quote" },
    { label: "Sim App" },
    { label: editing ? "Save" : "Edit", onClick: () => setEditing((v) => !v) },
    { label: "Cancel", disabled: !editing, onClick: () => setEditing(false) },
    { label: "Search" },
  ];
  const trailing: { label: string }[] = [
    { label: "CRS" },
    { label: "Reports" },
    { label: "Company" },
  ];

  return (
    <div className="lve-root min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 px-[48px] py-8">
        <div className="lve-panel">
          <div className="lve-panel-header">
            <span>Policy 225810 — Mr A Sample</span>
            <span className="text-[14px] font-normal" style={{ color: editing ? "var(--color-lve-error)" : "var(--color-lve-link)", fontFamily: "var(--font-body)" }}>
              {editing ? "Edit Mode" : "View Mode"}
            </span>
          </div>
          <div className="lve-panel-body">
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {buttons.map((b) => (
                <button
                  key={b.label}
                  type="button"
                  title={b.label}
                  disabled={b.disabled}
                  onClick={b.onClick}
                  className="lve-btn lve-btn-secondary lve-btn-sm"
                >
                  <span>{b.label}</span>
                </button>
              ))}
              <button
                type="button"
                title="Log"
                disabled={editing}
                onClick={() => setLogOpen(true)}
                className="lve-btn lve-btn-secondary lve-btn-sm"
              >
                <MdHistory size={18} />
                <span>Log</span>
              </button>
              {trailing.map((b) => (
                <button
                  key={b.label}
                  type="button"
                  title={b.label}
                  className="lve-btn lve-btn-secondary lve-btn-sm"
                >
                  <span>{b.label}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-x-6 gap-y-5">
              {[
                { l: "Policy No", v: "225810" },
                { l: "Policyholder", v: "Mr A Sample" },
                { l: "Status", v: "In Force" },
                { l: "Plan", v: "LV= Flexible Guarantee Bond" },
                { l: "Premium", v: "£250.00 monthly" },
                { l: "Inception", v: "01/03/2018" },
              ].map((f) => (
                <div key={f.l}>
                  <label className="lve-label">{f.l}</label>
                  <input className="lve-input w-full" value={f.v} disabled />
                </div>
              ))}
            </div>
          </div>
        </div>

        <ChequeLoggerModal open={logOpen} onClose={() => setLogOpen(false)} />
      </main>

      <Footer />
    </div>
  );
}

export default Toolbar;
