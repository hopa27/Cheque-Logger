import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IconComponent } from '../icon.component';

export interface Cheque {
  chequeNo: string;
  transferCompany: string;
  amount: string;
  loggedBy: string;
  date: string;
  deleted: 'Y' | 'N';
  deletedDate: string;
  deletedBy: string;
  assigned: 'Y' | 'N';
  assignedDate: string;
  assignedBy: string;
}

interface DbHit {
  chequeNo: string;
  date: string;
  amount: string;
  transferCompany: string;
}

const CHEQUE_DB: Record<string, DbHit> = {
  '232693': { chequeNo: '232693', date: '12/05/2026', amount: '12,450.00', transferCompany: 'Liverpool Victoria Friendly Society Limited' },
  '232694': { chequeNo: '232694', date: '13/05/2026', amount: '3,200.50', transferCompany: 'Aviva Life & Pensions UK Limited' },
  '232695': { chequeNo: '232695', date: '14/05/2026', amount: '8,775.00', transferCompany: 'Legal & General Assurance Society' },
  '232696': { chequeNo: '232696', date: '15/05/2026', amount: '5,120.75', transferCompany: 'Prudential Assurance Company Limited' },
  '232697': { chequeNo: '232697', date: '15/05/2026', amount: '9,980.00', transferCompany: 'Standard Life Assurance Limited' },
};

const SEED: Cheque[] = [
  { chequeNo: '232693', transferCompany: 'Liverpool Victoria Friendly Society Limited', amount: '12,450.00', loggedBy: 'JSMITH', date: '12/05/2026', deleted: 'N', deletedDate: '', deletedBy: '', assigned: 'Y', assignedDate: '12/05/2026', assignedBy: 'UAT1' },
  { chequeNo: '232694', transferCompany: 'Aviva Life & Pensions UK Limited', amount: '3,200.50', loggedBy: 'AKHAN', date: '13/05/2026', deleted: 'N', deletedDate: '', deletedBy: '', assigned: 'Y', assignedDate: '13/05/2026', assignedBy: 'UAT2' },
  { chequeNo: '232695', transferCompany: 'Legal & General Assurance Society', amount: '8,775.00', loggedBy: 'JSMITH', date: '14/05/2026', deleted: 'N', deletedDate: '', deletedBy: '', assigned: 'Y', assignedDate: '14/05/2026', assignedBy: 'UAT3' },
];

const COMPANIES = [
  'Liverpool Victoria Friendly Society Limited',
  'LV= General Insurance Group',
  'LV= Asset Management',
  'LV= Life Services Limited',
  'Allianz Holdings plc',
];

interface Column {
  key: keyof Cheque;
  label: string;
  width: string;
  align?: 'left' | 'right';
}

@Component({
  selector: 'app-cheque-logger',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, IconComponent],
  templateUrl: './cheque-logger.component.html',
})
export class ChequeLoggerComponent {
  @Input() open = false;
  @Output() readonly closed = new EventEmitter<void>();

  readonly cols: Column[] = [
    { key: 'chequeNo', label: 'CHEQNO', width: '90px' },
    { key: 'transferCompany', label: 'TRANSFERCOMPANY', width: 'auto' },
    { key: 'amount', label: 'AMOUNT', width: '110px', align: 'right' },
    { key: 'loggedBy', label: 'LOGGEDBY', width: '100px' },
    { key: 'date', label: 'DATELOGGED', width: '120px' },
    { key: 'deleted', label: 'DELETED', width: '90px' },
    { key: 'deletedDate', label: 'DELETEDDATE', width: '130px' },
    { key: 'deletedBy', label: 'DELETEDBY', width: '105px' },
    { key: 'assigned', label: 'ASSIGNED', width: '95px' },
    { key: 'assignedDate', label: 'ASSIGNEDDATE', width: '130px' },
    { key: 'assignedBy', label: 'ASSIGNEDBY', width: '110px' },
  ];

  readonly companies = COMPANIES;
  readonly fillerRows = Array.from({ length: 6 });

  cheques: Cheque[] = [...SEED];
  selected: number | null = null;
  findValue = '';
  creating = false;
  draftChequeNo = '';
  postedDate = '';
  postedAmount = '';
  postedCompany = '';
  companyName = 'Liverpool Victoria Friendly Society Limited';

  infoMessage: string | null = null;
  companyOpen = false;
  confirmDelete: Cheque | null = null;

  trackByCol = (_: number, c: Column) => c.key;
  trackByCheque = (i: number, c: Cheque) => `${c.chequeNo}-${i}`;
  trackByIndex = (i: number) => i;

  get lastChequeNo(): number {
    const nums = this.cheques
      .map((c) => Number(c.chequeNo))
      .filter((n) => Number.isFinite(n));
    return nums.length ? Math.max(...nums) : 232695;
  }

  close(): void {
    this.closed.emit();
  }

  selectRow(i: number): void {
    this.selected = i;
  }

  startNew(): void {
    this.draftChequeNo = String(this.lastChequeNo + 1);
    this.postedDate = '';
    this.postedAmount = '';
    this.postedCompany = '';
    this.creating = true;
  }

  cancelNew(): void {
    this.postedDate = '';
    this.postedAmount = '';
    this.postedCompany = '';
    this.draftChequeNo = '';
    this.creating = false;
  }

  postCheque(): void {
    const no = this.draftChequeNo.trim();
    if (!no) {
      this.infoMessage = 'Please enter a Cheque No before posting.';
      return;
    }
    const hit = CHEQUE_DB[no];
    if (!hit) {
      this.postedDate = '';
      this.postedAmount = '';
      this.postedCompany = '';
      this.infoMessage = `No cheque found in database for Cheque No ${no}.`;
      return;
    }
    if (this.cheques.some((c) => c.chequeNo === no)) {
      this.infoMessage = `Cheque No ${no} has already been logged.`;
      return;
    }
    this.postedDate = hit.date;
    this.postedAmount = hit.amount;
    this.postedCompany = hit.transferCompany;
    const today = new Date().toLocaleDateString('en-GB');
    const newCheque: Cheque = {
      chequeNo: no,
      loggedBy: 'JSMITH',
      date: hit.date,
      amount: hit.amount,
      transferCompany: hit.transferCompany,
      deleted: 'N',
      deletedDate: '',
      deletedBy: '',
      assigned: 'Y',
      assignedDate: today,
      assignedBy: 'UAT1',
    };
    this.selected = this.cheques.length;
    this.cheques = [...this.cheques, newCheque];
    this.creating = false;
    this.draftChequeNo = '';
  }

  askDelete(): void {
    if (this.selected !== null) {
      this.confirmDelete = this.cheques[this.selected];
    }
  }

  performDelete(): void {
    if (!this.confirmDelete) return;
    const target = this.confirmDelete.chequeNo;
    const today = new Date().toLocaleDateString('en-GB');
    this.cheques = this.cheques.map((c) =>
      c.chequeNo === target
        ? { ...c, deleted: 'Y', deletedDate: today, deletedBy: 'UAT1' }
        : c,
    );
    this.confirmDelete = null;
  }

  runFind(): void {
    const q = this.findValue.trim().toLowerCase();
    if (!q) return;
    const idx = this.cheques.findIndex((c) =>
      c.chequeNo.toLowerCase().includes(q),
    );
    if (idx >= 0) this.selected = idx;
  }

  openCompany(): void {
    this.companyOpen = true;
  }

  selectCompany(name: string): void {
    this.companyName = name;
    this.companyOpen = false;
  }

  dismissInfo(): void {
    this.infoMessage = null;
  }

  cancelConfirm(): void {
    this.confirmDelete = null;
  }

  cellValue(row: Cheque, key: keyof Cheque): string {
    return row[key] ?? '';
  }
}
