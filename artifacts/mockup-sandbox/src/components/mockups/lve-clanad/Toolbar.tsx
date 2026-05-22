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
      className={`lve-btn lve-btn-secondary lve-btn-sm !px-2 ${disabled ? "opacity-40 cursor-not-allowed" : ""}`}
    >
      {icon}
    </button>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="lve-livvic block text-[13px] font-semibold mb-1" style={{ color: "#0d2c41" }}>
      {children}
    </label>
  );
}

function CompanySelectionModal({ open, onClose, onSelect }: { open: boolean; onClose: () => void; onSelect: (name: string) => void }) {
  if (!open) return null;
  return (
    <div className="lve-root fixed inset-0 z-[65] flex items-center justify-center bg-black/40 p-6">
      <div className="lve-panel w-[520px] max-w-full">
        <div className="lve-panel-header">
          <span>Change Company</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-7 h-7 rounded-[4px] hover:bg-[#d72714] hover:text-white"
            style={{ color: "#ffffff" }}
            title="Close"
          >
            <MdClose size={18} />
          </button>
        </div>
        <div className="lve-panel-body flex flex-col gap-2">
          <p className="text-[13px]" style={{ color: "#3d3d3d" }}>
            Select the company this cheque should be assigned to:
          </p>
          <div className="border rounded-[3px] divide-y" style={{ borderColor: "#c7d0d8" }}>
            {COMPANIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  onSelect(c);
                  onClose();
                }}
                className="w-full text-left px-3 py-2 text-[13px] hover:bg-[#003578] hover:text-white transition-colors"
                style={{ color: "#0d2c41" }}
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
  const width = variant === "confirm" ? 420 : 440;
  return (
    <div className="lve-root fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-6">
      <div className="lve-panel" style={{ width, maxWidth: "100%" }}>
        <div className="lve-panel-header">
          <span>Information</span>
          <button
            type="button"
            onClick={variant === "info" ? onOk : onNo}
            className="inline-flex items-center justify-center w-7 h-7 rounded-[4px] hover:bg-[#d72714] hover:text-white"
            title="Close"
          >
            <MdClose size={18} />
          </button>
        </div>
        <div className="lve-panel-body flex flex-col gap-4">
          <p className="text-[14px]" style={{ color: "#3d3d3d", fontFamily: "Mulish, system-ui, sans-serif" }}>
            {message}
          </p>
          <div className="flex items-center justify-center gap-3 pt-1">
            {variant === "confirm" ? (
              <>
                <button type="button" className="lve-btn lve-btn-sm min-w-[100px] justify-center" onClick={onYes}>
                  Yes
                </button>
                <button type="button" className="lve-btn lve-btn-secondary lve-btn-sm min-w-[100px] justify-center" onClick={onNo}>
                  No
                </button>
              </>
            ) : (
              <button type="button" className="lve-btn lve-btn-sm min-w-[100px] justify-center" onClick={onOk}>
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

  const fillerCount = Math.max(0, 6);
  const cols: { key: string; label: string; width: string; align?: "left" | "right" }[] = [
    { key: "chequeNo", label: "CHEQNO", width: "80px" },
    { key: "transferCompany", label: "TRANSFERCOMPANY", width: "auto" },
    { key: "amount", label: "AMOUNT", width: "90px", align: "right" },
    { key: "loggedBy", label: "LOGGEDBY", width: "85px" },
    { key: "date", label: "DATELOGGED", width: "105px" },
    { key: "deleted", label: "DELETED", width: "75px" },
    { key: "deletedDate", label: "DELETEDDATE", width: "110px" },
    { key: "deletedBy", label: "DELETEDBY", width: "90px" },
    { key: "assigned", label: "ASSIGNED", width: "80px" },
    { key: "assignedDate", label: "ASSIGNEDDATE", width: "110px" },
    { key: "assignedBy", label: "ASSIGNEDBY", width: "95px" },
  ];

  return (
    <div className="lve-root fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-6">
      <div className="lve-panel w-[1200px] max-w-full max-h-[90vh] flex flex-col">
        <div className="lve-panel-header">
          <span>Cheque Logger</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-7 h-7 rounded-[4px] hover:bg-[#d72714] hover:text-white"
            title="Close"
          >
            <MdClose size={18} />
          </button>
        </div>

        <div className="lve-panel-body overflow-auto flex flex-col gap-4">
          {/* Top action row */}
          <div className="flex items-center gap-2">
            <input
              readOnly
              value="225810"
              className="lve-input !text-[14px]"
              style={{ width: 120 }}
              title="Policy No"
            />
            <IconBtn title="Add Cheque" icon={<MdAddCircle size={16} />} onClick={startNew} disabled={creating} />
            <IconBtn title="Post Cheque" icon={<MdPublish size={16} />} onClick={postCheque} disabled={!creating} />
            <IconBtn title="Cancel" icon={<MdCancel size={16} />} onClick={cancelNew} disabled={!creating} />
            <IconBtn
              title="Delete"
              icon={<MdDelete size={16} />}
              disabled={creating || selected === null}
              onClick={() => {
                if (selected !== null) setConfirmDelete(cheques[selected]);
              }}
            />
            <IconBtn title="Change Company" icon={<MdLightbulb size={16} />} onClick={() => setCompanyOpen(true)} />
            <IconBtn title="Open" icon={<MdFolderOpen size={16} />} onClick={() => {}} />
            <input readOnly value={companyName} className="lve-input flex-1 !text-[14px]" title="Company" />
          </div>

          {/* Header fields row */}
          <div className="flex items-end gap-3">
            <div>
              <FieldLabel>Cheque No</FieldLabel>
              <input
                className="lve-input"
                style={{ width: 120 }}
                value={creating ? (draft.chequeNo ?? "") : ""}
                onChange={(e) => setDraft((d) => ({ ...d, chequeNo: e.target.value }))}
                readOnly={!creating}
              />
            </div>
            <div>
              <FieldLabel>Date</FieldLabel>
              <input className="lve-input" style={{ width: 120 }} value={posted.date} disabled />
            </div>
            <div>
              <FieldLabel>Amount</FieldLabel>
              <input className="lve-input text-right" style={{ width: 140 }} value={posted.amount} disabled />
            </div>
            <div className="flex-1">
              <FieldLabel>Transfer Company</FieldLabel>
              <input className="lve-input w-full" value={posted.transferCompany} disabled />
            </div>
          </div>

          {/* Data grid */}
          <div className="overflow-x-auto">
            <table className="lve-grid w-full text-[12px]">
              <thead>
                <tr>
                  {cols.map((c) => (
                    <th key={c.key} style={{ width: c.width, textAlign: c.align ?? "left" }} className="!px-2">
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cheques.map((row, i) => (
                  <tr
                    key={`${row.chequeNo}-${i}`}
                    className={selected === i ? "lve-row-selected cursor-pointer" : "cursor-pointer"}
                    onClick={() => setSelected(i)}
                  >
                    {cols.map((c) => {
                      const v = (row as unknown as Record<string, string>)[c.key] ?? "";
                      return (
                        <td key={c.key} style={{ textAlign: c.align ?? "left" }} className="!px-2">
                          {v}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                {Array.from({ length: fillerCount }).map((_, i) => (
                  <tr key={`filler-${i}`} className="lve-row-empty">
                    {cols.map((c) => (
                      <td key={c.key} className="!px-2">
                        &nbsp;
                      </td>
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
              style={{ width: 180 }}
              placeholder="Cheque No"
              value={findValue}
              onChange={(e) => setFindValue(e.target.value)}
            />
            <button type="button" className="lve-btn lve-btn-secondary lve-btn-sm" onClick={runFind} title="Find Cheque">
              <MdSearch size={16} />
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

export function Toolbar() {
  const [editing, setEditing] = useState(false);
  const [logOpen, setLogOpen] = useState(false);

  const buttons: { label: string; primary?: boolean; toggle?: boolean; onClick?: () => void; disabled?: boolean }[] = [
    { label: "New App" },
    { label: "New Quote" },
    { label: "Sim App" },
    { label: editing ? "Save" : "Edit", toggle: true, onClick: () => setEditing((v) => !v) },
    { label: "Cancel", disabled: !editing, onClick: () => setEditing(false) },
    { label: "Search" },
  ];
  const trailing: { label: string }[] = [
    { label: "CRS" },
    { label: "Reports" },
    { label: "Company" },
  ];

  return (
    <div className="lve-root min-h-screen w-full" style={{ background: "var(--lve-bg)" }}>
      <header
        className="w-full px-6 py-3 flex items-center justify-between border-b"
        style={{ background: "var(--lve-header-bg)", color: "var(--lve-accent)", borderColor: "#d4dcd6" }}
      >
        <div className="flex items-center gap-3">
          <div className="lve-livvic font-bold text-[22px] tracking-tight flex items-baseline" style={{ color: "#1a1a1a" }}>
            <span>LV</span>
            <span style={{ color: "var(--lve-primary)" }}>=</span>
          </div>
          <div className="w-px h-6" style={{ background: "#d4dcd6" }} />
          <div className="lve-livvic font-semibold text-[14px] tracking-wide" style={{ color: "var(--lve-accent)" }}>
            CLANAD
          </div>
        </div>
        <div className="text-[12px]" style={{ color: "#5a6b60" }}>Policy 225810 · JSMITH</div>
      </header>

      <main className="px-6 py-6">
        <div className="lve-panel">
          <div className="lve-panel-header">
            <span>Policy Workspace</span>
            <span className="text-[12px] opacity-80">{editing ? "Edit Mode" : "View Mode"}</span>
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
                  className={`lve-btn lve-btn-secondary lve-btn-sm ${b.disabled ? "opacity-40 cursor-not-allowed" : ""}`}
                >
                  <span>{b.label}</span>
                </button>
              ))}
              <button
                type="button"
                title="Log"
                disabled={editing}
                onClick={() => setLogOpen(true)}
                className={`lve-btn lve-btn-secondary lve-btn-sm ${editing ? "opacity-40 cursor-not-allowed" : ""}`}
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

            <div
              className="grid grid-cols-3 gap-4 text-[13px]"
              style={{ color: "#0d2c41" }}
            >
              {[
                { l: "Policy No", v: "225810" },
                { l: "Policyholder", v: "Mr A Sample" },
                { l: "Status", v: "In Force" },
                { l: "Plan", v: "LV= Flexible Guarantee Bond" },
                { l: "Premium", v: "£250.00 monthly" },
                { l: "Inception", v: "01/03/2018" },
              ].map((f) => (
                <div key={f.l}>
                  <div className="lve-livvic font-semibold text-[12px] mb-1" style={{ color: "#0d2c41" }}>
                    {f.l}
                  </div>
                  <div className="lve-input w-full flex items-center" style={{ background: "#eef1f4" }}>
                    {f.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ChequeLoggerModal open={logOpen} onClose={() => setLogOpen(false)} />
      </main>
    </div>
  );
}

export default Toolbar;
