import { screen, within } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";

// Opens a picker and takes one of its options, as a person would
export const pick = async (
  user: UserEvent,
  picker: string | RegExp,
  option: string | RegExp,
  scope: HTMLElement = document.body,
): Promise<void> => {
  await user.click(within(scope).getByRole("combobox", { name: picker }));
  await user.click(screen.getByRole("option", { name: option }));
};
