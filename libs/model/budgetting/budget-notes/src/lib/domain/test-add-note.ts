import { AddNoteToBudgetCommand } from './add-note.command';
import { AddNoteToBudgetHandler } from './add-note.handler';
import { BudgetNotesRepository } from './budget-notes.repository';

const repo = new BudgetNotesRepository();
const handler = new AddNoteToBudgetHandler(repo);

const command = new AddNoteToBudgetCommand('budget-123', 'This is a new note');
handler.execute(command).then(() => console.log('Note added!'));
