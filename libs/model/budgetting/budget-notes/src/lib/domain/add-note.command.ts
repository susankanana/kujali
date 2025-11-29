export class AddNoteToBudgetCommand {
  constructor(
    public readonly budgetId: string,
    public readonly noteContent: string
  ) {}
}
