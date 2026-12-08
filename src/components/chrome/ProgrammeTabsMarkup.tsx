import { Link } from '@tanstack/react-router'

export function ProgrammeTabsMarkup() {
  return (
    <>
    <div className="tabs" id="tabs">
      <div className="wrap tabs-in">
        <div className="tabs-scroll" role="navigation" aria-label="EAGLE Africa Track">
          <Link to="/programme">Overview</Link>
          {" "}
          <Link to="/curriculum">Curriculum</Link>
          {" "}
          <Link to="/programme-faculty">Faculty</Link>
          {" "}
          <Link to="/admissions">Admissions</Link>
          {" "}
          <Link to="/fees">Fees &amp; funding</Link>
          {" "}
          <Link to="/faq">FAQs</Link>
        </div>
        {" "}
        <Link to="/prospectus" className="btn">Request the prospectus</Link>
      </div>
    </div>
    </>
  )
}
