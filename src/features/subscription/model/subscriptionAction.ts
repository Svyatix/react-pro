import { emailSchema } from "shared/lib/email";

export type SubscriptionState =
  | { step: "email"; error?: string }
  | { step: "confirm"; email: string }
  | { step: "success"; email: string };

export async function submitSubscription(
  state: SubscriptionState,
  formData: FormData,
): Promise<SubscriptionState> {
  switch (state.step) {
    case "email": {
      const email = emailSchema.safeParse(formData.get("email") ?? "");

      return email.success
        ? { step: "confirm", email: email.data }
        : { step: "email", error: email.error.issues[0]?.message };
    }
    case "confirm": {
      if (formData.get("intent") === "edit") {
        return { step: "email" };
      }

      await new Promise<void>((resolve) => setTimeout(resolve, 600));
      return { step: "success", email: state.email };
    }
    case "success":
      return state;
  }
}
