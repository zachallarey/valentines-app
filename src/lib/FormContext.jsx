import { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { saveResponse } from "./supabase";

const FormContext = createContext();

export function FormProvider({ children }) {
  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem("valentineForm");
    if (saved) return JSON.parse(saved);

    const sessionId = uuidv4();
    return { session_id: sessionId };
  });

  useEffect(() => {
    localStorage.setItem("valentineForm", JSON.stringify(form));
  }, [form]);

  const updateForm = async (updates) => {
    const updated = {
      ...form,
      ...updates,
      updated_at: new Date().toISOString(),
    };
    setForm(updated);
    await saveResponse(updated);
  };

  return (
    <FormContext.Provider value={{ form, updateForm }}>
      {children}
    </FormContext.Provider>
  );
}

export const useForm = () => useContext(FormContext);
