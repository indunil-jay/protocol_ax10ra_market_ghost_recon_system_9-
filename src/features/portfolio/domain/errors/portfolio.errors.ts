export class HoldingNotFoundError extends Error {
  constructor() {
    super("Holding not found.");
    this.name = "HoldingNotFoundError";
  }
}

export class UnauthorizedHoldingAccessError extends Error {
  constructor() {
    super("You do not have access to this holding.");
    this.name = "UnauthorizedHoldingAccessError";
  }
}
