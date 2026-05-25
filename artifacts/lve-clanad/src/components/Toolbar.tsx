import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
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
  MdCheck,
  MdNoteAdd,
  MdRequestQuote,
  MdScience,
  MdEdit,
  MdAssessment,
  MdDescription,
  MdBusiness,
} from "react-icons/md";

const LOGO_SRC = `${import.meta.env.BASE_URL}images/lv-logo.png`;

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

type CompanyDetail = {
  name: string;
  names: string[];
  address: string[];
  postcode: string;
  telephone: string;
  fax: string;
  email: string;
  webSite: string;
  ourContact: string;
  theirContact: string;
};

const COMPANY_DETAILS: CompanyDetail[] = [
  {
    name: "Liverpool Victoria Friendly Society Limited",
    names: [
      "Liverpool Victoria Friendly Society Limited",
      "Liverpool Victoria Friendly Society Limited",
      "LV=",
    ],
    address: ["Keynes House", "Tilehouse Street", "Hitchin", "Herts"],
    postcode: "SG5 2DX",
    telephone: "08001691111",
    fax: "08702430078",
    email: "",
    webSite: "",
    ourContact: "",
    theirContact: "",
  },
  {
    name: "LV= General Insurance Group",
    names: ["LV= General Insurance Group Limited"],
    address: ["County Gates", "Bournemouth"],
    postcode: "BH1 2NF",
    telephone: "08001234567",
    fax: "",
    email: "",
    webSite: "www.lv.com",
    ourContact: "",
    theirContact: "",
  },
  {
    name: "LV= Asset Management",
    names: ["LV= Asset Management Limited"],
    address: ["County Gates", "Bournemouth"],
    postcode: "BH1 2NF",
    telephone: "08001234568",
    fax: "",
    email: "",
    webSite: "www.lv.com",
    ourContact: "",
    theirContact: "",
  },
  {
    name: "LV= Life Services Limited",
    names: ["LV= Life Services Limited"],
    address: ["County Gates", "Bournemouth"],
    postcode: "BH1 2NF",
    telephone: "08001234569",
    fax: "",
    email: "",
    webSite: "www.lv.com",
    ourContact: "",
    theirContact: "",
  },
  {
    name: "Allianz Holdings plc",
    names: ["Allianz Holdings plc"],
    address: ["57 Ladymead", "Guildford", "Surrey"],
    postcode: "GU1 1DB",
    telephone: "01483552000",
    fax: "",
    email: "",
    webSite: "www.allianz.co.uk",
    ourContact: "",
    theirContact: "",
  },
];

const COMPANIES = COMPANY_DETAILS.map((c) => c.name);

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
      className="lve-btn lve-btn-secondary lve-btn-sm !w-9 !h-9 !p-0 !rounded-full"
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

function CompanySelectionModal({
  open,
  onClose,
  onSelect,
  initialName,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (name: string) => void;
  initialName?: string;
}) {
  const initialIdx = Math.max(0, COMPANY_DETAILS.findIndex((c) => c.name === initialName));
  const [selectedIdx, setSelectedIdx] = useState<number>(initialIdx === -1 ? 0 : initialIdx);

  useEffect(() => {
    if (open) {
      const idx = COMPANY_DETAILS.findIndex((c) => c.name === initialName);
      setSelectedIdx(idx === -1 ? 0 : idx);
    }
  }, [open, initialName]);

  if (!open) return null;

  const detail = COMPANY_DETAILS[selectedIdx] ?? COMPANY_DETAILS[0];
  const VISIBLE_ROWS = 5;
  const fillerRows = Math.max(0, VISIBLE_ROWS - COMPANY_DETAILS.length);

  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--font-sans)",
    fontSize: 13,
    fontWeight: 700,
    color: "var(--color-lve-dark-navy)",
    letterSpacing: "0.02em",
  };
  const valueStyle: React.CSSProperties = {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--color-lve-body)",
  };

  function Row({ label, children }: { label: string; children: React.ReactNode }) {
    return (
      <div className="grid grid-cols-[110px_1fr] gap-3 items-start">
        <div style={labelStyle}>{label}</div>
        <div style={valueStyle}>{children}</div>
      </div>
    );
  }

  return (
    <div className="lve-root fixed inset-0 z-[65] flex items-center justify-center p-6" style={{ background: "rgba(0,0,0,0.2)" }}>
      <div className="lve-panel w-[720px] max-w-full">
        <div className="lve-panel-header">
          <span>Company Selection</span>
          <PanelCloseButton onClose={onClose} />
        </div>
        <div className="lve-panel-body flex flex-col gap-5">
          <div style={labelStyle}>Select a Company From The List Below</div>

          <div className="rounded-[8px] overflow-hidden" style={{ border: "1px solid #e3e6ea" }}>
            {COMPANY_DETAILS.map((c, i) => {
              const selected = i === selectedIdx;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className="w-full text-left px-4 py-2 text-[14px] transition-colors block"
                  style={{
                    fontFamily: "var(--font-body)",
                    background: selected ? "var(--color-lve-navy)" : "#ffffff",
                    color: selected ? "#ffffff" : "var(--color-lve-body)",
                    borderTop: i === 0 ? "none" : "1px solid #e3e6ea",
                    minHeight: 34,
                  }}
                >
                  {selected ? c.name : "\u00A0"}
                </button>
              );
            })}
            {Array.from({ length: fillerRows }).map((_, i) => (
              <div
                key={`filler-${i}`}
                style={{
                  background: "#ffffff",
                  borderTop: "1px solid #e3e6ea",
                  minHeight: 34,
                }}
              />
            ))}
          </div>

          <div>
            <div style={{ ...labelStyle, marginBottom: 8 }}>Company Details</div>
            <div
              className="rounded-[8px] p-4 grid grid-cols-2 gap-x-8 gap-y-3"
              style={{ border: "1px solid #e3e6ea" }}
            >
              <Row label="NAMES">
                {detail.names.map((n, i) => (
                  <div key={i}>{n}</div>
                ))}
              </Row>
              <Row label="TELEPHONE">{detail.telephone || "\u00A0"}</Row>

              <Row label="ADDRESS">
                {detail.address.map((a, i) => (
                  <div key={i}>{a}</div>
                ))}
              </Row>
              <div className="flex flex-col gap-3">
                <Row label="FAX">{detail.fax || "\u00A0"}</Row>
                <Row label="EMAIL">{detail.email || "\u00A0"}</Row>
                <Row label="WEB SITE">{detail.webSite || "\u00A0"}</Row>
              </div>

              <Row label="POSTCODE">{detail.postcode || "\u00A0"}</Row>
              <div className="flex flex-col gap-3">
                <Row label="OUR CONTACT">{detail.ourContact || "\u00A0"}</Row>
                <Row label="THEIR CONTACT">{detail.theirContact || "\u00A0"}</Row>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              className="lve-btn lve-btn-sm min-w-[110px]"
              onClick={() => {
                onSelect(detail.name);
                onClose();
              }}
            >
              <MdCheck size={16} />
              <span>OK</span>
            </button>
            <button
              type="button"
              className="lve-btn lve-btn-secondary lve-btn-sm min-w-[110px]"
              onClick={onClose}
            >
              <MdClose size={16} />
              <span>Cancel</span>
            </button>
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
    <div className="lve-root fixed inset-0 z-[70] flex items-center justify-center p-6" style={{ background: "rgba(0,0,0,0.2)" }}>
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
    <div className="lve-root fixed inset-0 z-[60] flex items-center justify-center p-6" style={{ background: "rgba(0,0,0,0.2)" }}>
      <div className="lve-panel w-[1200px] max-w-full max-h-[92vh] flex flex-col">
        <div className="lve-panel-header">
          <span>Cheque Logger</span>
          <PanelCloseButton onClose={onClose} />
        </div>

        <div className="lve-panel-body overflow-auto flex flex-col gap-6">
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
              disabled={creating}
              onClick={() => {
                const target = selected !== null ? cheques[selected] : cheques[cheques.length - 1];
                if (target) setConfirmDelete(target);
              }}
            />
            <IconBtn title="Change Company" icon={<MdLightbulb size={18} />} onClick={() => setCompanyOpen(true)} />
            <IconBtn title="Open" icon={<MdFolderOpen size={18} />} onClick={() => {}} />
            <input readOnly value={companyName} className="lve-input flex-1 min-w-[260px]" title="Company" />
          </div>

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
        initialName={companyName}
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
      <div className="flex items-center gap-6 px-[142px] w-full">
        <img
          src={LOGO_SRC}
          alt="LV="
          className="w-auto block"
          style={{ height: 24, objectFit: "contain" }}
        />
        <div className="w-px h-8 bg-white/30" />
        <div className="text-[30px] font-normal" style={{ fontFamily: "var(--font-sans)" }}>
          Client Annuity Administration System
        </div>
        <button
          type="button"
          className="lve-btn lve-btn-sm ml-auto"
        >
          <MdLogout size={16} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer
      className="w-full bg-white border-t mt-auto px-[142px] py-6 flex items-center justify-between sticky bottom-0 z-40"
      style={{ borderColor: "#e3e6ea" }}
    >
      <img
        src={LOGO_SRC}
        alt="LV="
        className="w-auto block"
        style={{ height: 24, objectFit: "contain" }}
      />
      <div className="text-[12px]" style={{ color: "var(--color-lve-body)", fontFamily: "var(--font-body)" }}>
        Liverpool Victoria Financial Services Limited · County Gates, Bournemouth BH1 2NF
      </div>
    </footer>
  );
}

export function Toolbar() {
  const [logOpen, setLogOpen] = useState(false);

  type ToolbarBtn = { label: string; disabled?: boolean; Icon: ComponentType<{ size?: number }> };
  const buttons: ToolbarBtn[] = [
    { label: "New App", disabled: true, Icon: MdNoteAdd },
    { label: "New Quote", disabled: true, Icon: MdRequestQuote },
    { label: "Sim App", disabled: true, Icon: MdScience },
    { label: "Edit", disabled: true, Icon: MdEdit },
    { label: "Cancel", disabled: true, Icon: MdCancel },
    { label: "Search", disabled: true, Icon: MdSearch },
  ];
  const trailing: ToolbarBtn[] = [
    { label: "CRS", disabled: true, Icon: MdAssessment },
    { label: "Reports", disabled: true, Icon: MdDescription },
    { label: "Company", disabled: true, Icon: MdBusiness },
  ];

  return (
    <div className="lve-root flex flex-col" style={{ minHeight: "125vh" }}>
      <Header />

      <main className="flex-1 px-[142px] py-8">
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {buttons.map((b) => (
            <button
              key={b.label}
              type="button"
              title={b.label}
              disabled={b.disabled}
              className="lve-btn lve-btn-secondary lve-btn-sm"
            >
              <b.Icon size={18} />
              <span>{b.label}</span>
            </button>
          ))}
          <button
            type="button"
            title="Log"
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
              disabled={b.disabled}
              className="lve-btn lve-btn-secondary lve-btn-sm"
            >
              <b.Icon size={18} />
              <span>{b.label}</span>
            </button>
          ))}
        </div>

        <ChequeLoggerModal open={logOpen} onClose={() => setLogOpen(false)} />
      </main>

      <Footer />
    </div>
  );
}

export default Toolbar;
