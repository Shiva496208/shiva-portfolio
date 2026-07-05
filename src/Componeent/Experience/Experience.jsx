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
                <span className="exp-company">Volvsoft</span>
                <span className="exp-role">Full-Stack Developer</span>
              </div>
              <div className="exp-datecol">
                <span className="exp-date">Feb 2026 – Present</span>
                <a
                  href="https://omrive.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="exp-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  🔗 omrive.com
                </a>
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
          <button>PostgreSQL</button>
          <button>Redux Toolkit</button>
          <button>Stripe</button>
        </div>

        <span className="exp-toggle">
          {open ? "Hide details ▲" : "View details ▼"}
        </span>
      </div>

      <div className={`exp-extra${open ? "open" : ""}`}>
        <ul className="exp-points">
          <li>
            Built modules across <strong>3 role-based portals</strong> (Agency,
            Affiliate, Channel Partner) on a <strong>Node.js / Express</strong>{" "}
            + <strong>Next.js / React</strong> stack.
          </li>
          <li>
            Integrated <strong>Stripe</strong> payments &amp; webhooks into an
            automated wallet, commission &amp; payout engine.
          </li>
          <li>
            Automated recurring payouts &amp; referral expiry via scheduled{" "}
            <strong>Node.js background jobs</strong>.
          </li>
          <li>
            Secured all portals with <strong>JWT auth</strong>, refresh-token
            rotation &amp; role-based access control.
          </li>
          <li>
            Optimized <strong>1,000+ row</strong> data grids with{" "}
            <strong>list virtualization</strong> &amp; <strong>pagination</strong>.
          </li>
          <li>
            Collaborated with the <strong>DevOps team</strong> to ship features to
            production via a <strong>Docker / Jenkins</strong> pipeline on{" "}
            <strong>AWS EC2</strong>.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Experience;
