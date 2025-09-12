import React from "react";
import { useRecoilValue } from "recoil";
import { formState } from "../recoil/atoms";
import { ageCategorySelector, budgetCategorySelector } from "../recoil/selectors";

export default function ReviewCard({ onEdit }) {
  const form = useRecoilValue(formState);
  const ageCategory = useRecoilValue(ageCategorySelector);
  const budgetCategory = useRecoilValue(budgetCategorySelector);

  return (
    <div className="p-3 border rounded mb-3">
      {/* Personal Section */}
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h3 className="h6 fw-medium mb-0">Personal</h3>
        <button onClick={() => onEdit(1)} className="btn btn-link btn-sm p-0">
          Edit
        </button>
      </div>
      <div className="mb-1">Name: {form.personal.name}</div>
      <div className="mb-1">Email: {form.personal.email}</div>
      <div className="mb-2">
        Age: {form.personal.age} ({ageCategory})
      </div>

      <hr />

      {/* Preferences Section */}
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h3 className="h6 fw-medium mb-0">Preferences</h3>
        <button onClick={() => onEdit(2)} className="btn btn-link btn-sm p-0">
          Edit
        </button>
      </div> 
      <div className="mb-1">Theme Pref: {form.prefs.themePref}</div>
      <div className="mb-1">
        Budget: {form.prefs.budget} ({budgetCategory})
      </div>
      <div className="mb-1">
        Interests: {form.prefs.interests.join(", ") || "—"}
      </div>
      <div>
        Notifications:{" "}
        {Object.entries(form.prefs.notifications)
          .filter(([_, v]) => v)
          .map(([k]) => k)
          .join(", ") || "None"}
      </div>
    </div>
  );
}
