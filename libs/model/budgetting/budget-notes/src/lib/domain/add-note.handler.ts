import { AddNoteToBudgetCommand } from './add-note.command';
import { IBudgetNotesRepository, BudgetNotesRepository } from './budget-notes.repository';

export interface ICommandHandler<TCommand> {
  execute(command: TCommand): Promise<void>;
}

export class AddNoteToBudgetHandler implements ICommandHandler<AddNoteToBudgetCommand> {
  private repository: IBudgetNotesRepository;

  constructor(repository?: IBudgetNotesRepository) {
    // If no repository is passed, use the default stub implementation
    this.repository = repository || new BudgetNotesRepository();
  }

  async execute(command: AddNoteToBudgetCommand): Promise<void> {
    if (!command.noteContent) {
      throw new Error('Note content cannot be empty');
    }

    await this.repository.addNote(command.budgetId, command.noteContent);
  }
}
