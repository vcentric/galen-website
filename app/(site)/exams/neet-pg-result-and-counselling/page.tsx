import Link from "next/link";
import { buildMetadata, breadcrumbLd, articleLd, faqLd, webAppLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";
import { ExamBody, ExamHeader, FactTable, VerifiedBox, StatusBanner } from "@/app/components/v2/ExamFacts";
import PercentileCalculator from "@/app/components/v2/PercentileCalculator";
import { EXAM_PAGES_LIVE, NEET_PG_LAST_CHECKED } from "@/lib/exams";

const path = "/exams/neet-pg-result-and-counselling";
const TITLE = "NEET PG Percentile Calculator, Cut-off & Counselling";
const DESCRIPTION =
  "Calculate your NEET PG percentile using the official NBEMS formula, check category qualifying cut-offs (50th, 45th, 40th), tie-breakers and MCC counselling.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path,
  noindex: !EXAM_PAGES_LIVE,
  image: "/og/exams.png",
});

const FAQS = [
  {
    q: "What is the NEET PG qualifying percentile by category?",
    a: "Per the 2026 NBEMS bulletin, the qualifying percentiles are the 50th percentile for General and EWS, the 45th percentile for General PwBD, and the 40th percentile for SC, ST, and OBC (including their PwBD).",
  },
  {
    q: "Who conducts NEET PG counselling?",
    a: "NBEMS does not run counselling. MCC (DGHS, Ministry of Health) runs counselling for 50% All India Quota seats, 100% of deemed and central university seats, and 100% of all-India open DNB seats, while state authorities run state quota and in-service seats.",
  },
  {
    q: "How is the NEET PG percentile calculated?",
    a: "Percentile equals 100 multiplied by the number of candidates whose total score is less than or equal to yours, divided by the total number of candidates who appeared.",
  },
  {
    q: "How do I calculate my NEET PG percentile from rank and total appeared candidates?",
    a: "Using the official NBEMS formula, subtract your NEET PG rank from the total number of candidates who appeared, add 1, divide by the total appeared, and multiply by 100. For example, with rank 15,000 out of 220,000 appeared candidates, ((220,000 - 15,000 + 1) / 220,000) x 100 equals the 93.18 percentile.",
  },
  {
    q: "Which medical institutes are outside NEET PG counselling?",
    a: "Centralised MD and MS admission through NEET PG does not cover AIIMS New Delhi and other AIIMS, PGIMER Chandigarh, JIPMER Puducherry, NIMHANS Bengaluru, and Sree Chitra Tirunal Institute, which admit through their own entrance exam.",
  },
  {
    q: "Is 42,000 a good rank in NEET PG?",
    a: "Whether a rank of 42,000 is good in NEET PG depends on your category, whether you are open to para-clinical or pre-clinical branches alongside clinical options, and which counselling pools you qualify for (50% All India Quota, deemed and central universities, state quota, in-service seats, or open DNB). Because the seat matrix, candidate pool, and round-by-round closing ranks change every cycle, check the current MCC (mcc.nic.in) and state counselling bulletins for official allotment data.",
  },
  {
    q: "Is 35,000 a good rank in NEET PG?",
    a: "A rank of 35,000 cannot be judged in isolation because allotment depends on your category, clinical versus para-clinical branch preferences, and eligibility across 50% All India Quota, deemed and central universities, state quota, in-service seats, and open DNB pools. Since the seat matrix and closing ranks shift each year, review the official MCC (mcc.nic.in) and state counselling bulletins for the current cycle.",
  },
  {
    q: "What does the 50th percentile mean in NEET PG?",
    a: "In NEET PG, the 50th percentile means your total score is equal to or higher than that of 50% of all candidates who appeared, worked out using the NBEMS formula on this page. It is a relative standing, not 50% of the total raw marks. Per the 2026 NBEMS bulletin, the 50th percentile is the qualifying percentile for General and EWS candidates, and qualifying alone does not guarantee a seat.",
  },
];

export default function Page() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Exam guides", path: "/exams" },
    { name: "NEET PG guide", path: "/exams/neet-pg" },
    { name: "Result and counselling", path },
  ];
  return (
    <div className="v2 lesson exam">
      <JsonLd
        data={[
          breadcrumbLd(trail),
          articleLd({ headline: TITLE, description: DESCRIPTION, path, datePublished: "2026-11-15", dateModified: "2026-12-30" }),
          webAppLd({
            name: "NEET PG Percentile Calculator",
            description: DESCRIPTION,
            url: "https://www.galenai.io/exams/neet-pg-result-and-counselling",
            offers: { price: "0", priceCurrency: "INR" },
          }),
          faqLd(FAQS),
        ]}
      />
      <ExamHeader
        trail={trail}
        kick="NEET PG"
        title={<>NEET PG result, percentile <span className="acc">and counselling.</span></>}
        lead="Your score becomes a rank and a percentile. Then a different body takes over. This page explains both, using only what the NBEMS bulletin says."
      >
        <StatusBanner checked={NEET_PG_LAST_CHECKED} />
        <p className="text-xs opacity-75">Interactive percentile calculator updated 30 December 2026.</p>
      </ExamHeader>

      <ExamBody
        path={path}
        faqs={FAQS}
        source={
          <VerifiedBox
            source="NEET PG 2026 information bulletin, NBEMS"
            href="https://natboard.edu.in/viewnbeexam?exam=neetpg"
            pages="Introduction, pages 5 to 8; Result, pages 89 to 98; Counseling and reservation, pages 99 to 105"
            verified={NEET_PG_LAST_CHECKED}
            note="This is the 2026 bulletin. Cut-offs and policies can change; the 2027 bulletin and the MCC bulletin govern the next cycle."
          />
        }
      >
          <h2>What you get after the exam</h2>
          <ul>
            <li>A score card, which you can download from your login for six months after the result.</li>
            <li>Your NEET PG rank, the merit position among all candidates who appeared.</li>
            <li>Your percentile.</li>
          </ul>
          <p>
            The result is announced on natboard.edu.in. In 2026 the bulletin said by 30 September 2026. The answer key and each candidate&apos;s marked
            responses are published on the NBEMS website, following a Supreme Court order of 29 April 2025. There is no re-evaluation, rechecking or
            re-totalling.
          </p>

          <h2>How the percentile is worked out</h2>
          <p>
            Percentile = 100 × (number of candidates whose total score is less than or equal to yours) ÷ (total number of candidates who appeared).
          </p>
          <PercentileCalculator />

          <h2>Qualifying percentile</h2>
          <FactTable
            rows={[
              ["General and EWS", "50th percentile"],
              ["General PwBD", "45th percentile"],
              ["SC, ST and OBC (including their PwBD)", "40th percentile"],
            ]}
          />
          <p>
            Qualifying does not by itself give you a seat. The bulletin says that states and MCC set their own eligibility for All India 50% quota
            and state seats.
          </p>

          <h2>If two candidates have the same score</h2>
          <ol>
            <li>Fewer wrong answers across the whole paper.</li>
            <li>Fewer wrong answers in Section A, then Section B, then C, then D, then E.</li>
            <li>A higher aggregate percentage across all MBBS professional examinations (the FMGE percentage for foreign graduates).</li>
            <li>The older date of birth.</li>
          </ol>

          <h2>Who runs counselling</h2>
          <p>
            NBEMS hands the result to the counselling authority and has no role in counselling or seat allotment.
          </p>
          <FactTable
            rows={[
              ["MCC (DGHS, Ministry of Health)", "50% All India Quota seats, 100% of deemed and central university seats, and 100% of all-India open DNB seats. Website: mcc.nic.in"],
              ["State counselling authorities", "State quota and in-service seats, with state ranks, category ranks and local benefits decided by the state"],
              ["Armed Forces Medical Services", "Ten institutions listed in the bulletin. You must register with MCC to be considered, and there is no SC, ST, OBC or PwBD reservation in these seats."],
            ]}
          />
          <p>
            Keep your score card and admit card for counselling. Use the same email ID and mobile number you gave NBEMS, because they carry over to the
            counselling forms. The category and PwBD status in your NBEMS form is not changed by MCC at counselling.
          </p>

          <h2>Institutes outside NEET PG</h2>
          <p>
            The bulletin says centralised MD and MS admission through NEET PG does not cover AIIMS New Delhi and the other AIIMS, PGIMER Chandigarh,
            JIPMER Puducherry, NIMHANS Bengaluru and Sree Chitra Tirunal Institute. Those institutes admit through their own entrance exam (see{" "}
            <Link href="/for/inicet">GalenAI for INI-CET</Link>).
          </p>

          <h2>Reservation notes</h2>
          <ul>
            <li>OBC reservation is for the OBC non-creamy layer, as per the central list.</li>
            <li>Candidates claiming NRI, OCI or PIO status are treated as unreserved and are not eligible for SC, ST, OBC or EWS reservation.</li>
            <li>PwBD candidates get 5% reservation in the 50% All India Quota and central universities.</li>
            <li>The full All India Quota reservation policy is in the MCC bulletin, not the NBEMS one.</li>
            <li>The bulletin does not give a seat matrix. Look for it on the MCC and state websites.</li>
          </ul>

          <h2>Planning your next attempt or mock cycle?</h2>
          <p>
            If you are preparing for the next exam window rather than entering counselling this cycle, build timed section stamina with{" "}
            <Link href="/exams/neet-pg-mcq-practice">NEET PG MCQ practice</Link> and evaluate study platforms using our checklist on{" "}
            <Link href="/blog/how-to-choose-a-neet-pg-preparation-app">how to choose a NEET PG preparation app</Link>.
          </p>
      </ExamBody>
    </div>
  );
}
