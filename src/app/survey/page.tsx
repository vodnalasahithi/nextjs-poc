
"use client";

import { useEffect, useMemo } from "react";
import { Model } from "survey-core";
import { Survey } from "survey-react-ui";
import "survey-core/survey-core.min.css";
import { DefaultLight } from "survey-core/themes";

const surveyJson: any = {
  title: "Developer Experience Survey",
  description: "Help us understand and improve your development experience.",
  showProgressBar: "top",
  progressBarType: "pages", 
  completedHtml: "<h3>Thanks for your feedback! 🎉</h3><p>We appreciate your time.</p>",
  pages: [
    {
      name: "About you",
      elements: [
        {
          type: "text",
          name: "name",
          title: "Your name",
          isRequired: true,
          maxLength: 100,
        },
        {
          type: "text",
          name: "email",
          title: "Work email",
          inputType: "email",
          isRequired: true,
          validators: [{ type: "email" }],
        },
        {
          type: "radiogroup",
          name: "role",
          title: "Primary role",
          isRequired: true,
          choices: [
            "Frontend Engineer",
            "Backend Engineer",
            "Full‑stack Engineer",
            "Data/ML",
            "DevOps/SRE",
            "QA/Test",
            "Other",
          ],
        },
        {
          type: "dropdown",
          name: "country",
          title: "Country",
          isRequired: true,
          choicesByUrl: {
            url: "/api/countries",
            valueName: "code",
            titleName: "name",
          },
          placeholder: "Select your country",
        },
      ],
    },
    {
      name: "Tools & satisfaction",
      elements: [
        {
          type: "rating",
          name: "satisfaction",
          title: "Overall satisfaction with your developer experience",
          isRequired: true,
          minRateDescription: "Very dissatisfied",
          maxRateDescription: "Very satisfied",
        },
        {
          type: "comment",
          name: "improve",
          title: "What could we improve?",
          visibleIf: "{satisfaction} <= 3",
          maxLength: 1000,
          placeholder: "Your suggestions…",
        },
        {
          type: "matrix",
          name: "tooling",
          title: "Rate the following areas",
          columns: ["Poor", "Fair", "Good", "Excellent"],
          rows: [
            "Build speed",
            "Unit testing",
            "Integration testing",
            "CI/CD reliability",
            "Observability (logs/metrics/traces)",
          ],
        },
        {
          type: "checkbox",
          name: "techStack",
          title: "Which technologies do you use regularly?",
          hasSelectAll: true,
          choices: [
            { value: "react", text: "React" },
            { value: "next", text: "Next.js" },
            { value: "node", text: "Node.js" },
            { value: "python", text: "Python" },
            { value: "java", text: "Java" },
            { value: "dotnet", text: ".NET" },
            { value: "cloud", text: "Cloud (AWS/Azure/GCP)" },
          ],
        },
        {
          type: "file",
          name: "screenshot",
          title: "Optional screenshot (max 5MB)",
          description: "For issues, attach a screenshot if you’d like.",
          maxSize: 5000000, // ~5MB
          storeDataAsText: true, 
          allowMultiple: false,
        },
      ],
    },
    {
      name: "Contact & consent",
      elements: [
        {
          type: "text",
          name: "phone",
          title: "Phone (optional)",
          inputType: "tel",
          validators: [
            {
              type: "regex",
              regex: "^[0-9\\-\\+\\s]{7,20}$",
              text: "Please enter a valid phone number.",
            },
          ],
        },
        {
          type: "boolean",
          name: "followup",
          title: "May we contact you for follow‑up?",
          labelTrue: "Yes",
          labelFalse: "No",
        },
      ],
    },
  ],
};

export default function SurveyPage() {
  const model = useMemo(() => new Model(surveyJson), []);

  useEffect(() => {
    try {
      model.applyTheme(DefaultLight);
    } catch {
    }
  }, [model]);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("survey-data") : null;
    if (saved) {
      try {
        model.data = JSON.parse(saved);
      } catch {
      }
    }

    const handler = (sender: Model) => {
      if (typeof window !== "undefined") {
        window.localStorage.setItem("survey-data", JSON.stringify(sender.data));
      }
    };
    model.onValueChanged.add(handler);

    return () => {
      model.onValueChanged.remove(handler);
    };
  }, [model]);

  useEffect(() => {
    const completeHandler = async (sender: Model) => {
      try {
        await fetch("/api/survey", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(sender.data),
        });
        window.localStorage.removeItem("survey-data");
      } catch (err) {
        console.error("Failed to submit survey", err);
      }
    };
    model.onComplete.add(completeHandler);
    return () => {
      model.onComplete.remove(completeHandler);
    };
  }, [model]);

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 16px" }}>
      <h1 style={{ marginBottom: 8 }}>Survey</h1>
      <p style={{ marginTop: 0, color: "#555" }}>
        This survey uses SurveyJS and Next.js. Your progress is saved locally until you submit.
      </p>

      <Survey model={model} />
    </main>
  );
}
