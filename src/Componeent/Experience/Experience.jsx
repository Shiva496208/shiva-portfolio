import React, { useState } from "react";
import "./Experience.css";

const Experience = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="experiencemain">
      <div className="heading">
        <h1>Experience</h1>
      </div>

      <div className="exp-card" onClick={() => setOpen((o) => !o)}>
        <div className="exp-top">
          <div className="exp-logo">V</div>
          <div className="exp-headtext">
            <div className="exp-role-row">
              <div className="exp-leftcol">
                <span className="exp-company">Volvsoft Pvt. Ltd.</span>
                <span className="exp-role"> Frontend Developer</span>
              </div>
              <div className="exp-datecol">
                <span className="exp-date">Feb 2026 – Present</span>
                {/* <a
                  href="https://omrive.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="exp-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  🔗 omrive.com
                </a> */}
              </div>
            </div>
          </div>
        </div>

        <p className="exp-project">
          Omrive — Multi-tenant affiliate-marketing &amp; commission-management
          SaaS platform
        </p>

        <div className="exp-tech">
          <button>Node.js</button>
          <button>Express</button>
          <button>Next.js</button>
          <button>React</button>
          <button>MySQL</button>
          <button>Redux Toolkit</button>
          <button>Stripe</button>
        </div>

        <span className="exp-toggle">
          {open ? "Hide details ▲" : "View details ▼"}
        </span>
      </div>

      <div className={`exp-extra${open ? "open" : ""}`}>
        ```jsx
<ul className="exp-points">
  <li>
    Delivered core product modules across a <strong>multi-tenant platform</strong> with{" "}
    <strong>3 role-based portals</strong> (Agency, Affiliate, Channel Partner), built on{" "}
    <strong>Node.js / Express</strong> and <strong>Next.js / React</strong> with{" "}
    <strong>25+ REST API endpoints</strong>.
  </li>

  <li>
    Secured all <strong>3 portals</strong> with <strong>JWT authentication</strong>,{" "}
    <strong>refresh-token rotation</strong>, and <strong>role-based access control</strong>.
  </li>

  <li>
    Integrated <strong>Stripe</strong> payments and implemented <strong>webhook handling</strong>{" "}
    with <strong>MySQL-based commission and payout processing</strong> across a schema of{" "}
    <strong>30+ tables</strong>, ensuring reliable transaction handling.
  </li>

  <li>
    Optimized <strong>1,000+ row</strong> data grids using <strong>list virtualization</strong>{" "}
    and <strong>pagination</strong>, reducing DOM nodes and re-renders for smooth, responsive scrolling.
  </li>

  <li>
    Engineered a configurable <strong>outgoing-webhook system</strong> delivering real-time alerts{" "}
    to <strong>Slack, Discord</strong>, and other platforms, with integrations for{" "}
    <strong>HubSpot CRM</strong> and <strong>Sentry</strong> monitoring.
  </li>

  <li>
    Collaborated closely with the <strong>DevOps team</strong> across the full production release{" "}
    flow, delivering features through a <strong>CI/CD pipeline</strong>.
  </li>
</ul>
```

This is stronger for a resume because it emphasizes **scale, security, architecture, performance, integrations, and production delivery** rather than just listing technologies.

      </div>
    </div>
  );
};

export default Experience;
