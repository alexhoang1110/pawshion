import { AccountError, today } from "./accounts";
import { transaction } from "./database";

export async function cancelGoldRequest(accountId: string) {
  await transaction(async db => {
    if (await db.prepare("SELECT id FROM gold_memberships WHERE account_id = ? AND expires_at > ?").get(accountId, today())) {
      throw new AccountError("Gold is already active. Please request a membership cancellation for review instead.", 409);
    }
    const removed = await db.prepare("DELETE FROM gold_requests WHERE account_id = ? RETURNING account_id").get(accountId);
    if (!removed) throw new AccountError("There is no pending Gold request to cancel. Refresh your account and try again.", 409);
  });
}

export async function requestGoldCancellation(accountId: string, membershipId: string) {
  await transaction(async db => {
    const membership = await db.prepare("SELECT id FROM gold_memberships WHERE id = ? AND account_id = ? AND expires_at > ?").get(membershipId, accountId, today());
    if (!membership) throw new AccountError("Active Gold membership not found. Refresh your account and try again.", 404);
    // A retry keeps the original request date. Benefits and scheduled boxes stay active.
    await db.prepare("INSERT INTO gold_cancellation_requests (membership_id, requested_at) VALUES (?, ?) ON CONFLICT(membership_id) DO NOTHING").run(membershipId, new Date().toISOString());
  });
}
