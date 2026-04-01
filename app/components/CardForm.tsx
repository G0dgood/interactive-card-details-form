"use client";

import { useState } from "react";

interface CardData {
  name: string;
  number: string;
  mm: string;
  yy: string;
  cvc: string;
}

interface CardFormProps {
  onUpdate: (data: Partial<CardData>) => void;
  onSubmit: () => void;
  initialData: CardData;
}

interface FormErrors {
  name?: string;
  number?: string;
  mm?: string;
  yy?: string;
  cvc?: string;
}

export default function CardForm({ onUpdate, onSubmit, initialData }: CardFormProps) {
  const [formData, setFormData] = useState<CardData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = () => {
    const newErrors: FormErrors = {};

    if (!formData.name) newErrors.name = "Can't be blank";

    if (!formData.number) {
      newErrors.number = "Can't be blank";
    } else if (!/^\d+$/.test(formData.number.replace(/\s/g, ""))) {
      newErrors.number = "Wrong format, numbers only";
    } else if (formData.number.replace(/\s/g, "").length !== 16) {
      newErrors.number = "Must be 16 digits";
    }

    if (!formData.mm) newErrors.mm = "Can't be blank";
    else if (!/^\d+$/.test(formData.mm)) newErrors.mm = "Wrong format";
    else if (parseInt(formData.mm) < 1 || parseInt(formData.mm) > 12) newErrors.mm = "Invalid";

    if (!formData.yy) newErrors.yy = "Can't be blank";
    else if (!/^\d+$/.test(formData.yy)) newErrors.yy = "Wrong format";

    if (!formData.cvc) newErrors.cvc = "Can't be blank";
    else if (!/^\d+$/.test(formData.cvc)) newErrors.cvc = "Wrong format";
    else if (formData.cvc.length !== 3) newErrors.cvc = "Must be 3 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "number") {
      // Allow only numbers and spaces
      newValue = value.replace(/[^\d\s]/g, "");
      // Auto-format with spaces
      const cleaned = newValue.replace(/\s/g, "");
      if (cleaned.length > 16) return;
      const parts = cleaned.match(/.{1,4}/g);
      newValue = parts ? parts.join(" ") : cleaned;
    }

    if ((name === "mm" || name === "yy") && value.length > 2) return;
    if (name === "cvc" && value.length > 3) return;

    const updatedData = { ...formData, [name]: newValue };
    setFormData(updatedData);
    onUpdate(updatedData);

    // Clear error for this field
    if (errors[name as keyof FormErrors]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-[380px] space-y-6">
      <div className="space-y-2">
        <label className="text-[12px] uppercase tracking-widest font-bold text-purple-950">
          Cardholder Name
        </label>
        <div className="gradient-border-wrapper">
          <input
            type="text"
            name="name"
            placeholder="e.g. Jane Appleseed"
            value={formData.name}
            onChange={handleChange}
            className={`input-field ${errors.name ? "input-error" : ""}`}
          />
        </div>
        {errors.name && <p className="error-message">{errors.name}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-[12px] uppercase tracking-widest font-bold text-purple-950">
          Card Number
        </label>
        <div className="gradient-border-wrapper">
          <input
            type="text"
            name="number"
            placeholder="e.g. 1234 5678 9123 0000"
            value={formData.number}
            onChange={handleChange}
            className={`input-field ${errors.number ? "input-error" : ""}`}
          />
        </div>
        {errors.number && <p className="error-message">{errors.number}</p>}
      </div>

      <div className="flex gap-4 sm:gap-6">
        <div className="space-y-2 flex-grow">
          <label className="text-[12px] uppercase tracking-widest font-bold text-purple-950">
            Exp. Date (MM/YY)
          </label>
          <div className="flex gap-2">
            <div className="gradient-border-wrapper flex-1">
              <input
                type="number"
                name="mm"
                placeholder="MM"
                value={formData.mm}
                onChange={handleChange}
                className={`input-field ${errors.mm ? "input-error" : ""}`}
              />
            </div>
            <div className="gradient-border-wrapper flex-1">
              <input
                type="number"
                name="yy"
                placeholder="YY"
                value={formData.yy}
                onChange={handleChange}
                className={`input-field ${errors.yy ? "input-error" : ""}`}
              />
            </div>
          </div>
          {(errors.mm || errors.yy) && (
            <p className="error-message">{errors.mm || errors.yy}</p>
          )}
        </div>

        <div className="space-y-2 w-[100%]">
          <label className="text-[12px] uppercase tracking-widest font-bold text-purple-950">
            CVC
          </label>
          <div className="gradient-border-wrapper">
            <input
              type="number"
              name="cvc"
              placeholder="e.g. 123"
              value={formData.cvc}
              onChange={handleChange}
              className={`input-field ${errors.cvc ? "input-error" : ""}`}
            />
          </div>
          {errors.cvc && <p className="error-message">{errors.cvc}</p>}
        </div>
      </div>

      <button type="submit" className="btn-primary mt-4">
        Confirm
      </button>
    </form>
  );
}
