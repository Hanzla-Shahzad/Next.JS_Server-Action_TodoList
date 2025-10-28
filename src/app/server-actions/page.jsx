"use server";

export const formActions = async (formData) => {
  const name = formData.get("text");
  return [{ success: true, name }];
};
