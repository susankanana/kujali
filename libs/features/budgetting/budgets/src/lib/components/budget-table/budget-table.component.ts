import { Component, Input, inject } from '@angular/core';
import { BudgetRecord } from '@app/model/finance/planning/budgets';
import { MatDialog } from '@angular/material/dialog';
import { CreateBudgetModalComponent } from '../create-budget-modal/create-budget-modal.component';

@Component({
  selector: 'app-budget-table',
  templateUrl: './budget-table.component.html',
  styleUrls: ['./budget-table.component.scss']
})
export class BudgetTableComponent {
  private _dialog = inject(MatDialog);

  @Input() budgets!: () => BudgetRecord[]; // callable signal

  openCloneBudgetDialog(parent: BudgetRecord) {
    this._dialog.open(CreateBudgetModalComponent, {
      height: 'fit-content',
      width: '600px',
      data: parent ?? false
    });
  }
}
