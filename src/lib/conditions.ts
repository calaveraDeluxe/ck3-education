

export type Condition = ConditionText | ConditionAnd | ConditionOr;

let idCounter = 1;

export class ConditionText {
  readonly type = "text";
  readonly id: number;
  text: string;
  met: boolean;
  constructor(text: string, met: boolean) {
    this.id = idCounter++;
    this.text = text;
    this.met = met;
  }

  isMet(): boolean {
    return this.met;
  }
}

export class ConditionAnd {
  readonly type = "and";
  readonly id: number;
  conditions: Condition[];

  constructor(conditions: Condition[]) {
    this.id = idCounter++;
    this.conditions = conditions;
  }

  isMet(): boolean {
    return this.conditions.every(condition => condition.isMet());
  }
}

export class ConditionOr {
  readonly type = "or";
  readonly id: number;
  conditions: Condition[];

  constructor(conditions: Condition[]) {
    this.id = idCounter++;
    this.conditions = conditions;
  }

  isMet(): boolean {
    return this.conditions.some(condition => condition.isMet());
  }
}
