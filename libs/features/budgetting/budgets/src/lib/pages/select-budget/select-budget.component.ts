import { Component, effect, inject, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { cloneDeep as ___cloneDeep } from 'lodash';

import { OrgBudgetsStore, BudgetsStore } from '@app/state/finance/budgetting/budgets';
import { BudgetRecord, BudgetStatus, OrgBudgetsOverview } from '@app/model/finance/planning/budgets';
import { Logger } from '@iote/bricks-angular';
import { CreateBudgetModalComponent } from '../../components/create-budget-modal/create-budget-modal.component';

@Component({
  selector: 'app-select-budget-page',
  templateUrl: './select-budget.component.html',
  styleUrls: ['./select-budget.component.scss'],
})
export class SelectBudgetPageComponent {

  // Inject stores and services
  private _orgBudgetsStore = inject(OrgBudgetsStore);
  private _budgetsStore = inject(BudgetsStore);
  private _dialog = inject(MatDialog);
  private _logger = inject(Logger);

  // Signals
  overviewSignal = signal<OrgBudgetsOverview | null>(null);
  allBudgetsSignal = signal<BudgetRecord[]>([]);
  showFilterSignal = signal(false);

  constructor() {
    // Load overview from OrgBudgetsStore into signal
    effect(() => {
      this._orgBudgetsStore.get().subscribe(overview => {
        this.overviewSignal.set(overview);
      });
    });

    // Flatten budgets and compute endYear
    effect(() => {
      const overview = this.overviewSignal();
      if (!overview) {
        this.allBudgetsSignal.set([]);
        return;
      }

      const flatBudgets: BudgetRecord[] = [
        ...overview.inUse,
        ...overview.underConstruction,
        ...overview.archived
      ].map(record => ({
        ...record,
        endYear: record.budget.startYear + record.budget.duration - 1
      }));

      this.allBudgetsSignal.set(flatBudgets);
    });
  }

  // Toggle filter
  toggleFilter(show: boolean) {
    this.showFilterSignal.set(show);
  }

  // Open CreateBudget dialog
  openDialog(parent?: BudgetRecord) {
    this._dialog.open(CreateBudgetModalComponent, {
      width: '600px',
      height: 'fit-content',
      data: parent ?? false
    });
  }

  // Determine if a budget can be promoted
  canPromote(record: BudgetRecord) {
    return (record.budget as any)?.canBeActivated;
  }

  // Promote a budget
  setActive(record: BudgetRecord) {
    const toSave = ___cloneDeep(record.budget);
    delete (toSave as any).canBeActivated;
    delete (toSave as any).access;
    toSave.status = BudgetStatus.InUse;

    (<any>record).updating = true;
    this._budgetsStore.update(toSave).subscribe(() => {
      (<any>record).updating = false;
      this._logger.log(() => `Updated Budget with id ${toSave.id}`);
    });
  }
}
