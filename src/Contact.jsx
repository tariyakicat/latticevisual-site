import React, { useEffect, useRef, useState } from "react";
import { Icon } from "./Common";
import "./contact.css";

const studio = "contact@latticevisual.com";
const fields = [
  { name: "name", label: "Your name", placeholder: "Full name", autoComplete: "name", error: "Enter your name." },
  { name: "company", label: "Company", placeholder: "Brand or business", autoComplete: "organization" },
  { name: "service", label: "Service", choices: ["Brand Identity", "Brand Direction", "Packaging & Product", "Campaign Design", "Not sure yet"] },
  { name: "stage", label: "Project stage", choices: ["New brand", "Rebrand", "New product launch", "Campaign launch"] },
  { name: "brief", label: "Project brief", placeholder: "What are you making, who is it for and when do you need it?", error: "Tell us a little about your project." },
];

function makeDraft({ name, company, service, stage, brief }) {
  const details = [
    company.trim() && `Company: ${company.trim()}`,
    service && `Service: ${service}`,
    stage && `Project stage: ${stage}`,
  ].filter(Boolean).join("\n");
  return ["Hello Lattice Visual,", brief.trim(), details, `Best,\n${name.trim()}`].filter(Boolean).join("\n\n");
}

// Each section of the fold turns on its own axis, from left to right.
const ribs = Array.from({ length: 40 }, (_, i) => {
  const t = i / 39, angle = 2 * Math.PI * t;
  const x = 72 + 260 * t, y = 100 + Math.sin(angle - .9) * 24;
  return (
    <g key={i} transform={`translate(${x} ${y}) rotate(${(t - .5) * 115})`}>
      <g style={{ "--rib": i }}>
        <ellipse rx={19 + 7 * Math.cos(angle)} ry={62 + 11 * Math.sin(angle + 1)}/>
      </g>
    </g>
  );
});

function Fold() {
  return (
    <svg className="enq-fold" aria-hidden="true" viewBox="0 0 404 200" fill="none" stroke="currentColor" strokeWidth="1.4">
      {ribs}
    </svg>
  );
}

export default function ContactPage() {
  const [values, setValues] = useState({ name: "", company: "", service: "", stage: "", brief: "" });
  const [errors, setErrors] = useState({});
  const [draft, setDraft] = useState(null);
  const [copyStatus, setCopyStatus] = useState("");
  const message = useRef(null);
  const form = useRef(null);
  const previous = useRef(null);
  const reviewing = draft !== null;

  useEffect(() => {
    if (reviewing) {
      message.current.focus();
      message.current.setSelectionRange(0, 0);
    } else if (previous.current !== null) {
      form.current.elements.brief.focus();
    }
  }, [reviewing]);

  const subject = `Project enquiry — ${values.company.trim() || values.name.trim()}`;
  const mailto = `mailto:${studio}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft || "")}`;

  function review(event) {
    event.preventDefault();
    const invalid = {};
    for (const field of fields) {
      if (field.error && !values[field.name].trim()) invalid[field.name] = field.error;
    }
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      form.current.elements[first].focus();
      return;
    }
    setCopyStatus("");
    setDraft(previous.current?.values === values ? previous.current.text : makeDraft(values));
  }

  async function copyDraft() {
    const content = message.current.value;
    try {
      await navigator.clipboard.writeText(content);
      if (message.current?.value === content) setCopyStatus("Draft copied.");
    } catch {
      if (!message.current) return;
      message.current.select();
      setCopyStatus("Draft selected. Use your device’s Copy command.");
    }
  }

  return (
    <section className="enq-page" aria-labelledby="enq-title">
      <header className="enq-mast">
        <h1 id="enq-title">Get in <em>touch.</em></h1>
        <Fold />
      </header>
      <div className="enq-layout">
        <div className="enq-direct">
          <a href={`mailto:${studio}`}>{studio}<Icon name="ArrowUpRight"/></a>
          <p>Tell us what you have in mind. We’ll get back to you within 24 hours.</p>
        </div>
        {reviewing ? (
          <div className="enq-review">
            <div className="enq-review-intro">
              <h2><label htmlFor="enq-draft">Your email draft</label></h2>
              <button type="button" className="enq-link" onClick={() => {
                previous.current = { values, text: draft };
                setDraft(null);
              }}><Icon name="ArrowLeft"/> Edit details</button>
            </div>
            <p>Review your message, then send it to {studio} from your email app.</p>
            <textarea
              id="enq-draft"
              ref={message}
              rows={10}
              value={draft}
              onChange={event => {
                setDraft(event.target.value);
                setCopyStatus("");
              }}
            />
            <div className="enq-actions">
              {draft.trim() ? (
                <a href={mailto} className="enq-primary">Open email app <Icon name="ArrowUpRight"/></a>
              ) : (
                <p className="enq-error" role="alert">Enter a message to continue.</p>
              )}
              <button type="button" className="enq-link" disabled={!draft.trim()} onClick={copyDraft}>
                <Icon name={copyStatus === "Draft copied." ? "Check" : "Copy"}/> Copy draft
              </button>
            </div>
            <span role="status" className="enq-status">{copyStatus}</span>
          </div>
        ) : (
          <form className="enq-form" ref={form} onSubmit={review} noValidate>
            <h2>Start a project</h2>
            {fields.map(({ name, label, error, choices, ...rest }) => {
              const props = {
                name, id: `enq-${name}`, value: values[name], required: Boolean(error),
                "aria-invalid": Boolean(errors[name]),
                "aria-describedby": errors[name] ? `enq-error-${name}` : undefined,
                onChange: event => {
                  const value = event.target.value;
                  setValues({ ...values, [name]: value });
                  if (errors[name] && value.trim()) setErrors({ ...errors, [name]: undefined });
                },
                ...rest,
              };
              return (
                <div key={name} className={name === "brief" ? "enq-wide" : undefined}>
                  <label className="enq-label" htmlFor={props.id}>{label}{!error && <span> (optional)</span>}</label>
                  {choices ? (
                    <div className="enq-select">
                      <select {...props}>
                        <option value="">Select</option>
                        {choices.map(choice => <option key={choice}>{choice}</option>)}
                      </select>
                      <Icon name="ChevronDown"/>
                    </div>
                  ) : name === "brief" ? (
                    <textarea {...props} rows={3} />
                  ) : (
                    <input {...props} type="text"/>
                  )}
                  {errors[name] && <small className="enq-error" id={`enq-error-${name}`} role="alert">{errors[name]}</small>}
                </div>
              );
            })}
            <div className="enq-wide enq-actions">
              <button type="submit" className="enq-primary">Review email draft <Icon name="ArrowRight"/></button>
              <p>You’ll send it from your email app.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
