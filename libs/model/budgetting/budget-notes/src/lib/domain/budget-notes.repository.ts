export interface IBudgetNotesRepository {
  addNote(budgetId: string, noteContent: string): Promise<void>;
}

// An in-memory or stub implementation for demo 
export class BudgetNotesRepository implements IBudgetNotesRepository {
  private notes: Record<string, string[]> = {};

  async addNote(budgetId: string, noteContent: string): Promise<void> {
    if (!this.notes[budgetId]) {
      this.notes[budgetId] = [];
    }
    this.notes[budgetId].push(noteContent);

    // In a real app, I would connect to Firestore / Postgres here
    console.log(`Added note to budget ${budgetId}: "${noteContent}"`);
  }
}
