import { createFileRoute } from '@tanstack/react-router'
import { FaqList } from '#/components/content'
import { ProgrammeTabs } from '#/components/layout'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/faq')({
  head: () => ({ meta: [{ title: "FAQs · EAGLE Academy" }] }),
  component: FaqPage,
})

function FaqPage() {
  return (
    <section data-page="faq">
      <ProgrammeTabs />
      <div className="section">
        <div className="wrap">
          <p className="crumbs"><Link to="/programme">EAGLE Africa Track</Link>{" "}/ FAQs</p>
          <div className="head">
            <h1>Questions about the programme</h1>
            <p className="lede">If your question is not here,{" "}<Link to="/contact">speak to admissions</Link>.</p>
          </div>
          <FaqList variant="all" id="faqAll" className="faq" />
        </div>
      </div>
    </section>
  )
}
